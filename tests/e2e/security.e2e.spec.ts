import { test, expect } from '@playwright/test'

import { watchCsp } from '../helpers/csp'
import { freshIp } from '../helpers/test-ip'

// Phase 5 PR 1: security headers, the CSP, and the limit on /api (docs/tech.md, "Rate limits and
// security"). Studio's own CSP and the owner's pass are checked in studio.e2e.spec.ts.
test.describe('Security', () => {
  test('every page sends the security headers, with no eval in the production CSP', async ({ request }) => {
    const headers = (await request.get('/')).headers()
    expect(headers['strict-transport-security']).toContain('max-age=')
    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['permissions-policy']).toContain('camera=()')
    expect(headers['x-powered-by']).toBeUndefined()
    const csp = headers['content-security-policy'] ?? ''
    expect(csp).toContain("frame-ancestors 'self'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).not.toContain('unsafe-eval')
    expect((await request.get('/studio/login')).headers()['content-security-policy']).not.toBe(csp)
  })

  test('public pages and the email form load with nothing blocked by the CSP', async ({ page }) => {
    const blocked = watchCsp(page)
    for (const path of ['/projects', '/writing', '/resume', '/privacy']) await page.goto(path)
    await page.goto('/projects')
    await page.locator('a[href^="/projects/"]').first().click()
    await expect(page.locator('h1')).toBeVisible()
    await page.goto('/#talk')
    await page.getByRole('button', { name: /Write a message/ }).click()
    // The Turnstile token arriving shows its script and frame were allowed.
    await expect(page.getByRole('button', { name: 'Send message' })).toBeEnabled({ timeout: 15_000 })
    expect(blocked).toEqual([])
  })

  test('/api answers 429 after 120 requests a minute from one address; images are not counted', async ({
    request,
  }) => {
    const headers = { 'x-forwarded-for': freshIp() }
    const get = (path: string) => request.get(path, { headers })
    const statuses = []
    for (let i = 0; i < 120; i++) statuses.push((await get('/api/projects?limit=1&depth=0')).status())
    expect(statuses.every((status) => status === 200)).toBe(true)

    // The window slides: when the requests straddle a minute, a few more fit before the 429.
    let blocked = await get('/api/projects?limit=1&depth=0')
    for (let extra = 0; blocked.status() === 200 && extra < 120; extra++) {
      blocked = await get('/api/projects?limit=1&depth=0')
    }
    expect(blocked.status()).toBe(429)
    expect(Number(blocked.headers()['retry-after'])).toBeGreaterThan(0)
    // Image files skip the limit: a missing one still gets Payload's own answer, not 429.
    expect((await get('/api/media/file/not-here.png')).status()).not.toBe(429)
  })
})
