import { ResumePage } from '@/site/resume/ResumePage'
import { pageMetadata } from '@/site/seo'

export const metadata = pageMetadata({
  title: 'Resume',
  description: 'Experience, skills and education of Abhishek Maurya, AI/ML and Forward Deployed Engineer.',
  path: '/resume',
})

export default function Page() {
  return <ResumePage />
}
