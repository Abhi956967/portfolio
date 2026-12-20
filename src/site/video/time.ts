import type { Chapter } from '@/site/data/sample-data'

/** The chapter playing at `time`: the last one that starts at or before it. */
export function currentChapter(chapters: Chapter[], time: number): Chapter | undefined {
  let found: Chapter | undefined
  for (const chapter of chapters) if (chapter.at <= time) found = chapter // chapters are in time order
  return found
}

/** Seconds as m:ss, e.g. 95 → "1:35". */
export function clock(seconds: number): string {
  const s = Math.floor(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
