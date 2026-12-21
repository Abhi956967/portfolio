import { test, expect, Page } from '@playwright/test'
import { login } from '../helpers/login'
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
})
