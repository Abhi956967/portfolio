import type { Writing } from '@/site/data/content'
import { PageHero } from '@/site/ui/PageHero'

import { NoteCard } from './NoteCard'
import { WritingList } from './WritingList'

/** Writing: page hero, the two latest pieces as cards, then the searchable list. */
export function WritingPage({ writing }: { writing: Writing[] }) {
  return (
    <>
      <PageHero
        crumb="Writing"
        title="Writing"
        count={writing.length}
        lede="Articles, short notes and demo videos from real AI projects."
      />
      <section className="wrap flex flex-col gap-3 pt-7">
        <h2 className="caps text-muted">Latest</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {writing.slice(0, 2).map((item) => (
            <NoteCard key={item.slug} note={item} detailed />
          ))}
        </div>
      </section>
      <WritingList writing={writing} />
    </>
  )
}
