import type { Page } from '@playwright/test'

/** Collects the Content Security Policy errors the browser reports on this page from now on. */
export function watchCsp(page: Page): string[] {
  const blocked: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error' && message.text().includes('Content Security Policy'))
      blocked.push(message.text())
  })
  return blocked
}
