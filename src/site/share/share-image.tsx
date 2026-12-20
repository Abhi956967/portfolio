import { ImageResponse } from 'next/og'

import { getSettings } from '@/site/data/get-settings'
import { site } from '@/site/site-config'

import { brandFonts, loadBrandFont } from './brand-font'

/** Share images are 1200 × 630, the size LinkedIn, WhatsApp and X expect. Long titles stop at 3 lines. */
export const shareSize = { width: 1200, height: 630 }

/*
 * The image tool cannot read CSS variables, so these copy the light (Ivory Gold) theme from
 * src/styles/globals.css. Keep them in step if the theme changes.
 */
export const brand = { paper: '#faf7f0', ink: '#101b33', gold: '#8c6a2a', muted: '#5a6276', line: '#e6dfd0' }

/**
 * The share image: the site card (name, role, tagline) or, with a title, the same card for one page
 * with a small label above the title ("Case study", "Article") and its summary below. Marcellus (headings, name, logo) is
 * loaded with only those letters; the rest uses the image tool's sans font, like the site's labels.
 */
export async function shareImage(page?: { label: string; title: string; summary: string }) {
  const { name, role, description } = await getSettings()
  const heading = page?.title ?? name
  const font = await loadBrandFont(`AM${heading}${name}`)
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: brand.paper,
        borderTop: `10px solid ${brand.gold}`,
        color: brand.ink,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <span style={{ fontSize: 26, letterSpacing: 4, color: brand.gold, textTransform: 'uppercase' }}>
          {page?.label ?? role}
        </span>
        <span
          style={{
            fontFamily: 'Marcellus',
            fontSize: page ? 68 : 96,
            lineHeight: 1.08,
            maxWidth: 1000,
            lineClamp: 3,
          }}
        >
          {heading}
        </span>
        <span style={{ fontSize: 34, lineHeight: 1.35, color: brand.muted, maxWidth: 1000, lineClamp: 2 }}>
          {page?.summary ?? description}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          paddingTop: 28,
          borderTop: `2px solid ${brand.line}`,
          fontSize: 28,
        }}
      >
        <Monogram size={64} />
        <span style={{ fontFamily: 'Marcellus' }}>{name}</span>
        <span style={{ marginLeft: 'auto', color: brand.muted }}>{site.domain}</span>
      </div>
    </div>,
    { ...shareSize, fonts: brandFonts(font) },
  )
}

/** The AM logo for images: gold letters in a gold ring. `filled` puts it on navy (icons). */
export function Monogram({ size, filled = false }: { size: number; filled?: boolean }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        border: `${Math.max(1, Math.round(size / 24))}px solid ${brand.gold}`,
        background: filled ? brand.ink : 'transparent',
        color: filled ? brand.gold : brand.ink,
        fontFamily: 'Marcellus',
        fontSize: size * 0.4,
      }}
    >
      AM
    </div>
  )
}

/** Favicon and Apple touch icon: the monogram on navy, filling the square. */
export async function iconImage(size: number) {
  const font = await loadBrandFont('AM')
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: brand.ink }}>
      <Monogram size={size} filled />
    </div>,
    { width: size, height: size, fonts: brandFonts(font) },
  )
}
