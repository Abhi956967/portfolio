import { z } from 'zod'

/**
 * Every environment variable is read here and checked at startup.
 * A missing or wrong value stops the app with a clear message.
 * Names are listed in .env.example (no values).
 */
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_URL: z.string().url().startsWith('postgres'),
  PAYLOAD_SECRET: z.string().min(32, 'PAYLOAD_SECRET must be at least 32 characters'),
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
  /** Cloudflare Turnstile, the contact form's spam check. Public test keys until launch. */
  TURNSTILE_SITE_KEY: z.string().min(1),
  TURNSTILE_SECRET_KEY: z.string().min(1),
  /** Outgoing email. Locally Mailpit (docker compose); Resend takes over at launch (phase 6). */
  SMTP_HOST: z.string().default('127.0.0.1'),
  SMTP_PORT: z.coerce.number().int().positive().default(1025),
  EMAIL_FROM: z.email().default('no-reply@abhishekmaurya.dev'),
  /** Set by Next.js itself; 'phase-production-build' while `next build` runs. */
  NEXT_PHASE: z.string().optional(),
  /** Set by Next.js inside its server ('nodejs' or 'edge'); empty in scripts and tests. */
  NEXT_RUNTIME: z.string().optional(),
})

export type Env = z.infer<typeof envSchema>

export function parseEnv(source: Record<string, string | undefined>): Env {
  const parsed = envSchema.safeParse(source)
  if (!parsed.success) {
    const problems = parsed.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')
    throw new Error(`Environment variables are missing or invalid:\n${problems}\nSee .env.example.`)
  }
  return parsed.data
}

export const env = parseEnv(process.env)
