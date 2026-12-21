import type { ReactNode } from 'react'

import { fontFamilies } from '@/styles/fonts'

import './studio.scss'

/**
 * Wraps all of Studio: loads the theme (studio.scss) and points Studio's font variables at the
 * site's self-hosted fonts, so Studio and the site look like one product.
 */
export function StudioTheme({ children }: { children: ReactNode }) {
  const fonts = `:root{--studio-serif:${fontFamilies.serif},Georgia,serif;--studio-sans:${fontFamilies.sans},system-ui,sans-serif;--studio-mono:${fontFamilies.mono},ui-monospace,monospace}`
  return (
    <>
      <style>{fonts}</style>
      {children}
    </>
  )
}
