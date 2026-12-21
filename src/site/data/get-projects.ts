import { cache } from 'react'

import type { Project as ProjectDoc } from '@/studio/payload-types'

import type { CaseStudy, Demo, Project } from './content'
import { fileUrl, hasSlug, payload, readAs, rowsOf } from './payload'

/** Fallback length when chapters are planned but no length was given. */
const DEFAULT_DEMO_LENGTH = 120

function toDemo(doc: ProjectDoc): Demo | null {
  const src = fileUrl(doc.demoVideo)
  const chapters = rowsOf(doc.demoChapters)
  if (!src && chapters.length === 0) return null
  return { src, poster: null, length: doc.demoLength ?? DEFAULT_DEMO_LENGTH, chapters }
}

function toCaseStudy(study: ProjectDoc['caseStudy'] = {}): CaseStudy {
  return {
    lede: study.lede ?? '',
    facts: rowsOf(study.facts),
    problem: { statement: study.problem?.statement ?? '', points: rowsOf(study.problem?.points) },
    steps: rowsOf(study.steps),
    broke: rowsOf(study.broke),
    results: rowsOf(study.results),
    resultNote: study.resultNote ?? null,
  }
}

function toProject(doc: ProjectDoc): Project {
  return {
    slug: doc.slug ?? '',
    title: doc.title,
    summary: doc.summary,
    kind: doc.kind,
    year: doc.year,
    tags: doc.tags,
    cover: doc.cover,
    featured: Boolean(doc.featured),
    visual: doc.visual ?? undefined,
    metrics: doc.metrics ?? undefined,
    demo: toDemo(doc),
    caseStudy: toCaseStudy(doc.caseStudy),
    seo: { title: doc.seo?.title ?? undefined, description: doc.seo?.description ?? undefined },
  }
}

/** Published projects, newest year first (same year: in the order they were added). */
export const getProjects = cache(async (): Promise<Project[]> => {
  const client = await payload()
  const { docs } = await client.find({
    collection: 'projects',
    sort: ['-year', 'createdAt'],
    where: hasSlug,
    pagination: false,
    depth: 1,
    ...(await readAs()),
  })
  return docs.map(toProject)
})

/** One published project by its slug, or undefined. */
export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((project) => project.slug === slug)
}
