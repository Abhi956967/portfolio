import type { ReactNode } from 'react'

/** The highlighted word in a heading: gold gradient, no italic (Marcellus has none). */
export function Highlight({ children }: { children: ReactNode }) {
  return <em className="text-gold not-italic">{children}</em>
}

/** Section header row: number, title, and an optional note on the right. */
export function SectionHead({ num, title, note }: { num: string; title: ReactNode; note?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
      <span className="font-mono text-[12px] tracking-[0.08em] text-accent">{num}</span>
      <h2 className="font-serif text-title">{title}</h2>
      {note && (
        <p className="basis-full text-note text-muted sm:ml-auto sm:basis-auto sm:text-right">{note}</p>
      )}
    </div>
  )
}
