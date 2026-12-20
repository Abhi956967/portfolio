import type { Metadata, MetadataRoute } from 'next'

import { env } from '@/lib/env'
import { projects, writing } from '@/site/data/sample-data'
import { site } from '@/site/site-config'

/** Server only: it reads the site address from the environment. */
const siteUrl = new URL(env.NEXT_PUBLIC_SITE_URL)

/** Defaults for every public page; each page adds its own title, description and canonical link. */
export const baseMetadata: Metadata = {
  metadataBase: siteUrl,
  title: `${site.name} · ${site.role}`,
  description: site.description,
}

/**
 * Title, description, canonical link and share tags for one page. Leave `title` out for Home. Share
 * images live at `og.png` routes: the site one, or the page's own (case studies, writing).
 * Next replaces (does not merge) openGraph and twitter per page, so every page sets them in full.
 */
export function pageMetadata({
  title,
  description = site.description,
  path,
  image = '/og.png',
}: {
  title?: string
  description?: string
  path: string
  image?: string
}): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.role}`
  const images = [{ url: image, width: 1200, height: 630, alt: fullTitle }]
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en_IN',
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  }
}

/** Every public page for sitemap.xml. Phase 3 reads projects and writing from Studio instead. */
export function sitemapEntries(): MetadataRoute.Sitemap {
  const pages = ['/', '/projects', '/writing', '/resume', '/privacy'].map((path) => ({ path }))
  const cases = projects.map(({ slug }) => ({ path: `/projects/${slug}` }))
  const pieces = writing.map(({ slug, date }) => ({ path: `/writing/${slug}`, lastModified: date }))
  return [...pages, ...cases, ...pieces].map(({ path, ...rest }) => ({
    url: new URL(path, siteUrl).href,
    ...rest,
  }))
}

/** robots.txt: everything public is open; Studio, the API and the design kit are not for crawlers. */
export function robotsRules(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/studio', '/api', '/dev'] },
    sitemap: new URL('/sitemap.xml', siteUrl).href,
  }
}
