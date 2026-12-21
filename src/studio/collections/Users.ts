import {
  APIError,
  type CollectionAfterLoginHook,
  type CollectionBeforeOperationHook,
  type CollectionBeforeValidateHook,
  type CollectionConfig,
  ValidationError,
} from 'payload'

import { env } from '../../lib/env'
import { clientIp, hit, limits, refund } from '../../server/rate-limit'
import { isOwner } from '../access/is-owner'

/** docs/tech.md, "Login and access". */
export const MIN_PASSWORD_LENGTH = 14
const WRONG_TRIES_BEFORE_LOCK = 5
const LOCK_MINUTES = 15

/** A new or changed password must be long; Payload itself has no length rule. */
const longPassword: CollectionBeforeValidateHook = ({ data, collection, req }) => {
  const password: unknown = data?.password
  if (typeof password === 'string' && password.length < MIN_PASSWORD_LENGTH) {
    throw new ValidationError({
      collection: collection.slug,
      errors: [{ path: 'password', message: `Use at least ${MIN_PASSWORD_LENGTH} characters.` }],
      req,
    })
  }
  return data
}

type LoginTry = { ip: string; at: number }

/**
 * Per-IP limit on wrong sign-ins (docs/tech.md, "Rate limits"), on top of the account lock: it also
 * stops guessing across many email addresses. Every try is counted before the password is checked,
 * so parallel tries cannot slip through; a correct sign-in is refunded (below), so the owner's own
 * sign-ins never use it up. Calls from server code (no IP) are not limited.
 */
const loginIpLimit: CollectionBeforeOperationHook = async ({ operation, req }) => {
  if (operation !== 'login') return
  const ip = clientIp(req.headers)
  if (!ip) return
  const at = Date.now()
  const verdict = await hit(req.payload, limits.login, ip, at)
  if (!verdict.allowed) {
    const wait = Math.ceil(verdict.retryAfterSeconds / 60)
    throw new APIError(`Too many sign-in attempts. Try again in ${wait} minutes.`, 429, undefined, true)
  }
  req.context.loginTry = { ip, at } satisfies LoginTry
}

const refundGoodLogin: CollectionAfterLoginHook = async ({ context, req }) => {
  const loginTry = context.loginTry as LoginTry | undefined
  if (loginTry) await refund(req.payload, limits.login, loginTry.ip, loginTry.at)
}

/**
 * The owner's account. There is no sign-up: Studio's "create first user" screen works only while
 * there are no users, and after that only a signed-in owner can add one.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email' },
  access: { create: isOwner, read: isOwner, update: isOwner, delete: isOwner },
  auth: {
    maxLoginAttempts: WRONG_TRIES_BEFORE_LOCK,
    lockTime: LOCK_MINUTES * 60 * 1000,
    cookies: {
      sameSite: 'Lax',
      // Secure wherever the site runs on https (online); plain http only on this laptop.
      secure: new URL(env.NEXT_PUBLIC_SITE_URL).protocol === 'https:',
    },
  },
  hooks: {
    beforeValidate: [longPassword],
    beforeOperation: [loginIpLimit],
    afterLogin: [refundGoodLogin],
  },
  fields: [],
}
