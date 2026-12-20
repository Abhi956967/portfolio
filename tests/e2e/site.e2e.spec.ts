import { expect, test } from '@playwright/test'

test.describe('Public site', () => {
  test('home page loads with the right title', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Abhishek Maurya/)
    await expect(page.locator('h1')).toHaveText('I build AI agents that work in the real world.')
  })

  test('home sections are in the mock-up order', async ({ page }) => {
    await page.goto('/')
    const ids = await page.locator('main section[id]').evaluateAll((sections) => sections.map((s) => s.id))
    expect(ids).toEqual(['hero', 'glance', 'work', 'flow', 'process'])
  })

  test('each project card opens its case study', async ({ page }) => {
    await page.goto('/')
    const cards = page.locator('#work a[href^="/projects/"]')
    await expect(cards).toHaveCount(3)
    await expect(cards.first()).toHaveAttribute('href', '/projects/outbound-voice-agent')
  })

  test('no page links to Studio', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('a[href^="/studio"]')).toHaveCount(0)
  })

  test('page has exactly one main landmark', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main')).toHaveCount(1)
  })

  test('theme switch is saved and applied before the page paints', async ({ page }) => {
    await page.goto('/')
    const html = page.locator('html')
    await expect(html).toHaveAttribute('data-theme', 'ivory')

    await page.getByRole('button', { name: 'Switch between light and dark' }).click()
    await expect(html).toHaveAttribute('data-theme', 'sapphire')

    // The server always sends ivory; the head script must switch it before any script loads.
    await page.route('**/_next/static/**/*.js', (route) => route.abort())
    await page.reload()
    await expect(html).toHaveAttribute('data-theme', 'sapphire')
  })

  test('skip link is the first thing a keyboard reaches', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  })

  test('phone menu opens, and Escape closes it', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Open the menu' })
    const menu = page.getByRole('navigation', { name: 'Menu' })

    await button.click()
    await expect(menu).toBeVisible()
    await expect(menu.getByRole('link')).toHaveText([
      'Work',
      'All projects',
      'Writing',
      'About',
      'Contact',
      'Resume',
    ])

    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
  })

  test('design kit is not on the live site', async ({ page }) => {
    const response = await page.goto('/dev/kit')
    expect(response?.status()).toBe(404)
  })
})
