import { describe, expect, it } from 'vitest'

import { brandFonts } from '@/site/share/brand-font'

describe('brandFonts', () => {
  it('gives Marcellus when the font loaded', () => {
    expect(brandFonts(new ArrayBuffer(8))?.[0]).toMatchObject({ name: 'Marcellus', weight: 400 })
  })

  // An empty list would remove the image tool's own font, and the image would fail to render.
  it('leaves the font list unset when the fetch failed', () => {
    expect(brandFonts(null)).toBeUndefined()
  })
})
