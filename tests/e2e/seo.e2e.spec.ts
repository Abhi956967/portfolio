import { expect, type Page, test } from '@playwright/test'

/** The content of a <meta> tag, found by its name or property. */
const meta = (page: Page, key: string) =>
  page.locator(`meta[name="${key}"], meta[property="${key}"]`).first().getAttribute('content')

test.describe('SEO and sharing', () => {
  test('a case study has its own title, canonical link and share tags', async ({ page }) => {
    await page.goto('/projects/outbound-voice-agent')
    await expect(page).toHaveTitle('Outbound voice agent · Case study · Abhishek Maurya')
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(canonical).toMatch(/\/projects\/outbound-voice-agent$/)
    expect(await meta(page, 'og:title')).toBe('Outbound voice agent · Case study · Abhishek Maurya')
    expect(await meta(page, 'og:image')).toMatch(/\/projects\/outbound-voice-agent\/og\.png$/)
    expect(await meta(page, 'twitter:card')).toBe('summary_large_image')
  })

  test('pages without their own image share the site image', async ({ page }) => {
    await page.goto('/resume')
    expect(await meta(page, 'og:image')).toMatch(/\/og\.png$/)
    expect(await meta(page, 'twitter:image')).toMatch(/\/og\.png$/)
  })

  test('share images and icons are PNGs of the right size', async ({ request }) => {
    for (const path of [
      '/og.png',
      '/projects/outbound-voice-agent/og.png',
      '/writing/voice-agent-real-phone-line/og.png',
    ]) {
      const response = await request.get(path)
      expect(response.headers()['content-type']).toBe('image/png')
      const png = await response.body()
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
    }
    expect((await request.get('/projects/no-such-project/og.png')).status()).toBe(404)
  })

  test('the page links its icon and Apple touch icon', async ({ page, request }) => {
    await page.goto('/')
    for (const rel of ['icon', 'apple-touch-icon']) {
      const href = await page.locator(`link[rel="${rel}"]`).first().getAttribute('href')
      expect((await request.get(href!)).headers()['content-type']).toBe('image/png')
    }
  })

  test('robots.txt keeps Studio and the API out and points to the sitemap', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toContain('Disallow: /studio')
    expect(robots).toContain('Disallow: /api')
    expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/)
  })

  test('the sitemap lists the pages, case studies and writing', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text()
    for (const path of [
      '/projects',
      '/resume',
      '/projects/outbound-voice-agent',
      '/writing/voice-agent-real-phone-line',
    ])
      expect(sitemap).toContain(`${path}</loc>`)
    expect(sitemap).not.toContain('/studio')
  })
})
