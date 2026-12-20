import type { GlobalSlug, Payload } from 'payload'

import {
  sampleAbout,
  sampleArticle,
  sampleCaseStudy,
  sampleDemo,
  sampleHome,
  sampleProjects,
  sampleResume,
  sampleSiteSettings,
  sampleWriting,
} from './content'
import { richText } from './lexical'

export type SeedReport = { projects: number; writing: number; globals: string[] }

/**
 * Puts the sample content into Studio, filling only what is missing: a project or piece of writing
 * whose slug already exists is left alone, and a global that was ever saved is left alone. So it
 * never overwrites the owner's content and is safe to run again. Returns what it added.
 */
export async function seed(payload: Payload): Promise<SeedReport> {
  const projectIds = await seedProjects(payload)
  const writing = await seedWriting(payload, projectIds.get(sampleDemo.project))
  const globals = await seedGlobals(payload, projectIds.get(sampleDemo.project))
  return { projects: projectIds.added, writing, globals }
}

/** Slug → id of the items of a collection that have one of the given slugs. */
async function idsBySlug(payload: Payload, collection: 'projects' | 'writing', slugs: string[]) {
  const { docs } = await payload.find({
    collection,
    where: { slug: { in: slugs } },
    pagination: false,
    depth: 0,
    draft: true,
    select: { slug: true },
  })
  return new Map(docs.map((doc) => [doc.slug as string, doc.id]))
}

async function seedProjects(payload: Payload) {
  const ids = await idsBySlug(
    payload,
    'projects',
    sampleProjects.map((p) => p.slug as string),
  )
  let added = 0
  for (const project of sampleProjects) {
    if (ids.has(project.slug as string)) continue
    const isDemo = project.slug === sampleDemo.project
    const doc = await payload.create({
      collection: 'projects',
      data: {
        ...project,
        caseStudy: sampleCaseStudy,
        ...(isDemo && { demoChapters: sampleDemo.chapters, demoLength: sampleDemo.length }),
        _status: 'published',
      },
    })
    ids.set(doc.slug as string, doc.id)
    added++
  }
  return Object.assign(ids, { added })
}

async function seedWriting(payload: Payload, caseStudyId: number | undefined) {
  const ids = await idsBySlug(
    payload,
    'writing',
    sampleWriting.map((w) => w.slug as string),
  )
  const body = richText(sampleArticle.blocks)
  let added = 0
  for (const item of sampleWriting) {
    if (ids.has(item.slug as string)) continue
    await payload.create({
      collection: 'writing',
      data: { ...item, body, tags: sampleArticle.tags, project: caseStudyId, _status: 'published' },
    })
    added++
  }
  return added
}

async function seedGlobals(payload: Payload, demoProjectId: number | undefined) {
  const samples: [GlobalSlug, Record<string, unknown>][] = [
    ['site-settings', sampleSiteSettings],
    ['home', { ...sampleHome, demo: { project: demoProjectId } }],
    ['about', sampleAbout],
    ['resume', sampleResume],
  ]
  const added: string[] = []
  for (const [slug, data] of samples) {
    const current = await payload.findGlobal({ slug, depth: 0 })
    if (current.updatedAt) continue // saved before: the owner's text stays
    await payload.updateGlobal({ slug, data })
    added.push(slug)
  }
  return added
}
