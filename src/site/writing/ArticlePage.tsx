import Link from 'next/link'

import { longDate } from '@/lib/dates'
import type { Writing } from '@/site/data/content'
import { cardClass } from '@/site/ui/Card'
import { CopyButton } from '@/site/ui/CopyButton'
import { Cover } from '@/site/ui/Cover'
import { Crumbs } from '@/site/ui/Crumbs'
import { Highlight } from '@/site/ui/SectionHead'
import { TechTags } from '@/site/ui/Tag'
import { TextLink } from '@/site/ui/TextLink'

import { timeLabel } from './filter'
import { ArticleBody, headingsOf } from './ArticleBody'
import { TableOfContents } from './TableOfContents'

/** An article: head with byline, cover, contents beside the text, then previous and next. */
export function ArticlePage({ item, writing }: { item: Writing; writing: Writing[] }) {
  const headings = headingsOf(item.body)
  return (
    <article>
      <Head item={item} />
      <div className="wrap mt-7">
        <Cover kind={item.cover} className="h-[clamp(180px,26vw,340px)] rounded-card border border-line" />
      </div>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-14 pt-7 lg:grid-cols-[220px_minmax(0,680px)] lg:justify-center">
        <TableOfContents headings={headings} />
        <div className="flex flex-col gap-3.5 text-[17px] leading-[1.75]">
          {item.body && <ArticleBody body={item.body} />}
          {(item.tags || item.project) && (
            <div className="flex flex-wrap justify-between gap-3.5 border-t border-line pt-[22px]">
              {item.tags && <TechTags>{item.tags}</TechTags>}
              {item.project && (
                <TextLink href={`/projects/${item.project.slug}`}>Read the full case study</TextLink>
              )}
            </div>
          )}
        </div>
      </div>
      <PreviousNext item={item} writing={writing} />
    </article>
  )
}

function Head({ item }: { item: Writing }) {
  // The last two words of the title are gold, as in the mock-up.
  const words = item.title.split(' ')
  return (
    <header className="wrap flex flex-col items-start gap-4 pt-8 sm:pt-12">
      <Crumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Writing', href: '/writing' }, { label: item.topic }]}
      />
      <h1 className="mt-3 mb-3.5 max-w-[900px] font-serif text-[clamp(24.96px,3.276vw,43.68px)] leading-[1.08] tracking-[-0.012em]">
        {words.slice(0, -2).join(' ')} <Highlight>{words.slice(-2).join(' ')}</Highlight>
      </h1>
      <p className="max-w-[900px] text-lede text-muted">{item.summary}</p>
      <div className="flex w-full flex-wrap items-center gap-3.5 border-t border-line pt-[18px]">
        <span className="grid size-[34px] place-items-center rounded-full border border-accent font-serif text-sm text-accent-2">
          AM
        </span>
        <span className="flex flex-col gap-0.5">
          <strong>Abhishek Maurya</strong>
          <span className="text-note text-muted">
            {longDate(item.date)} · {timeLabel(item)} · {item.topic}
          </span>
        </span>
        <CopyButton
          label="Copy link"
          className="caps ml-auto min-h-11 rounded-full border border-line px-[18px]"
        />
      </div>
    </header>
  )
}

/** Older piece on the left, newer on the right; a missing side leaves its place empty. */
function PreviousNext({ item, writing }: { item: Writing; writing: Writing[] }) {
  const index = writing.findIndex((other) => other.slug === item.slug)
  const older = writing.at(index + 1)
  const newer = index > 0 ? writing[index - 1] : undefined
  return (
    <nav aria-label="More writing" className="wrap grid gap-3 pt-8 sm:grid-cols-2">
      {older && <NeighbourCard item={older} label="Previous" />}
      {newer && (
        <NeighbourCard item={newer} label="Next" className="sm:col-start-2 sm:items-end sm:text-right" />
      )}
    </nav>
  )
}

function NeighbourCard({ item, label, className }: { item: Writing; label: string; className?: string }) {
  return (
    <Link
      href={`/writing/${item.slug}`}
      className={cardClass({ lift: true }, `flex flex-col gap-3 p-6 ${className ?? ''}`)}
    >
      <span className="caps text-muted">{label}</span>
      <strong className="font-serif text-[18.72px] leading-[1.1] font-normal">{item.title}</strong>
    </Link>
  )
}
