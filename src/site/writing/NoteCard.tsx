import Link from 'next/link'
import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import type { NoteCover } from '@/site/data/sample-data'
import { linkCardClass } from '@/site/ui/Card'
import { NudgeArrow } from '@/site/ui/icons'
import { TechTags } from '@/site/ui/Tag'

type Note = { slug: string; title: string; topic: string; minutes: number; cover: NoteCover }

/** A writing card: a simple drawn cover, then topic, title and a Read link. The whole card opens the article. */
export function NoteCard({ note, className }: { note: Note; className?: string }) {
  return (
    <Link href={`/writing/${note.slug}`} className={cn(linkCardClass, className)}>
      <div aria-hidden="true" className={covers[note.cover]}>
        {/* Six shapes; --k (0–5) sets each one's size or strength. */}
        {Array.from({ length: 6 }, (_, k) => (
          <i key={k} style={{ '--k': k } as CSSProperties} />
        ))}
      </div>
      <div className="flex flex-1 flex-col items-start gap-1.5 px-5 pt-4 pb-5">
        <TechTags>
          {note.topic} · {note.minutes} min read
        </TechTags>
        <h3 className="font-serif text-h3 leading-[1.2]">{note.title}</h3>
        <span className="caps mt-auto inline-flex items-center gap-2.5 pt-2 text-accent-2">
          Read
          <NudgeArrow />
        </span>
      </div>
    </Link>
  )
}

const cover =
  'relative flex h-[120px] items-center justify-center gap-2.5 overflow-hidden border-b border-line bg-preview'

const covers: Record<NoteCover, string> = {
  // Circles growing out from the centre, like sound.
  rings: `${cover} *:absolute *:aspect-square *:w-[calc(40px+var(--k)*44px)] *:rounded-full *:border *:border-accent *:opacity-[calc(1-var(--k)*0.15)] *:transition-transform *:duration-800 *:ease-calm group-hover:*:scale-112`,
  // A row of test results with one failure.
  grid: `${cover} *:size-[22px] *:rounded-[5px] *:bg-accent *:opacity-[calc(0.25+var(--k)*0.15)] *:nth-4:border *:nth-4:border-fail *:nth-4:bg-transparent *:nth-4:opacity-100`,
  // Bars getting shorter: reply time going down.
  bars: `${cover} items-end pb-7 *:h-[calc(120px-var(--k)*19px)] *:w-[26px] *:rounded-t-[5px] *:bg-accent *:opacity-[calc(0.35+var(--k)*0.13)]`,
}
