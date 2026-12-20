'use client'

import { type FormEvent, type ReactNode, useRef, useState } from 'react'

import { Button } from '@/site/ui/Button'
import { NudgeArrow } from '@/site/ui/icons'

/** A contact row. A row without `href` is Email: it opens the message form below the list. */
type Row = { label: string; action: string; href?: string }

const row =
  'group flex min-h-12 flex-1 items-center justify-between gap-4 border-t border-line text-left transition-[padding,color] duration-500 ease-calm hover:pl-3 hover:text-accent-2'
const field =
  'min-h-[46px] resize-y rounded-[10px] border border-line bg-bg px-3.5 py-2.5 text-text focus:outline-2 focus:outline-offset-1 focus:outline-accent'

/**
 * Ways to reach me, plus the email form. The form is only the interface for now:
 * sending is wired in phase 3, so it says plainly that nothing was sent.
 */
export function ContactList({ links }: { links: Row[] }) {
  const [state, setState] = useState<'closed' | 'open' | 'done'>('closed')
  const nameField = useRef<HTMLInputElement>(null)

  const toggle = () => {
    const next = state === 'open' ? 'closed' : 'open'
    setState(next)
    if (next === 'open') requestAnimationFrame(() => nameField.current?.focus())
  }
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    e.currentTarget.reset()
    setState('done')
  }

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
              aria-expanded={state === 'open'}
              aria-controls="email-form"
              className={`${row} cursor-pointer`}
            >
              {content}
            </button>
          )
        })}
      </div>

      {state === 'open' && (
        <form
          id="email-form"
          onSubmit={submit}
          className="flex flex-col gap-3.5 border-t border-line pt-[18px]"
        >
          <Field label="Your name">
            <input ref={nameField} type="text" name="name" autoComplete="name" required className={field} />
          </Field>
          <Field label="Your email">
            <input type="email" name="email" autoComplete="email" required className={field} />
          </Field>
          <Field label="Message">
            <textarea name="message" rows={3} required className={field} />
          </Field>
          <Button type="submit" className="self-start">
            Send message
          </Button>
        </form>
      )}

      {state === 'done' && (
        <p
          role="status"
          className="flex items-center gap-2.5 rounded-xl bg-accent/10 px-4 py-3.5 text-[14px]"
        >
          <i className="size-1.5 shrink-0 rounded-full bg-accent" />
          Thanks. Sending is not switched on yet, so nothing was sent. Please use WhatsApp or LinkedIn for
          now.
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
