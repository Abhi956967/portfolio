import type { LivePreviewConfig } from 'payload'

import { env } from '../lib/env'

/** The public page that shows a Studio item, or null while it has no slug yet. */
function pagePath(collection: string | undefined, slug: unknown): string | null {
  if (collection === 'projects' || collection === 'writing') {
    return typeof slug === 'string' && slug ? `/${collection}/${slug}` : null
  }
  return null
}

/** Where each global shows on the site. */
const globalPaths: Record<string, string> = { home: '/', about: '/#about' }

/**
 * The address that opens a page in draft preview: /preview checks that the owner is signed in,
 * turns on draft mode and goes to the page (src/site/preview/preview-mode.ts).
 */
export const previewUrl = (path: string) =>
  new URL(`/preview?path=${encodeURIComponent(path)}`, env.NEXT_PUBLIC_SITE_URL).href

/** The Preview button on projects and writing: opens the draft page in a new tab. */
export const previewButton =
  (collection: 'projects' | 'writing') =>
  (doc: Record<string, unknown>): string | null => {
    const path = pagePath(collection, doc.slug)
    return path && previewUrl(path)
  }

/** Live preview: the real page beside the edit form, refreshed on every save and autosave. */
export const livePreview: LivePreviewConfig & { collections: string[]; globals: string[] } = {
  collections: ['projects', 'writing'],
  globals: ['home', 'about'],
  breakpoints: [
    { name: 'phone', label: 'Phone', width: 375, height: 812 },
    { name: 'tablet', label: 'Tablet', width: 768, height: 1024 },
    { name: 'laptop', label: 'Laptop', width: 1440, height: 900 },
  ],
  url: ({ collectionConfig, globalConfig, data }) => {
    const path = globalConfig ? globalPaths[globalConfig.slug] : pagePath(collectionConfig?.slug, data.slug)
    return path ? previewUrl(path) : null
  },
}
