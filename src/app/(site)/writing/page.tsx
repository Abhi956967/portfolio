import { getWriting } from '@/site/data/get-writing'
import { pageMetadata } from '@/site/seo'
import { WritingPage } from '@/site/writing/WritingPage'

export const generateMetadata = () =>
  pageMetadata({
    title: 'Writing',
    description: 'Articles, short notes and demo videos from real AI projects.',
    path: '/writing',
  })

export default async function Page() {
  return <WritingPage writing={await getWriting()} />
}
