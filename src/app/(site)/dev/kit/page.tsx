import { notFound } from 'next/navigation'

import { env } from '@/lib/env'
import { KitPage } from '@/site/dev/KitPage'

export const metadata = { title: 'Design kit', robots: { index: false, follow: false } }

// A working page for checking the design system; it does not exist on the live site.
export default function Page() {
  if (env.NODE_ENV === 'production') notFound()
  return <KitPage />
}
