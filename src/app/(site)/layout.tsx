import type React from 'react'

import { SiteShell } from '@/site/layout/SiteShell'
import { baseMetadata } from '@/site/seo'
import { THEMES, themeScript } from '@/site/theme'
import { fontVariables } from '@/styles/fonts'
import '@/styles/globals.css'

export const generateMetadata = baseMetadata

// The head script may change data-theme before React loads, so the attribute is allowed to differ.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme={THEMES.light} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
