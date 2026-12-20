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
