import Link from 'next/link'

import { projects } from '@/site/data/sample-data'
import { ProjectCard } from '@/site/projects/ProjectCard'
import { ArrowRightIcon } from '@/site/ui/icons'
import { Highlight, Section } from '@/site/ui/SectionHead'

/** 03 Selected projects: three cards, each opening its case study. */
export function Work() {
  return (
    <Section
      id="work"
      num="03"
      title={
        <>
          Selected <Highlight>projects</Highlight>
        </>
      }
      note="Each project has a demo video, the architecture and the result."
      action={
        <Link
          href="/projects"
          className="group caps inline-flex items-center gap-2.5 border-b border-accent py-1 text-[11px] text-accent-2 sm:ml-6"
        >
          See all projects
          <ArrowRightIcon className="transition-transform duration-400 ease-calm group-hover:translate-x-1.5" />
        </Link>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            className="sm:max-lg:last:odd:col-span-full"
          />
        ))}
      </div>
    </Section>
  )
}
