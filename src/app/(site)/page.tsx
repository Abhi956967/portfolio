import { HomePage } from '@/site/home/HomePage'
import { pageMetadata } from '@/site/seo'

export const metadata = pageMetadata({ path: '/' })

export default function Page() {
  return <HomePage />
}
