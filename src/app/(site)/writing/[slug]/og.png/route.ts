import { notFound } from 'next/navigation'

import { writing, writingBySlug } from '@/site/data/sample-data'
import { shareImage } from '@/site/share/share-image'

// One share image per piece of writing, built ahead of time; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return writing.map(({ slug }) => ({ slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const item = writingBySlug.get((await params).slug)
  if (!item) notFound()
  return shareImage({ label: item.kind, title: item.title, summary: item.summary })
}
