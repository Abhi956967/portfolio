import { describe, expect, it } from 'vitest'

import { countBy } from '@/lib/count'
import { listDate, longDate, yearOf } from '@/lib/dates'
import { writing } from '@/site/data/sample-data'
import { filterWriting, timeLabel } from '@/site/writing/filter'

const everything = { query: '', kind: 'all', topic: 'all' } as const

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
