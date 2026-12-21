'use client'

import { type FormEvent, type ReactNode, useCallback, useRef, useState } from 'react'

import { contactRules } from '@/site/contact/contact-rules'
import { Turnstile } from '@/site/contact/Turnstile'
import { Button } from '@/site/ui/Button'
import { NudgeArrow } from '@/site/ui/icons'

/** A contact row. A row without `href` is Email: it opens the message form below the list. */
type Row = { label: string; action: string; href?: string }
type Props = { links: Row[]; replyTime: string | null; turnstileSiteKey: string }
type FormState = 'closed' | 'open' | 'sending' | 'done'

const row =
  'group flex min-h-12 flex-1 items-center justify-between gap-4 border-t border-line text-left transition-[padding,color] duration-500 ease-calm hover:pl-3 hover:text-accent-2'
const field =
  'min-h-[46px] resize-y rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-text focus:outline-2 focus:outline-offset-1 focus:outline-accent'

const NETWORK_ERROR = 'Could not send. Please check your connection and try again.'
const CHECK_ERROR = 'The spam check could not load. Please try WhatsApp or LinkedIn instead.'

/** Sends the form to the API; returns null when sent, or the message to show. */
async function send(form: HTMLFormElement, token: string, key: string): Promise<string | null> {
  // Only our fields: Turnstile adds its own hidden input to the form, and the API rejects extras.
  const data = new FormData(form)
  const fields = { name: data.get('name'), email: data.get('email'), message: data.get('message') }
  const response = await fetch('/api/v1/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...fields, token, key }),
  }).catch(() => null)
  if (response?.ok) return null
  const body = (await response?.json().catch(() => null)) as { error?: { message?: string } } | null
  return body?.error?.message ?? NETWORK_ERROR
}

/** Ways to reach me, plus the email form, which sends through POST /api/v1/contact. */
export function ContactList({ links, replyTime, turnstileSiteKey }: Props) {
  const [state, setState] = useState<FormState>('closed')
  const [error, setError] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  // A new spam check per try (each token works once), and one key per message (a retry is stored once).
  const [attempt, setAttempt] = useState(0)
  const [key, setKey] = useState('')
  const nameField = useRef<HTMLInputElement>(null)
  const showCheckError = useCallback(() => setError(CHECK_ERROR), [])

  const toggle = () => {
    const next = state === 'open' ? 'closed' : 'open'
    setState(next)
    setError(null)
    if (next === 'open') {
      if (!key) setKey(crypto.randomUUID())
      requestAnimationFrame(() => nameField.current?.focus())
    }
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!token) return
    const form = e.currentTarget
    setState('sending')
    setError(null)
    const problem = await send(form, token, key)
    setToken(null)
    if (problem) {
      setError(problem)
      setAttempt((n) => n + 1)
      setState('open')
      return
    }
    form.reset()
    setKey('')
    setState('done')
  }

  const formShown = state === 'open' || state === 'sending'
  return (
    <>
      <div className="flex flex-1 flex-col pt-2">
        {links.map(({ label, action, href }) => {
          const content = (
            <>
              <span>{label}</span>
              <span className="caps inline-flex items-center gap-2.5 text-muted transition-colors group-hover:text-accent-2">
                {action}
                <NudgeArrow />
              </span>
            </>
          )
          return href ? (
            <a key={label} href={href} className={row}>
              {content}
            </a>
          ) : (
            <button
              key={label}
              type="button"
              onClick={toggle}
              aria-expanded={formShown}
              aria-controls="email-form"
              className={`${row} cursor-pointer`}
            >
              {content}
            </button>
          )
        })}
      </div>

      {formShown && (
        <form
          id="email-form"
          onSubmit={submit}
          className="flex flex-col gap-3.5 border-t border-line pt-[18px]"
        >
          <Field label="Your name">
            <input
              ref={nameField}
              type="text"
              name="name"
              autoComplete="name"
              required
              maxLength={contactRules.nameMax}
              className={field}
            />
          </Field>
          <Field label="Your email">
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={contactRules.emailMax}
              className={field}
            />
          </Field>
          <Field label="Message">
            <textarea
              name="message"
              rows={3}
              required
              maxLength={contactRules.messageMax}
              className={field}
            />
          </Field>
          {/* Invisible unless Cloudflare needs a click; the negative margin cancels its empty gap. */}
          <Turnstile
            key={attempt}
            siteKey={turnstileSiteKey}
            onToken={setToken}
            onError={showCheckError}
            className="-mt-3.5"
          />
          {error && (
            <p role="alert" className="text-note text-fail">
              {error}
            </p>
          )}
          <Button
            type="submit"
            disabled={!token || state === 'sending'}
            className="self-start disabled:cursor-wait disabled:opacity-70"
          >
            {state === 'sending' ? 'Sending' : 'Send message'}
          </Button>
        </form>
      )}

      {state === 'done' && (
        <p
          role="status"
          className="flex items-center gap-2.5 rounded-xl bg-accent/10 px-4 py-3.5 text-[14px]"
        >
          <i className="size-1.5 shrink-0 rounded-full bg-accent" />
          {replyTime ? `Message sent. I usually reply ${replyTime.toLowerCase()}.` : 'Message sent.'}
        </p>
      )}
    </>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] text-muted">
      <span>{label}</span>
      {children}
    </label>
  )
}
