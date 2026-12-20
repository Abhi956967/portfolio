import { pageMetadata } from '@/site/seo'
import { WritingPage } from '@/site/writing/WritingPage'

export const metadata = pageMetadata({
  title: 'Writing',
  description: 'Articles, short notes and demo videos from real AI projects.',
  path: '/writing',
})

export default function Page() {
  return <WritingPage />
}
