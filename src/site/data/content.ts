import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

import type { Project as ProjectDoc, Writing as WritingDoc } from '@/studio/payload-types'

/*
 * The shapes the site uses for Studio content, plus small helpers. No server code here, so client
 * components (filters, lists, the quick menu) can import it; reading happens in the get-* files.
 */

export type ProjectKind = ProjectDoc['kind']
export type Cover = ProjectDoc['cover']
export type ProjectVisual = NonNullable<ProjectDoc['visual']>
export type Chapter = { at: number; title: string }
type Study = NonNullable<ProjectDoc['caseStudy']>
type Rows<K extends keyof Study> = Omit<NonNullable<Study[K]> extends (infer R)[] ? R : never, 'id'>[]

/** A case study with every list present (empty when not filled in Studio), so pages need no null checks. */
export type CaseStudy = {
  lede: string
  facts: Rows<'facts'>
  problem: {
    statement: string
    points: Omit<NonNullable<NonNullable<Study['problem']>['points']>[number], 'id'>[]
  }
  steps: Rows<'steps'>
  broke: Rows<'broke'>
  results: Rows<'results'>
  resultNote: string | null
}

/** Search title and description set in Studio's SEO fields; empty ones fall back to title and summary. */
export type Seo = { title?: string; description?: string }

/** The order of the kind filters on All projects. */
export const projectKinds: ProjectKind[] = ['Voice', 'Chat', 'RAG', 'Automation']

/** A demo player: `src` is null until the recording is uploaded, which shows "coming soon". */
export type Demo = { src: string | null; poster: string | null; length: number; chapters: Chapter[] }

export type Project = Pick<ProjectDoc, 'slug' | 'title' | 'summary' | 'kind' | 'year' | 'tags' | 'cover'> & {
  slug: string
  featured: boolean
  /** Only Home's featured projects have these: the small live visual and the metrics line. */
  visual?: ProjectVisual
  metrics?: string
  /** Null when the project has neither a video nor planned chapters: no demo section. */
  demo: Demo | null
  caseStudy: CaseStudy
  seo: Seo
}

export type FeaturedProject = Project & Required<Pick<Project, 'visual' | 'metrics'>>

/** Home's Work section: projects marked featured that have their visual and metrics set. */
export const featuredOnly = (projects: Project[]) =>
  projects.filter((p): p is FeaturedProject => p.featured && Boolean(p.visual && p.metrics))

/** True only when the project's video can actually play, so a card never promises a missing video. */

/** True only when the project's video can actually play, so a card never promises a missing video. */
export const canPlayVideo = (project: Project) => Boolean(project.demo?.src)

export type WritingKind = WritingDoc['kind']
export type WritingTopic = WritingDoc['topic']

/** The order of the topic filters on Writing. */
export const writingTopics: WritingTopic[] = ['Voice', 'Evals', 'RAG', 'Speed', 'Career']

export type Writing = Pick<WritingDoc, 'title' | 'summary' | 'kind' | 'topic' | 'minutes' | 'cover'> & {
  slug: string
  /** Date published, as YYYY-MM-DD. */
  date: string
  featured: boolean
  tags: string | null
  /** The related case study, linked at the end of the article. */
  project: { slug: string; title: string } | null
  body: SerializedEditorState | null
  seo: Seo
}
