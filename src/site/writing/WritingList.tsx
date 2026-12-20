'use client'

import { Fragment, useMemo, useRef, useState } from 'react'

import { countBy } from '@/lib/count'
import { yearOf } from '@/lib/dates'
import { pageOf } from '@/lib/paging'
import { type Writing, type WritingKind, type WritingTopic, writingTopics } from '@/site/data/content'
import { SearchIcon } from '@/site/ui/icons'
import { Pager } from '@/site/ui/Pager'
import { Chip } from '@/site/ui/Tag'

import { filterWriting, type WritingFilter } from './filter'
import { WritingRow } from './WritingRow'

const PER_PAGE = 8

const kinds: { value: WritingKind | 'all'; label: string }[] = [
  { value: 'all', label: 'Everything' },
  { value: 'Article', label: 'Articles' },
  { value: 'Note', label: 'Notes' },
  { value: 'Video', label: 'Videos' },
]

// Chip rows scroll sideways on phones instead of wrapping.
const CHIP_ROW = 'flex gap-1.5 max-sm:overflow-x-auto max-sm:pb-1 max-sm:[scrollbar-width:none]'

/** Search, type and topic filters, then the list grouped by year, eight per page. */
export function WritingList({ writing }: { writing: Writing[] }) {
  // How many pieces each topic has, counted once per list.
  const topicCounts = useMemo(() => countBy(writing, (item) => item.topic), [writing])
  const [filter, setFilter] = useState<WritingFilter>({ query: '', kind: 'all', topic: 'all' })
  const [page, setPage] = useState(1)
  const listRef = useRef<HTMLElement>(null)

  const view = pageOf(filterWriting(writing, filter), page, PER_PAGE)

  const change = (next: Partial<WritingFilter>) => {
    setFilter({ ...filter, ...next })
    setPage(1)
  }
  const goTo = (next: number) => {
    setPage(next)
    listRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <section ref={listRef} id="list" className="wrap flex scroll-mt-[90px] flex-col gap-3 pt-7">
      <div className="flex flex-wrap items-stretch justify-between gap-x-4 gap-y-2">
        <label className="flex min-h-10 flex-[1_1_320px] items-center gap-2.5 rounded-full border border-line bg-surface px-4 text-muted focus-within:border-accent">
          <SearchIcon />
          <span className="sr-only">Search writing</span>
          <input
            type="search"
            value={filter.query}
            onChange={(e) => change({ query: e.target.value })}
            placeholder="Search by title or topic"
            className="h-[38px] min-w-0 flex-1 bg-transparent text-[14px] text-text outline-none"
          />
        </label>
        <div role="group" aria-label="Filter by type" className={`${CHIP_ROW} p-[3px]`}>
          {kinds.map(({ value, label }) => (
            <Chip key={value} pressed={filter.kind === value} onClick={() => change({ kind: value })}>
              {label}
            </Chip>
          ))}
        </div>
      </div>
      <div role="group" aria-label="Filter by topic" className={CHIP_ROW}>
        <Chip
          pressed={filter.topic === 'all'}
          count={writing.length}
          onClick={() => change({ topic: 'all' })}
        >
          All
        </Chip>
        {writingTopics.map((topic: WritingTopic) => (
          <Chip
            key={topic}
            pressed={filter.topic === topic}
            count={topicCounts.get(topic) ?? 0}
            onClick={() => change({ topic })}
          >
            {topic}
          </Chip>
        ))}
      </div>

      {view.items.length > 0 ? (
        <div className="flex flex-col">
          {view.items.map((item, i) => {
            // A year heading before the first piece of each year on this page.
            const year = yearOf(item.date)
            const newYear = i === 0 || year !== yearOf(view.items[i - 1].date)
            return (
              <Fragment key={item.slug}>
                {newYear && <h2 className="caps border-b border-line pt-5 pb-2 text-accent">{year}</h2>}
                <WritingRow item={item} />
              </Fragment>
            )
          })}
        </div>
      ) : (
        <p className="text-note text-muted">Nothing matches. Try another word or topic.</p>
      )}

      <Pager page={view.page} pageCount={view.pageCount} onGo={goTo} />
    </section>
  )
}
