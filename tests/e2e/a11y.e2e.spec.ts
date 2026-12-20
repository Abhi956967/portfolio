import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

// Every public page; the 404 page is reached through an unknown address.
const PAGES = [
  '/',
  '/projects',
  '/projects/outbound-voice-agent',
  '/writing',
  '/writing/voice-agent-real-phone-line',
  '/resume',
  '/privacy',
  '/no-such-page',
]
const THEMES = ['ivory', 'sapphire']

/** Serious and critical WCAG 2.2 AA problems axe finds on the page as it is now. */
async function seriousProblems(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  return violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
}

test.describe('Accessibility (axe, WCAG 2.2 AA)', () => {
  // Motion off, so entrance animations are finished when axe checks colours.
  test.use({ reducedMotion: 'reduce' })

  for (const theme of THEMES) {
    for (const path of PAGES) {
      test(`${path} in ${theme}`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
        await page.goto(path)
        expect(await seriousProblems(page)).toEqual([])
      })
    }
  }

  test('quick menu, resume preview and WhatsApp panel', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')
    await expect(page.getByRole('dialog', { name: 'Quick menu' })).toBeVisible()
    expect(await seriousProblems(page)).toEqual([])
    await page.keyboard.press('Escape')
    await page.getByRole('banner').getByRole('link', { name: 'Resume' }).click()
    await expect(page.getByRole('dialog', { name: 'Resume preview' })).toBeVisible()
    expect(await seriousProblems(page)).toEqual([])
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Chat on WhatsApp' }).click()
    expect(await seriousProblems(page)).toEqual([])
  })
})
