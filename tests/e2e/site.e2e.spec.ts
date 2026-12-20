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
    expect(ids).toEqual([
      'hero',
      'glance',
      'demo',
      'work',
      'flow',
      'process',
      'evals',
      'stack',
      'notes',
      'about',
      'talk',
    ])
  })

  test('the email form opens, and says plainly that nothing was sent', async ({ page }) => {
    await page.goto('/')
    const email = page.getByRole('button', { name: /Email/ })
    await email.click()
    await expect(email).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByLabel('Your name')).toBeFocused()
    await page.getByLabel('Your name').fill('Test Visitor')
    await page.getByLabel('Your email').fill('visitor@example.test')
    await page.getByLabel('Message').fill('Hello')
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByRole('status')).toContainText('nothing was sent')
  })

  test('the demo player waits for a recording', async ({ page }) => {
    await page.goto('/')
    const demo = page.locator('#demo')
    await expect(demo.getByText('Demo video coming soon.')).toBeVisible()
    await expect(demo.getByRole('button', { name: 'Play the demo' })).toBeDisabled()
    await expect(demo.getByRole('button', { name: /The problem/ })).toBeDisabled()
  })

  test('each project card opens its case study', async ({ page }) => {
    await page.goto('/')
    const cards = page.locator('#work a[href^="/projects/"]')
    await expect(cards).toHaveCount(3)
    await expect(cards.first()).toHaveAttribute('href', '/projects/outbound-voice-agent')
  })

  test('the project list filters by kind and pages by six', async ({ page }) => {
    await page.goto('/projects')
    const cards = page.locator('#list li')
    await expect(cards).toHaveCount(6)
    // No recording exists yet, so no card may promise a video.
    await expect(page.locator('#list').getByText('Watch video')).toHaveCount(0)
    await page.getByRole('button', { name: 'Page 2' }).click()
    await expect(cards).toHaveCount(4)
    await expect(page.getByText('Showing 7–10 of 10')).toBeVisible()
    await page
      .getByRole('group', { name: 'Filter by kind' })
      .getByRole('button', { name: /^Voice/ })
      .click()
    await expect(cards).toHaveCount(3)
    await expect(page.getByRole('navigation', { name: 'Pages' })).toHaveCount(0)
  })

  test('a case study has its sections, and the next project card', async ({ page }) => {
    await page.goto('/projects/outbound-voice-agent')
    await expect(page.locator('h1')).toHaveText('Outbound voice agent')
    const ids = await page.locator('main section[id]').evaluateAll((els) => els.map((el) => el.id))
    expect(ids).toEqual(['demo', 'problem', 'how', 'broke', 'result'])
    await expect(page.getByRole('link', { name: /Next project/ })).toHaveAttribute(
      'href',
      '/projects/document-qa-assistant',
    )
  })

  test('a case study without a video has no demo section', async ({ page }) => {
    await page.goto('/projects/whatsapp-lead-wizard')
    await expect(page.locator('#demo')).toHaveCount(0)
    await expect(page.locator('#problem')).toContainText('01')
  })

  test('an unknown project is a 404', async ({ page }) => {
    const response = await page.goto('/projects/no-such-project')
    expect(response?.status()).toBe(404)
  })

  test('the writing list searches, filters and pages by eight', async ({ page }) => {
    await page.goto('/writing')
    const rows = page.locator('#list a[href^="/writing/"]')
    await expect(rows).toHaveCount(8)
    await page.getByRole('button', { name: 'Page 2' }).click()
    await expect(rows).toHaveCount(4)
    await page.getByRole('searchbox', { name: 'Search writing' }).fill('rag')
    await expect(rows).toHaveCount(3)
    await page.getByRole('group', { name: 'Filter by type' }).getByRole('button', { name: 'Videos' }).click()
    await expect(rows).toHaveCount(1)
    await page.getByRole('searchbox', { name: 'Search writing' }).fill('zzz')
    await expect(page.getByText('Nothing matches. Try another word or topic.')).toBeVisible()
  })

  test('an article has contents, its sections and a way to the next piece', async ({ page }) => {
    await page.goto('/writing/testing-llm-agent-before-launch')
    await expect(page.locator('h1')).toHaveText('How I test an LLM agent before launch')
    const contents = page.getByRole('complementary', { name: 'On this page' }).getByRole('link')
    await expect(contents).toHaveCount(4)
    await expect(contents.first()).toHaveAttribute('href', '#echo')
    const more = page.getByRole('navigation', { name: 'More writing' })
    await expect(more.getByRole('link', { name: /Previous/ })).toHaveAttribute(
      'href',
      '/writing/demo-full-outbound-call',
    )
    await expect(more.getByRole('link', { name: /Next/ })).toHaveAttribute(
      'href',
      '/writing/voice-agent-real-phone-line',
    )
  })

  test('an unknown article is a 404', async ({ page }) => {
    const response = await page.goto('/writing/no-such-article')
    expect(response?.status()).toBe(404)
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
