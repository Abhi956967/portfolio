import { notFound } from 'next/navigation'

import { getProject, getProjects } from '@/site/data/get-projects'
import { CaseStudyPage } from '@/site/projects/CaseStudyPage'
import { pageMetadata } from '@/site/seo'

type Props = { params: Promise<{ slug: string }> }

// Published case studies are built ahead of time; one published later is built on its first visit.
export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject((await params).slug)
  return project
    ? pageMetadata({
        title: project.seo.title ?? `${project.title} · Case study`,
        description: project.seo.description ?? project.summary,
        path: `/projects/${project.slug}`,
        image: `/projects/${project.slug}/og.png`,
      })
    : {}
}

export default async function Page({ params }: Props) {
  const [project, projects] = await Promise.all([getProject((await params).slug), getProjects()])
  if (!project) notFound()
  return <CaseStudyPage project={project} projects={projects} />
}
