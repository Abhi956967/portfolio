import { describe, expect, it } from 'vitest'

import { countBy } from '@/lib/count'
import { listDate, longDate, yearOf } from '@/lib/dates'
import { toWriting } from '@/site/data/get-writing'
import { sampleWriting } from '@/studio/seed/content'
import type { Writing as WritingDoc } from '@/studio/payload-types'
import { filterWriting, timeLabel } from '@/site/writing/filter'

const everything = { query: '', kind: 'all', topic: 'all' } as const

// The seed's sample writing, shaped the way the site reads it from Studio.
const writing = sampleWriting.map((item, i) =>
  toWriting({ ...item, id: i, createdAt: '', updatedAt: '' } as WritingDoc),
)

describe('toWriting', () => {
  it('keeps the day of a full publish date and fills empty fields', () => {
    const item = toWriting({ ...sampleWriting[0], publishedAt: '2026-12-12T00:00:00.000Z' } as WritingDoc)
    expect(item).toMatchObject({ date: '2026-12-12', tags: null, project: null, body: null, featured: true })
  })
})

describe('filterWriting', () => {
  it('keeps everything with no filter', () => {
    expect(filterWriting(writing, everything)).toHaveLength(writing.length)
  })

  it('searches the title and topic, ignoring case', () => {
    const titles = filterWriting(writing, { ...everything, query: '  RAG ' }).map((item) => item.topic)
    expect(titles).toEqual(['RAG', 'RAG', 'RAG'])
  })

  it('combines type and topic', () => {
    const found = filterWriting(writing, { ...everything, kind: 'Video', topic: 'RAG' })
    expect(found.map((item) => item.slug)).toEqual(['walkthrough-document-qa'])
  })
})

describe('labels', () => {
  it('says read or watch', () => {
    expect(timeLabel(writing[0])).toBe('6 min read')
    expect(timeLabel(writing[2])).toBe('2 min watch')
  })

  it('prints dates the same on any machine', () => {
    expect(listDate('2026-12-12')).toBe('Dec 12, 2026')
    expect(longDate('2026-12-12')).toBe('12 Dec 2026')
    expect(yearOf('2026-12-12')).toBe('2026')
  })
})

describe('countBy', () => {
  it('counts items per key in one pass', () => {
    expect(countBy(['a', 'b', 'a'], (x) => x)).toEqual(
      new Map([
        ['a', 2],
        ['b', 1],
      ]),
    )
  })
})
