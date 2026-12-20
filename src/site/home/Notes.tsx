import type { Writing } from '@/site/data/content'
import { SeeAll } from '@/site/ui/SeeAll'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { NoteCard } from '@/site/writing/NoteCard'

/** 08 Engineering notes: three chosen write-ups. */
export function Notes({ notes }: { notes: Writing[] }) {
  return (
    <Section
      id="notes"
      num="08"
      title={
        <>
          Engineering <Highlight>notes</Highlight>
        </>
      }
      note="Short write-ups from real projects. (Sample titles.)"
      action={<SeeAll href="/writing">See all writing</SeeAll>}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <NoteCard key={note.slug} note={note} className="sm:max-lg:last:odd:col-span-full" />
        ))}
      </div>
    </Section>
  )
}
