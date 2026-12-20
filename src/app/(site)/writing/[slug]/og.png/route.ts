import { notFound } from 'next/navigation'

import { getWriting, getWritingItem } from '@/site/data/get-writing'
import { shareImage } from '@/site/share/share-image'

// One share image per published piece; one published later is made on its first request.
export async function generateStaticParams() {
  return (await getWriting()).map(({ slug }) => ({ slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const item = await getWritingItem((await params).slug)
  if (!item) notFound()
  return shareImage({ label: item.kind, title: item.title, summary: item.summary })
}
