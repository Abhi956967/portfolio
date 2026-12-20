import { getProjects } from '@/site/data/get-projects'
import { getHome } from '@/site/data/get-settings'
import { ProjectsPage } from '@/site/projects/ProjectsPage'
import { pageMetadata } from '@/site/seo'

export const generateMetadata = () =>
  pageMetadata({
    title: 'All projects',
    description:
      'Company and personal AI work: voice agents, chat, RAG and automation, each with a case study.',
    path: '/projects',
  })

export default async function Page() {
  const [projects, home] = await Promise.all([getProjects(), getHome()])
  return <ProjectsPage projects={projects} stats={home.proof?.numbers ?? []} />
}
