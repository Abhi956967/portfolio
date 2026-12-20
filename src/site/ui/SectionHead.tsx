import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

/** The highlighted word in a heading: gold gradient, no italic (Marcellus has none). */
export function Highlight({ children }: { children: ReactNode }) {
  return <em className="text-gold not-italic">{children}</em>
}

type HeadProps = {
  num: string
  title: ReactNode
  note?: ReactNode
  action?: ReactNode
  /** Tighter gaps, for sections without a long note (How I work). */
  compact?: boolean
}

/** Section header row: number, title, then an optional note and link on the right. */
export function SectionHead({ num, title, note, action, compact = false }: HeadProps) {
  return (
    <div className={cn('flex flex-wrap items-baseline', compact ? 'gap-x-4 gap-y-1.5' : 'gap-x-6 gap-y-3')}>
      <span className="font-mono text-[12px] tracking-[0.08em] text-accent">{num}</span>
      <h2 className="font-serif text-title">{title}</h2>
      {note && (
        <p className="basis-full text-note text-muted sm:max-w-[520px] sm:basis-auto sm:text-right min-[901px]:ml-auto">
          {note}
        </p>
      )}
      {action}
    </div>
  )
}

/** A Home section: header row on top, content at full width, rises in on scroll. */
export function Section({
  id,
  className,
  children,
  ...head
}: HeadProps & { id: string; className?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      data-reveal=""
      className={cn('wrap grid scroll-mt-[76px] gap-4 pt-8 sm:pt-9 lg:pt-10', className)}
    >
      <SectionHead {...head} />
      {children}
    </section>
  )
}
