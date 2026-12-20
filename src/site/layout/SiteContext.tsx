'use client'

import { createContext, type ReactNode, use } from 'react'

import type { SiteInfo } from '@/site/data/get-site-info'
import type { MenuEntry } from '@/site/extras/menu-index'

export type SiteData = SiteInfo & { menu: MenuEntry[] }

const SiteContext = createContext<SiteData | null>(null)

/** Gives client parts (header, quick menu, WhatsApp, resume preview) the Studio data read by SiteShell. */
export function SiteProvider({ value, children }: { value: SiteData; children: ReactNode }) {
  return <SiteContext value={value}>{children}</SiteContext>
}

/** The site's settings, resume and quick menu entries, inside SiteShell. */
export function useSite(): SiteData {
  const site = use(SiteContext)
  if (!site) throw new Error('useSite must be used inside SiteShell.')
  return site
}
