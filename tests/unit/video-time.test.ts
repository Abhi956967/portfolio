import { describe, expect, it } from 'vitest'

import { clock, currentChapter } from '@/site/video/time'

const chapters = [
  { at: 0, title: 'The problem' },
  { at: 35, title: 'A live call' },
  { at: 65, title: 'Lead in the CRM' },
]

describe('video time', () => {
  it('writes seconds as m:ss', () => {
    expect(clock(0)).toBe('0:00')
    expect(clock(95.7)).toBe('1:35')
    expect(clock(600)).toBe('10:00')
  })

  it('finds the chapter playing at a time', () => {
    expect(currentChapter(chapters, 0)?.title).toBe('The problem')
    expect(currentChapter(chapters, 34.9)?.title).toBe('The problem')
    expect(currentChapter(chapters, 35)?.title).toBe('A live call')
    expect(currentChapter(chapters, 500)?.title).toBe('Lead in the CRM')
  })
})
