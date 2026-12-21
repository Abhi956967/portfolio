import { test, expect, Page } from '@playwright/test'
import { watchCsp } from '../helpers/csp'
import { login } from '../helpers/login'
import { mailTo } from '../helpers/mailpit'
import { freshIp } from '../helpers/test-ip'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

test.describe('Studio', () => {
  let page: Page

  test.beforeAll(async ({ browser }, testInfo) => {
    await seedTestUser()

    const context = await browser.newContext({ baseURL: testInfo.project.use.baseURL })
    page = await context.newPage()

    await login({ page, user: testUser })
    // Projects left by an earlier run that stopped half way, and the untitled drafts that autosave
    // makes when the create screen opens.
    await page.request.delete('/api/projects?where[or][0][title][like]=E2E&where[or][1][slug][exists]=false')
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('can navigate to dashboard', async () => {
    await page.goto('/studio')
    await expect(page).toHaveURL(/\/studio$/)
    const dashboardArtifact = page.locator('span[title="Dashboard"]').first()
    await expect(dashboardArtifact).toBeVisible()
  })

  test('can navigate to list view', async () => {
    await page.goto('/studio/collections/users')
    await expect(page).toHaveURL(/\/studio\/collections\/users(\?.*)?$/) // Payload may add ?depth=1&limit=10
    const listViewArtifact = page.locator('h1', { hasText: 'Users' }).first()
    await expect(listViewArtifact).toBeVisible()
  })

  test('can navigate to edit view', async () => {
    await page.goto('/studio/collections/users/create')
    await expect(page).toHaveURL(/\/studio\/collections\/users\/[a-zA-Z0-9-_]+/)
    const editViewArtifact = page.locator('input[name="email"]')
    await expect(editViewArtifact).toBeVisible()
  })

  test('the owner previews a draft beside the form; visitors still get a 404', async ({ browser }) => {
    await page.goto('/studio/collections/projects/create')
    await page.locator('#field-title').fill('E2E draft preview')
    await page.locator('#field-summary').fill('Seen only in preview.')
    await page.locator('#field-kind').click()
    await page.getByRole('option', { name: 'Chat', exact: true }).click()
    await page.locator('#field-year').fill('2026')
    await page.locator('#field-tags').fill('Test')
    // Autosave stores the draft, and the slug is made from the title on save.
    const draftId = async () => {
      const found = await page.request.get('/api/projects?draft=true&where[slug][equals]=e2e-draft-preview')
      return ((await found.json()) as { docs: { id: number }[] }).docs[0]?.id
    }
    await expect.poll(draftId).toBeTruthy()
    const id = await draftId()

    // Live preview: the draft page, with the preview bar, inside Studio.
    await page.goto(`/studio/collections/projects/${id}`)
    await page.getByRole('button', { name: 'Live Preview', exact: true }).click()
    const frame = page.frameLocator('iframe.iframe-loader__iframe')
    // Draft pages render on request, so the first one can take a few seconds.
    await expect(frame.locator('h1')).toContainText('E2E draft preview', { timeout: 20_000 })
    await expect(frame.getByText('Draft preview', { exact: true })).toBeVisible()

    // A visitor with no Studio login sees nothing, and cannot turn preview on.
    const visitor = await browser.newContext({ baseURL: test.info().project.use.baseURL })
    expect((await visitor.request.get('/projects/e2e-draft-preview')).status()).toBe(404)
    expect((await visitor.request.get('/preview?path=/projects/e2e-draft-preview')).status()).toBe(401)
    await visitor.close()

    // Exit returns the owner to the published site, where the draft does not exist.
    await page.goto('/preview?path=/projects/e2e-draft-preview')
    await page.getByRole('link', { name: 'Exit' }).click()
    await expect(page.locator('h1')).toContainText('This page is not here')
    expect((await page.request.delete(`/api/projects/${id}`)).ok()).toBe(true)
  })

  test('a new project goes live only when published, and leaves the site when deleted', async () => {
    const caseStudy = '/projects/e2e-sample-project'
    const listed = async () =>
      (await (await page.request.get('/projects')).text()).includes('E2E sample project')
    await page.goto('/studio/collections/projects/create')
    await page.locator('#field-title').fill('E2E sample project')
    await page.locator('#field-summary').fill('Made by the Studio test.')
    await page.locator('#field-kind').click()
    await page.getByRole('option', { name: 'Voice', exact: true }).click()
    await page.locator('#field-year').fill('2026')
    await page.locator('#field-tags').fill('Test · Studio')
    await expect(page.getByText('How it works')).toBeVisible()
    // Autosave has stored a draft by now; drafts never reach the public site.
    await expect.poll(async () => (await page.request.get(caseStudy)).status()).toBe(404)

    await page.getByRole('button', { name: 'Publish changes' }).click()
    await expect(page.locator('#field-slug')).toHaveValue('e2e-sample-project')
    // Publishing refreshes the site: the case study opens and All projects lists it.
    await expect.poll(async () => (await page.request.get(caseStudy)).status()).toBe(200)
    await expect.poll(listed).toBe(true)

    // Delete through the API, which also keeps the test database as it was.
    const id = page.url().split('/').pop()
    expect((await page.request.delete(`/api/projects/${id}`)).ok()).toBe(true)
    await expect.poll(async () => (await page.request.get(caseStudy)).status()).toBe(404)
    await expect.poll(listed).toBe(false)
  })
  // Phase 3 gate (docs/PROJECT.md): changes made in Studio reach the site, and only while published.
  test('a featured project shows on Home and All projects, and unpublishing hides it', async () => {
    const shows = async (path: string) =>
      (await (await page.request.get(path)).text()).includes('E2E featured gate')
    const created = await page.request.post('/api/projects', {
      data: {
        title: 'E2E featured gate',
        summary: 'Made by the gate test.',
        kind: 'RAG',
        year: 2026,
        cover: 'grid',
        tags: 'Test',
        featured: true,
        visual: 'doc',
        metrics: 'Test metrics',
        _status: 'published',
      },
    })
    expect(created.ok()).toBe(true)
    const { doc } = (await created.json()) as { doc: { id: number } }
    await expect.poll(() => shows('/')).toBe(true)
    await expect.poll(() => shows('/projects')).toBe(true)

    expect((await page.request.patch(`/api/projects/${doc.id}`, { data: { _status: 'draft' } })).ok()).toBe(
      true,
    )
    await expect.poll(() => shows('/')).toBe(false)
    await expect.poll(() => shows('/projects')).toBe(false)
    expect((await page.request.delete(`/api/projects/${doc.id}`)).ok()).toBe(true)
  })

  test('site settings changes show on the site at once', async () => {
    const settings = '/api/globals/site-settings'
    const before = (await (await page.request.get(settings)).json()) as {
      statusText: string
      replyTime: string
    }
    const change = { statusText: 'E2E badge text', replyTime: 'E2E reply time' }
    expect((await page.request.post(settings, { data: change })).ok()).toBe(true)
    const home = async () => (await page.request.get('/')).text()
    await expect.poll(home).toContain(change.statusText)
    expect(await home()).toContain(change.replyTime)

    const restore = { statusText: before.statusText, replyTime: before.replyTime }
    expect((await page.request.post(settings, { data: restore })).ok()).toBe(true)
    await expect.poll(home).not.toContain(change.statusText)
  })
  test('Studio sign-in answers 429 after 5 wrong tries from one address', async ({ playwright }) => {
    // A fresh made-up address per run; wrong tries use an unknown email so no account gets locked.
    const ip = freshIp()
    const api = await playwright.request.newContext({ baseURL: page.url() })
    const signIn = (data: object, from: string) =>
      api.post('/api/users/login', { data, headers: { 'x-forwarded-for': from } })

    // Correct sign-ins are given back, so they never use up the limit.
    for (let i = 0; i < 3; i++) expect((await signIn(testUser, ip)).status()).toBe(200)
    for (let i = 0; i < 5; i++) {
      expect(
        (await signIn({ email: 'nobody@example.test', password: 'not-the-password' }, ip)).status(),
      ).toBe(401)
    }
    const blocked = await signIn(testUser, ip)
    expect(blocked.status()).toBe(429)
    expect(await blocked.text()).toContain('Too many sign-in attempts')
    expect((await signIn(testUser, '192.0.2.10')).status()).toBe(200)
    await api.dispose()
  })

  test('Studio and its live preview load with nothing blocked by the CSP', async () => {
    const blocked = watchCsp(page)
    await page.goto('/studio')
    await page.goto('/studio/collections/projects')
    await page.locator('table a[href*="/studio/collections/projects/"]').first().click()
    await expect(page.locator('h1').first()).toBeVisible()
    // Studio remembers whether live preview was open last time.
    const openPreview = page.getByRole('button', { name: 'Live Preview', exact: true })
    if (await openPreview.isVisible()) await openPreview.click()
    await expect(page.frameLocator('iframe.iframe-loader__iframe').locator('h1')).toBeVisible({
      timeout: 20_000,
    })
    expect(blocked).toEqual([])
  })

  test('the signed-in owner is never held back by the /api limit', async () => {
    const headers = { 'x-forwarded-for': freshIp() }
    const statuses = []
    for (let i = 0; i < 125; i++) {
      statuses.push((await page.request.get('/api/projects?limit=1&depth=0', { headers })).status())
    }
    expect(statuses.every((status) => status === 200)).toBe(true)
  })

  // Phase 4 gate: a message sent from the site shows in Studio and in Mailpit. (The 429 after five
  // messages is checked in tests/int/contact.int.spec.ts.)
  test('a message sent from the Home form shows in Studio and reaches the owner by email', async ({
    browser,
  }, testInfo) => {
    const name = `E2E Visitor ${Date.now()}`
    const owner = `owner-${Date.now()}@example.test`
    const settings = '/api/globals/site-settings'
    const before = (await (await page.request.get(settings)).json()) as { email: string | null }
    expect((await page.request.post(settings, { data: { email: owner } })).ok()).toBe(true)

    // Put the owner's email back even if a step fails, so later tests and runs see the real value.
    try {
      // A made-up address per run, so the 5-an-hour limit never trips on repeated runs.
      const visitor = await browser.newContext({
        baseURL: testInfo.project.use.baseURL,
        extraHTTPHeaders: { 'x-forwarded-for': freshIp() },
      })
      const home = await visitor.newPage()
      await home.goto('/#talk')
      await home.getByRole('button', { name: /Write a message/ }).click()
      await home.getByLabel('Your name').fill(name)
      await home.getByLabel('Your email').fill(`e2e-${Date.now()}@example.test`)
      await home.getByLabel('Message').fill('Sent by the browser test.')
      const sendButton = home.getByRole('button', { name: 'Send message' })
      await expect(sendButton).toBeEnabled({ timeout: 15_000 }) // Turnstile's token has arrived
      await sendButton.click()
      await expect(home.getByRole('status')).toContainText('Message sent', { timeout: 20_000 })
      await visitor.close()

      await page.goto('/studio/collections/leads')
      await expect(page.getByRole('link', { name })).toBeVisible()
      await page.goto('/studio/collections/messages')
      await expect(page.getByText('Sent by the browser test.').first()).toBeVisible()
      const [toOwner] = await mailTo(owner)
      expect(toOwner?.subject).toBe(`New message from ${name}`)
      expect(toOwner?.text).toContain('Sent by the browser test.')
    } finally {
      await page.request.post(settings, { data: { email: before.email } })
      const leads = await page.request.get(
        `/api/leads?where[name][equals]=${encodeURIComponent(name)}&depth=0`,
      )
      const { docs } = (await leads.json()) as { docs: { id: number }[] }
      for (const { id } of docs) {
        await page.request.delete(`/api/messages?where[lead][equals]=${id}`)
        await page.request.delete(`/api/leads/${id}`)
      }
    }
  })
})
