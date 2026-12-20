import { notFound } from 'next/navigation'

import { writing, writingBySlug } from '@/site/data/sample-data'
import { pageMetadata } from '@/site/seo'
import { ArticlePage } from '@/site/writing/ArticlePage'

type Props = { params: Promise<{ slug: string }> }

// Every article is built ahead of time; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return writing.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const item = writingBySlug.get((await params).slug)
  return item
    ? pageMetadata({
        title: item.title,
        description: item.summary,
        path: `/writing/${item.slug}`,
        image: `/writing/${item.slug}/og.png`,
      })
    : {}
}

export default async function Page({ params }: Props) {
  const item = writingBySlug.get((await params).slug)
  if (!item) notFound()
  return <ArticlePage item={item} />
}
