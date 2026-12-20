import { ProjectsPage } from '@/site/projects/ProjectsPage'
import { pageMetadata } from '@/site/seo'

export const metadata = pageMetadata({
  title: 'All projects',
  description:
    'Company and personal AI work: voice agents, chat, RAG and automation, each with a case study.',
  path: '/projects',
})

export default function Page() {
  return <ProjectsPage />
}
