import { notFound } from 'next/navigation'

import { projectBySlug, projects } from '@/site/data/sample-data'
import { shareImage } from '@/site/share/share-image'

// One share image per case study, built ahead of time; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const project = projectBySlug.get((await params).slug)
  if (!project) notFound()
  return shareImage({ label: 'Case study', title: project.title, summary: project.summary })
}
