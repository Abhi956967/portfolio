import Link from 'next/link'

import { cn } from '@/lib/cn'
import type { Writing } from '@/site/data/sample-data'
import { linkCardClass } from '@/site/ui/Card'
import { Cover } from '@/site/ui/Cover'
import { NudgeArrow } from '@/site/ui/icons'
import { TechTags } from '@/site/ui/Tag'

/**
 * A writing card: a simple drawn cover, then topic, title and a Read link. The whole card opens the
 * article. `detailed` adds the type and the summary (the Latest cards on /writing).
 */
export function NoteCard({
  note,
  detailed = false,
  className,
}: {
  note: Writing
  detailed?: boolean
  className?: string
}) {
  return (
    <Link href={`/writing/${note.slug}`} className={cn(linkCardClass, className)}>
      <Cover kind={note.cover} className="h-[120px] border-b border-line" />
      <div className="flex flex-1 flex-col items-start gap-1.5 px-5 pt-4 pb-5">
        <TechTags>
          {detailed
            ? `${note.kind} · ${note.topic} · ${note.minutes} min`
            : `${note.topic} · ${note.minutes} min read`}
        </TechTags>
        <h3 className="font-serif text-h3 leading-[1.2]">{note.title}</h3>
        {detailed && <p className="text-[15px] leading-normal text-muted">{note.summary}</p>}
        <span className="caps mt-auto inline-flex items-center gap-2.5 pt-2 text-accent-2">
          Read
          <NudgeArrow />
        </span>
      </div>
    </Link>
  )
}
