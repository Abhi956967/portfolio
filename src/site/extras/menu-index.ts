import type { Project, Writing } from '@/site/data/content'
import { site } from '@/site/site-config'

/** What a quick menu entry does: go to a link, open the resume or WhatsApp, or switch the theme. */
export type MenuDo = { href: string } | { open: 'resume' | 'whatsapp' } | { theme: true }
export type MenuEntry = { label: string; kind: string; do: MenuDo }

const section = (label: string, id: string): MenuEntry => ({
  label,
  kind: 'Section',
  do: { href: `/#${id}` },
})
const page = (label: string, href: string): MenuEntry => ({ label, kind: 'Page', do: { href } })

/** Every place the quick menu can reach: Home sections, pages, actions, then projects and writing. */
export const buildMenu = (
  projects: Pick<Project, 'slug' | 'title'>[],
  writing: Pick<Writing, 'slug' | 'title' | 'kind'>[],
): MenuEntry[] => [
  section('Overview', 'glance'),
  section('Featured demo', 'demo'),
  section('Projects', 'work'),
  section('How a call flows', 'flow'),
  section('Test results', 'evals'),
  section('Skills and tools', 'stack'),
  section('Engineering notes', 'notes'),
  section('Contact', 'talk'),
  page('All projects', '/projects'),
  page('Writing', '/writing'),
  page('Resume page', site.resumeHref),
  page('Privacy', '/privacy'),
  { label: 'Open resume', kind: 'Action', do: { open: 'resume' } },
  { label: 'Chat on WhatsApp', kind: 'Action', do: { open: 'whatsapp' } },
  { label: 'Switch light / dark', kind: 'Action', do: { theme: true } },
  ...projects.map((p) => ({ label: p.title, kind: 'Project', do: { href: `/projects/${p.slug}` } })),
  ...writing.map((w) => ({ label: w.title, kind: w.kind, do: { href: `/writing/${w.slug}` } })),
]

/**
 * Entries that contain the query, best first: the label starts with it, then a word starts with it,
 * then it appears anywhere. Ties keep the list order. An empty query returns everything.
 */
export function searchMenu(entries: MenuEntry[], query: string): MenuEntry[] {
  const q = query.trim().toLowerCase()
  if (!q) return entries
  const rank = (label: string) => {
    const text = label.toLowerCase()
    if (text.startsWith(q)) return 0
    if (text.includes(` ${q}`)) return 1
    return text.includes(q) ? 2 : -1
  }
  return entries
    .map((entry) => ({ entry, score: rank(entry.label) }))
    .filter(({ score }) => score >= 0)
    .sort((a, b) => a.score - b.score)
    .map(({ entry }) => entry)
}
