import { describe, expect, it } from 'vitest'

import { sitePath } from '@/site/preview/preview-mode'

describe('sitePath', () => {
  it('keeps a path on this site, with its query and anchor', () => {
    expect(sitePath('/projects/voice-agent')).toBe('/projects/voice-agent')
    expect(sitePath('/#about')).toBe('/#about')
    expect(sitePath('/writing?topic=RAG')).toBe('/writing?topic=RAG')
  })

  it('turns anything that leaves the site into the home page', () => {
    for (const path of [
      null,
      '',
      'https://evil.com',
      '//evil.com',
      '/\\evil.com',
      '/\\/evil.com',
      '\\\\evil.com',
    ]) {
      expect(sitePath(path)).toBe('/')
    }
  })
})
