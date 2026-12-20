import { describe, expect, it } from 'vitest'

import { type MenuEntry, searchMenu } from '@/site/extras/menu-index'

const entry = (label: string): MenuEntry => ({ label, kind: 'Page', do: { href: '/' } })
const labels = (entries: MenuEntry[]) => entries.map((e) => e.label)

describe('searchMenu', () => {
  const entries = ['Invoice data extractor', 'Outbound voice agent', 'Voice notes', 'Writing'].map(entry)

  it('returns everything for an empty query', () => {
    expect(searchMenu(entries, '  ')).toEqual(entries)
  })

  it('puts label starts first, then word starts, then any match, ignoring case', () => {
    expect(labels(searchMenu(entries, 'VOICE'))).toEqual([
      'Voice notes',
      'Outbound voice agent',
      'Invoice data extractor',
    ])
  })

  it('drops entries that do not match', () => {
    expect(searchMenu(entries, 'zzz')).toEqual([])
  })
})
