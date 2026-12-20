import { describe, expect, it } from 'vitest'

import { slugify } from '@/lib/slugify'

describe('slugify', () => {
  it('makes lower-case words joined by dashes', () => {
    expect(slugify('Document Q&A assistant')).toBe('document-q-a-assistant')
  })
  it('drops accents and trims dashes at the ends', () => {
    expect(slugify('  Café — résumé!  ')).toBe('cafe-resume')
  })
})
