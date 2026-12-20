import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/cn'

/** A row of skill pills. */
export function SkillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex h-7 items-center rounded-full border border-line bg-surface px-2.5 text-[12.5px] transition-colors duration-250 hover:border-accent hover:text-accent sm:h-[30px] sm:px-3 sm:text-[13px]"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/** A filter chip. `pressed` marks the chosen one; `count` shows how many items it matches. */
export function Chip({
  pressed = false,
  count,
  children,
  className,
  ...props
}: ComponentProps<'button'> & { pressed?: boolean; count?: number }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        'group inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-line px-3 py-1 text-[12.5px] transition-colors duration-300 hover:border-accent hover:bg-accent/8 aria-pressed:border-accent-2 aria-pressed:bg-accent-2 aria-pressed:text-on-accent',
        className,
      )}
      {...props}
    >
      {children}
      {count !== undefined && (
        <b className="font-mono text-[11px] font-medium text-muted group-aria-pressed:text-inherit group-aria-pressed:opacity-75">
          {count}
        </b>
      )}
    </button>
  )
}

/** A small rounded label in the code font, e.g. "620 ms reply". */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 self-start rounded-full border border-line px-3.5 py-2 font-mono text-[12px] text-accent-2',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** A line of tech tags in gold code font, e.g. "Python · LLMs · Twilio". */
export function TechTags({ children }: { children: ReactNode }) {
  return <span className="block font-mono text-tag text-accent">{children}</span>
}
