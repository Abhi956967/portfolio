import Link from 'next/link'

import { cn } from '@/lib/cn'
import { listDate } from '@/lib/dates'
import type { Writing, WritingKind } from '@/site/data/sample-data'
import { TechTags } from '@/site/ui/Tag'

import { timeLabel } from './filter'

const kindStyles: Record<WritingKind, string> = {
  Article: 'border-line',
  Note: 'border-accent text-accent',
  Video: 'border-accent-2 bg-accent-2 text-on-accent',
}

/** One line in the writing list: date, title and summary, then topic, type and length. */
export function WritingRow({ item }: { item: Writing }) {
  return (
    <Link
      href={`/writing/${item.slug}`}
      className="grid items-center gap-2 border-b border-line py-3.5 transition-[padding,background-color] duration-400 ease-calm hover:bg-accent/6 hover:px-3.5 sm:grid-cols-[130px_minmax(0,1fr)_150px] sm:gap-5"
    >
      <TechTags>{listDate(item.date)}</TechTags>
      <span className="flex flex-col gap-1">
        <strong className="font-serif text-[19px] leading-[1.25] font-normal">{item.title}</strong>
        <span className="text-note text-muted">{item.summary}</span>
      </span>
      <span className="flex items-center gap-1.5 sm:flex-col sm:items-end">
        <TechTags>{item.topic}</TechTags>
        <span
          className={cn(
            'rounded-full border px-2.5 py-1 font-mono text-[11px] leading-[1.3] font-medium',
            kindStyles[item.kind],
          )}
        >
          {item.kind}
        </span>
        <span className="text-note text-muted">{timeLabel(item)}</span>
      </span>
    </Link>
  )
}
