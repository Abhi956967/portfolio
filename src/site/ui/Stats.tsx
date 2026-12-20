import { cn } from '@/lib/cn'

type Stat = { value: string; label: string }

/**
 * A row of big gold numbers with a short label under each (case study facts and results).
 * Four across from 901 px, two across below, with thin lines between them.
 */
export function Stats({ items, className }: { items: Stat[]; className?: string }) {
  return (
    <dl className={cn('grid w-full grid-cols-2 border-t border-line min-[901px]:grid-cols-4', className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="pt-5 pr-5 pb-6 not-first:border-l not-first:border-line not-first:pl-5 max-[900px]:nth-3:border-l-0 max-[900px]:nth-3:pl-0 max-[900px]:nth-[n+3]:border-t max-[900px]:nth-[n+3]:border-line"
        >
          <dt className="font-serif text-[28.08px] leading-[1.1] text-gold">{item.value}</dt>
          <dd className="text-[14px] text-muted">{item.label}</dd>
        </div>
      ))}
    </dl>
  )
}
