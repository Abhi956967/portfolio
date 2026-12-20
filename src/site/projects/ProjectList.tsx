'use client'

import { useMemo, useRef, useState } from 'react'

import { countBy } from '@/lib/count'
import { pageOf } from '@/lib/paging'
import { type Project, type ProjectKind, projectKinds } from '@/site/data/content'
import { Pager } from '@/site/ui/Pager'
import { Chip } from '@/site/ui/Tag'

import { ProjectTile } from './ProjectTile'

const PER_PAGE = 6

type Filter = ProjectKind | 'all'

/** The project grid with a kind filter and pages of six. */
export function ProjectList({ projects }: { projects: Project[] }) {
  // How many projects each kind has, counted once per list.
  const kindCounts = useMemo(() => countBy(projects, (project) => project.kind), [projects])
  const [filter, setFilter] = useState<Filter>('all')
  const [page, setPage] = useState(1)
  const listRef = useRef<HTMLElement>(null)

  const matching = filter === 'all' ? projects : projects.filter((project) => project.kind === filter)
  const view = pageOf(matching, page, PER_PAGE)

  const choose = (next: Filter) => {
    setFilter(next)
    setPage(1)
  }
  const goTo = (next: number) => {
    setPage(next)
    listRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <section ref={listRef} id="list" className="wrap flex scroll-mt-[90px] flex-col gap-3 pt-7">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div
          role="group"
          aria-label="Filter by kind"
          className="flex gap-1.5 max-sm:w-full max-sm:overflow-x-auto max-sm:pb-1 max-sm:[scrollbar-width:none]"
        >
          <Chip pressed={filter === 'all'} count={projects.length} onClick={() => choose('all')}>
            All
          </Chip>
          {projectKinds.map((kind) => (
            <Chip
              key={kind}
              pressed={filter === kind}
              count={kindCounts.get(kind) ?? 0}
              onClick={() => choose(kind)}
            >
              {kind}
            </Chip>
          ))}
        </div>
        <p aria-live="polite" className="text-note text-muted max-sm:w-full">
          {view.first > 0 ? `Showing ${view.first}–${view.last} of ${matching.length}` : ''}
        </p>
      </div>

      {view.items.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {view.items.map((project) => (
            // On tablets an odd last card fills the row.
            <li key={project.slug} className="flex sm:max-lg:last:odd:col-span-2">
              <ProjectTile project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-note text-muted">No projects in this group yet.</p>
      )}

      <Pager page={view.page} pageCount={view.pageCount} onGo={goTo} />
    </section>
  )
}
