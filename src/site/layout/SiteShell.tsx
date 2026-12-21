import type { ReactNode } from 'react'

import { env } from '@/lib/env'

import { getProjects } from '@/site/data/get-projects'
import { getSiteInfo } from '@/site/data/get-site-info'
import { getWriting } from '@/site/data/get-writing'
import { isPreview } from '@/site/data/payload'
import { Extras } from '@/site/extras/Extras'
import { buildMenu } from '@/site/extras/menu-index'
import { PreviewBar } from '@/site/preview/PreviewBar'

import { Footer } from './Footer'
import { Header } from './Header'
import { PauseOffscreenMotion } from './PauseOffscreenMotion'
import { RevealOnScroll } from './RevealOnScroll'
import { SiteProvider } from './SiteContext'

/** Every public page: skip link, paper grain, header, the page itself, footer, and the extras (quick menu, resume preview, WhatsApp). */
export async function SiteShell({ children }: { children: ReactNode }) {
  const [info, projects, writing, preview] = await Promise.all([
    getSiteInfo(),
    getProjects(),
    getWriting(),
    isPreview(),
  ])
  return (
    <SiteProvider value={{ ...info, menu: buildMenu(projects, writing) }}>
      <Extras>
        <a
          href="#top"
          className="fixed -top-[60px] left-4 z-100 rounded-full bg-accent-2 px-4 py-2.5 text-[13px] text-on-accent transition-[top] duration-200 focus:top-3"
        >
          Skip to content
        </a>
        <PaperGrain />
        <Header />
        <main id="top">{children}</main>
        <Footer info={info} />
        <RevealOnScroll />
        <PauseOffscreenMotion />
        {preview && <PreviewBar serverURL={env.NEXT_PUBLIC_SITE_URL} />}
      </Extras>
    </SiteProvider>
  )
}

/** A faint noise layer over the whole page that gives the paper feel. */
function PaperGrain() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-60 size-full opacity-(--grain) mix-blend-overlay"
    >
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  )
}
