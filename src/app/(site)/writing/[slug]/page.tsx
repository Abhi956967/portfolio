import { notFound } from 'next/navigation'

import { getWriting, getWritingItem } from '@/site/data/get-writing'
import { pageMetadata } from '@/site/seo'
import { ArticlePage } from '@/site/writing/ArticlePage'

type Props = { params: Promise<{ slug: string }> }

// Published pieces are built ahead of time; one published later is built on its first visit.
export async function generateStaticParams() {
  return (await getWriting()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const item = await getWritingItem((await params).slug)
  return item
    ? pageMetadata({
        title: item.seo.title ?? item.title,
        description: item.seo.description ?? item.summary,
        path: `/writing/${item.slug}`,
        image: `/writing/${item.slug}/og.png`,
      })
    : {}
}

export default async function Page({ params }: Props) {
  const [item, writing] = await Promise.all([getWritingItem((await params).slug), getWriting()])
  if (!item) notFound()
  return <ArticlePage item={item} writing={writing} />
}
