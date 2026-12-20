import Link from 'next/link'

import { longDate } from '@/lib/dates'
import { type ArticleBlock, sampleArticle as article, type Writing, writing } from '@/site/data/sample-data'
import { cardClass } from '@/site/ui/Card'
import { CopyButton } from '@/site/ui/CopyButton'
import { Cover } from '@/site/ui/Cover'
import { Crumbs } from '@/site/ui/Crumbs'
import { Highlight } from '@/site/ui/SectionHead'
import { TechTags } from '@/site/ui/Tag'
import { TextLink } from '@/site/ui/TextLink'
import { PlayRing } from '@/site/video/PlayRing'

import { timeLabel } from './filter'
import { TableOfContents } from './TableOfContents'

/** An article: head with byline, cover, contents beside the text, then previous and next. */
export function ArticlePage({ item }: { item: Writing }) {
  const headings = article.blocks.filter((block) => block.type === 'h2')
  return (
    <article>
      <Head item={item} />
      <div className="wrap mt-7">
        <Cover kind={item.cover} className="h-[clamp(180px,26vw,340px)] rounded-card border border-line" />
      </div>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-14 pt-7 lg:grid-cols-[220px_minmax(0,680px)] lg:justify-center">
        <TableOfContents headings={headings} />
        <div className="flex flex-col gap-3.5 text-[17px] leading-[1.75]">
          {article.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
          <div className="flex flex-wrap justify-between gap-3.5 border-t border-line pt-[22px]">
            <TechTags>{article.tags}</TechTags>
            <TextLink href={article.caseStudyHref}>Read the full case study</TextLink>
          </div>
        </div>
      </div>
      <PreviousNext item={item} />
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
      <p className="max-w-[900px] text-lede text-muted">{article.lede}</p>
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

/** One piece of the article body. */
function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>
    case 'h2':
      return (
        <h2 id={block.id} className="mt-4 scroll-mt-[100px] font-serif text-[21.84px] leading-[1.2]">
          {block.text}
        </h2>
      )
    case 'callout':
      return (
        <div className="rounded-r-xl border-l-[3px] border-accent bg-accent/8 px-[22px] py-[18px] text-body leading-[1.75]">
          <strong>{block.title}</strong> {block.text}
        </div>
      )
    case 'code':
      return (
        <pre className="relative my-3.5 overflow-x-auto rounded-[14px] bg-code-bg p-[22px] font-mono text-[14px] leading-[1.7] text-code-ink">
          <CopyButton
            text={block.code}
            label="Copy"
            className="caps absolute top-2.5 right-2.5 min-h-[34px] rounded-full border border-code-line px-3"
          />
          <code>{block.code}</code>
        </pre>
      )
    case 'video':
      return (
        <figure className="my-1 flex flex-col gap-2.5">
          <div className="relative aspect-video rounded-[14px] border border-line bg-surface bg-[radial-gradient(90%_80%_at_50%_0%,rgb(var(--glow)/0.18),transparent_70%)]">
            <span aria-hidden="true" className="absolute top-1/2 left-1/2 -mt-[54px] -ml-[54px] size-[108px]">
              <PlayRing label="Soon" />
            </span>
          </div>
          <figcaption className="text-note text-muted">{block.caption} Video coming soon.</figcaption>
        </figure>
      )
    case 'list':
      return (
        <ul className="my-[17px] flex list-disc flex-col gap-2 pl-[22px]">
          {block.items.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )
  }
}

/** Older piece on the left, newer on the right; a missing side leaves its place empty. */
function PreviousNext({ item }: { item: Writing }) {
  const index = writing.indexOf(item)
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
