import { PrivacyPage } from '@/site/pages/PrivacyPage'
import { pageMetadata } from '@/site/seo'

export const generateMetadata = () =>
  pageMetadata({
    title: 'Privacy',
    description: 'What this site collects and why.',
    path: '/privacy',
  })

export default function Page() {
  return <PrivacyPage />
}
