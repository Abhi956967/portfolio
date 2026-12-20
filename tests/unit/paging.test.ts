import { describe, expect, it } from 'vitest'

import { pageOf } from '@/lib/paging'

const ten = Array.from({ length: 10 }, (_, i) => i + 1)

describe('pageOf', () => {
  it('returns the first page and the range shown', () => {
    expect(pageOf(ten, 1, 6)).toEqual({ items: [1, 2, 3, 4, 5, 6], page: 1, pageCount: 2, first: 1, last: 6 })
  })

  it('returns a short last page', () => {
    expect(pageOf(ten, 2, 6)).toMatchObject({ items: [7, 8, 9, 10], first: 7, last: 10 })
  })

  it('keeps the page inside the list', () => {
    expect(pageOf(ten, 9, 6).page).toBe(2)
    expect(pageOf(ten, 0, 6).page).toBe(1)
  })

  it('handles an empty list', () => {
    expect(pageOf([], 1, 6)).toEqual({ items: [], page: 1, pageCount: 1, first: 0, last: 0 })
  })
})
