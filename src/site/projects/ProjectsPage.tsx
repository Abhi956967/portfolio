import { projects, projectStats } from '@/site/data/sample-data'
import { Crumbs } from '@/site/ui/Crumbs'
import { Highlight } from '@/site/ui/SectionHead'

import { ProjectList } from './ProjectList'

/** All projects: a short page hero with proof numbers, then the filterable list. */
export function ProjectsPage() {
  return (
    <>
      <section className="wrap flex flex-col items-start gap-2.5 pt-8">
        <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'All projects' }]} />
        <h1 className="mt-3 mb-3.5 font-serif text-[clamp(28.08px,3.744vw,53.04px)] leading-none tracking-[-0.012em]">
          All <Highlight>projects</Highlight>{' '}
          <sup className="static top-0 align-super font-mono text-[16px] leading-4 tracking-normal text-accent">
            {projects.length}
          </sup>
        </h1>
        <p className="max-w-[640px] text-lede text-muted">
          Company and personal work. Each project has a case study; most also have a demo video.
        </p>
        <dl className="mt-2 grid w-full grid-cols-3 border-y border-line">
          {projectStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1.5 py-3 pr-2.5 not-first:border-l not-first:border-line not-first:pl-3 sm:pr-6 sm:not-first:pl-6"
            >
              <dt className="font-serif text-[26.52px] leading-none text-gold">{stat.value}</dt>
              <dd className="text-[12px] text-muted sm:text-[14px]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ProjectList />
    </>
  )
}
