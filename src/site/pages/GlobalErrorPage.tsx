import Link from 'next/link'

import { fontVariables } from '@/styles/fonts'
import '@/styles/globals.css'

/**
 * The last resort, when the site's own layout fails: no header, footer or theme script, so it
 * stands on its own page in the light theme.
 */
export function GlobalErrorPage() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="grid min-h-screen place-items-center bg-bg px-6 font-sans text-text">
        <title>Something went wrong · Abhishek Maurya</title>
        <main className="max-w-md text-center">
          <h1 className="font-serif text-4xl">Something went wrong</h1>
          <p className="mt-4 text-muted">The site did not load. Please try again in a minute.</p>
          <Link
            href="/"
            className="caps mt-8 inline-block font-semibold text-accent-2 underline underline-offset-4"
          >
            Go home
          </Link>
        </main>
      </body>
    </html>
  )
}
