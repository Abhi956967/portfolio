import { getSiteInfo } from '@/site/data/get-site-info'
import { ResumePage } from '@/site/resume/ResumePage'
import { pageMetadata } from '@/site/seo'

export const generateMetadata = () =>
  pageMetadata({
    title: 'Resume',
    description: 'Experience, skills and education of Abhishek Maurya, AI/ML and Forward Deployed Engineer.',
    path: '/resume',
  })

export default async function Page() {
  return <ResumePage info={await getSiteInfo()} />
}
