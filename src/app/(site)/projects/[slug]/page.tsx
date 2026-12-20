import { notFound } from 'next/navigation'

import { projectBySlug, projects } from '@/site/data/sample-data'
import { CaseStudyPage } from '@/site/projects/CaseStudyPage'
import { pageMetadata } from '@/site/seo'

type Props = { params: Promise<{ slug: string }> }

// Every case study is built ahead of time; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const project = projectBySlug.get((await params).slug)
  return project
    ? pageMetadata({
        title: `${project.title} · Case study`,
        description: project.summary,
        path: `/projects/${project.slug}`,
        image: `/projects/${project.slug}/og.png`,
      })
    : {}
}

export default async function Page({ params }: Props) {
  const project = projectBySlug.get((await params).slug)
  if (!project) notFound()
  return <CaseStudyPage project={project} />
}
