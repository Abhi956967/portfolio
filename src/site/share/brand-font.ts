/**
 * Marcellus as TTF for the share images and icons (the image tool cannot read the site's woff2 files).
 * Fetched once at build time with only the letters needed, as next/font does for the site; if the
 * fetch fails, the images fall back to the tool's own font instead of breaking the build.
 */
export async function loadBrandFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Marcellus&text=${encodeURIComponent(text)}`,
    ).then((res) => res.text())
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
    if (!url) return null
    const font = await fetch(url)
    return font.ok ? font.arrayBuffer() : null
  } catch {
    return null
  }
}

/**
 * The font list for ImageResponse: Marcellus when it loaded. Otherwise undefined, not [], because
 * an empty list replaces the tool's own font and the image fails with "No fonts are loaded".
 */
export function brandFonts(data: ArrayBuffer | null) {
  return data ? [{ name: 'Marcellus', data, style: 'normal' as const, weight: 400 as const }] : undefined
}
