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
    // Contents come from the article's H2 headings in Studio; each id is made from the heading text.
    await expect(contents.first()).toHaveAttribute('href', '#1-the-agent-heard-itself')
    await expect(page.locator('h2[id="1-the-agent-heard-itself"]')).toBeVisible()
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

  test('an unknown address shows the site 404 page, with header and a way on', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    const response = await page.goto('/no/such/page')
    expect(response?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('This page is not here')
    await expect(page).toHaveTitle('Page not found · Abhishek Maurya')
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeAttached()
    await page.getByRole('button', { name: /Search the site/ }).click()
    await expect(page.getByRole('dialog', { name: 'Quick menu' })).toBeVisible()
    expect(errors).toEqual([])
  })

  test('a 404 page keeps the saved dark theme', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.setItem('theme', 'sapphire'))
    await page.goto('/no-such-page')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sapphire')
  })

  test('Ctrl K opens the quick menu, which searches and goes', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')
    const search = page.getByRole('combobox', { name: 'Search the site' })
    await expect(search).toBeFocused()
    await search.fill('writ')
    await expect(page.getByRole('option').first()).toContainText('Writing')
    await search.press('Enter')
    await expect(page).toHaveURL(/\/writing$/)
    await expect(page.getByRole('dialog', { name: 'Quick menu' })).toBeHidden()
  })

  test('the quick menu opens the resume preview, and it stays open', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')
    await page.getByRole('combobox', { name: 'Search the site' }).fill('open resume')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog', { name: 'Resume preview' })).toBeVisible()
  })

  test('the header Resume button opens the preview; Escape closes it', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: 'Resume' }).click()
    const preview = page.getByRole('dialog', { name: 'Resume preview' })
    await expect(preview).toBeVisible()
    await expect(preview.getByRole('button', { name: 'PDF coming soon' })).toBeDisabled()
    await expect(page).toHaveURL(/\/$/)
    await page.keyboard.press('Escape')
    await expect(preview).toBeHidden()
  })

  test('the resume and privacy pages load', async ({ page }) => {
    await page.goto('/resume')
    await expect(page.locator('h1')).toHaveText('Resume')
    await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible()
    await page.goto('/privacy')
    await expect(page.locator('h1')).toHaveText('Privacy')
    await expect(page.getByRole('heading', { name: 'Messages you send' })).toBeVisible()
  })

  test('the WhatsApp panel takes keyboard focus on open and gives it back on close', async ({ page }) => {
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Chat on WhatsApp' })
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(
      page.getByRole('dialog', { name: 'Chat on WhatsApp' }).getByRole('button', { name: 'Close' }),
    ).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(button).toBeFocused()
  })

  test('the WhatsApp button opens its panel with the message; Escape closes it', async ({ page }) => {
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Chat on WhatsApp' })
    await button.click()
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    const panel = page.getByRole('dialog', { name: 'Chat on WhatsApp' })
    await expect(panel).toContainText('I saw your portfolio')
    await page.keyboard.press('Escape')
    await expect(panel).toBeHidden()
  })

  test('motion pauses in sections that are off screen', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#hero')).not.toHaveAttribute('data-offscreen')
    await expect(page.locator('#flow')).toHaveAttribute('data-offscreen')
    await page.locator('#flow').scrollIntoViewIfNeeded()
    await expect(page.locator('#flow')).not.toHaveAttribute('data-offscreen')
  })
})
