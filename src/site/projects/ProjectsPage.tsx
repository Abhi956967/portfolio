import { projects, projectStats } from '@/site/data/sample-data'
import { PageHero } from '@/site/ui/PageHero'
import { Highlight } from '@/site/ui/SectionHead'

import { ProjectList } from './ProjectList'

/** All projects: a short page hero with proof numbers, then the filterable list. */
export function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="All projects"
        title={
          <>
            All <Highlight>projects</Highlight>
          </>
        }
        count={projects.length}
        lede="Company and personal work. Each project has a case study; most also have a demo video."
      >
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
      </PageHero>
      <ProjectList />
    </>
  )
}
