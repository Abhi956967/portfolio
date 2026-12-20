import { notFound } from 'next/navigation'

import { getProject, getProjects } from '@/site/data/get-projects'
import { shareImage } from '@/site/share/share-image'

// One share image per published case study; one published later is made on its first request.
export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject((await params).slug)
  if (!project) notFound()
  return shareImage({ label: 'Case study', title: project.title, summary: project.summary })
}
