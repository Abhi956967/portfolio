'use client'

import { ErrorPage } from '@/site/pages/ErrorPage'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorPage retry={reset} />
}
