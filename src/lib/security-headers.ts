import { env } from './env'

/**
 * Security headers for every response (docs/tech.md, "Rate limits and security").
 *
 * The CSP is static-friendly: public pages are built once, so there is no per-request nonce and
 * inline scripts stay allowed (Next.js puts its page data and our theme script inline). Everything
 * else is closed: scripts and frames only from the site and Cloudflare Turnstile, no plugins, forms
 * post only here, and only the site itself may frame a page (Studio's live preview frames the site).
 */
type Policy = Record<string, string[]>

const dev = env.NODE_ENV === 'development'
const https = env.NEXT_PUBLIC_SITE_URL.startsWith('https:')
const TURNSTILE = 'https://challenges.cloudflare.com'

const shared: Policy = {
  'default-src': ["'self'"],
  // Next.js dev mode (fast refresh) needs eval; production builds do not.
  'script-src': ["'self'", "'unsafe-inline'", ...(dev ? ["'unsafe-eval'"] : [])],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'blob:'],
  'font-src': ["'self'", 'data:'],
  'media-src': ["'self'", 'blob:'],
  'connect-src': ["'self'"],
  'worker-src': ["'self'", 'blob:'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'self'"],
}

/** Adds sources to a copy of the shared policy. */
function extend(extra: Policy): Policy {
  const policy = { ...shared }
  for (const [name, sources] of Object.entries(extra)) policy[name] = [...(policy[name] ?? []), ...sources]
  return policy
}

const site = extend({ 'script-src': [TURNSTILE], 'connect-src': [TURNSTILE], 'frame-src': [TURNSTILE] })
// Payload's admin: the live preview frames the site, and the account picture comes from Gravatar.
const studio = extend({ 'frame-src': ["'self'"], 'img-src': ['https://www.gravatar.com'] })

function toHeader(policy: Policy): string {
  const parts = Object.entries(policy).map(([name, sources]) => `${name} ${sources.join(' ')}`)
  return [...parts, ...(https ? ['upgrade-insecure-requests'] : [])].join('; ')
}

const common = [
  // Browsers ignore HSTS over plain http, so it is safe to send locally too.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
]

const rule = (source: string, policy: Policy) => ({
  source,
  headers: [...common, { key: 'Content-Security-Policy', value: toHeader(policy) }],
})

/** For `headers()` in next.config.ts: Studio gets its own CSP, everything else the site's. */
export const securityHeaders = [rule('/((?!studio).*)', site), rule('/studio/:path*', studio)]
