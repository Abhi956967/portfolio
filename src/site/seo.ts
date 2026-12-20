import type { Metadata, MetadataRoute } from 'next'

import { env } from '@/lib/env'
import { getProjects } from '@/site/data/get-projects'
import { getSettings } from '@/site/data/get-settings'
import { getWriting } from '@/site/data/get-writing'

/** Server only: it reads the site address from the environment. */
const siteUrl = new URL(env.NEXT_PUBLIC_SITE_URL)

/** Defaults for every public page; each page adds its own title, description and canonical link. */
export async function baseMetadata(): Promise<Metadata> {
  const { name, role, description } = await getSettings()
  return { metadataBase: siteUrl, title: `${name} · ${role}`, description }
}

/**
 * Title, description, canonical link and share tags for one page. Leave `title` out for Home. Share
 * images live at `og.png` routes: the site one, or the page's own (case studies, writing).
 * Next replaces (does not merge) openGraph and twitter per page, so every page sets them in full.
 */
export async function pageMetadata({
  title,
  description,
  path,
  image = '/og.png',
}: {
  title?: string
  description?: string
  path: string
  image?: string
}): Promise<Metadata> {
  const settings = await getSettings()
  const fullTitle = title ? `${title} · ${settings.name}` : `${settings.name} · ${settings.role}`
  description ??= settings.description
  const images = [{ url: image, width: 1200, height: 630, alt: fullTitle }]
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: settings.name,
      locale: 'en_IN',
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  }
}

/** Every public page for sitemap.xml, with the published projects and writing. */
export async function sitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const [projects, writing] = await Promise.all([getProjects(), getWriting()])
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
