import { type CollectionBeforeValidateHook, type CollectionConfig, ValidationError } from 'payload'

import { env } from '../../lib/env'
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
  hooks: { beforeValidate: [longPassword] },
  fields: [],
}
