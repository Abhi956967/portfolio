import { expect, test } from '@playwright/test'

test.describe('Public site', () => {
  test('home page loads with the right title', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page).toHaveTitle(/Abhishek Maurya/)
    await expect(page.locator('h1').first()).toHaveText('Abhishek Maurya')
  })

  test('home page does not link to Studio', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page.locator('a[href^="/studio"]')).toHaveCount(0)
  })
})
