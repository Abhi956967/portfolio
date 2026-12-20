import { getHomeData } from '@/site/data/get-home'
import { HomePage } from '@/site/home/HomePage'
import { pageMetadata } from '@/site/seo'

export const generateMetadata = () => pageMetadata({ path: '/' })

export default async function Page() {
  return <HomePage data={await getHomeData()} />
}
