import type { Writing, WritingKind, WritingTopic } from '@/site/data/sample-data'

export type WritingFilter = { query: string; kind: WritingKind | 'all'; topic: WritingTopic | 'all' }

/** The writing that matches the search words (in the title or topic), the type and the topic. */
export function filterWriting(items: Writing[], { query, kind, topic }: WritingFilter): Writing[] {
  const words = query.trim().toLowerCase()
  return items.filter(
    (item) =>
      (kind === 'all' || item.kind === kind) &&
      (topic === 'all' || item.topic === topic) &&
      (words === '' || `${item.title} ${item.topic}`.toLowerCase().includes(words)),
  )
}

/** "6 min read", or "2 min watch" for a video. */
export function timeLabel({ kind, minutes }: Writing): string {
  return `${minutes} min ${kind === 'Video' ? 'watch' : 'read'}`
}
