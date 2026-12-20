import type { FeaturedProject } from '@/site/data/content'
import { ProjectCard } from '@/site/projects/ProjectCard'
import { SeeAll } from '@/site/ui/SeeAll'
import { Highlight, Section } from '@/site/ui/SectionHead'

/** 03 Selected projects: three cards, each opening its case study. */
export function Work({ projects }: { projects: FeaturedProject[] }) {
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
      action={<SeeAll href="/projects">See all projects</SeeAll>}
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
