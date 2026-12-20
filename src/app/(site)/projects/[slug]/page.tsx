import { notFound } from 'next/navigation'

import { projectBySlug, projects } from '@/site/data/sample-data'
import { CaseStudyPage } from '@/site/projects/CaseStudyPage'

type Props = { params: Promise<{ slug: string }> }

// Every case study is built ahead of time; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const project = projectBySlug.get((await params).slug)
  return project
    ? { title: `${project.title} · Case study · Abhishek Maurya`, description: project.summary }
    : {}
}

export default async function Page({ params }: Props) {
  const project = projectBySlug.get((await params).slug)
  if (!project) notFound()
  return <CaseStudyPage project={project} />
}
