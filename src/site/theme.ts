/**
 * Light and dark theme (docs/design.md, "Colours"). The choice is saved in localStorage and put on
 * <html data-theme> by a tiny script in <head> before the first paint, so the page never flashes.
 */
export const THEMES = { light: 'ivory', dark: 'sapphire' } as const
export type Theme = (typeof THEMES)[keyof typeof THEMES]

const STORAGE_KEY = 'theme'

/** Inline <head> script. It must stay tiny and never throw (private mode can block storage). */
export const themeScript = `try{var t=localStorage.getItem('${STORAGE_KEY}');if(t==='${THEMES.light}'||t==='${THEMES.dark}')document.documentElement.dataset.theme=t}catch(e){}`

/**
 * Puts the saved theme back on <html>, as the head script does. Needed because Next draws 404 pages
 * again in the browser, which resets <html> to the light theme.
 */
export function applySavedTheme(): void {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === THEMES.light || saved === THEMES.dark) document.documentElement.dataset.theme = saved
  } catch {
    // Storage blocked: keep the default theme.
  }
}

/** Switches between light and dark and remembers the choice. */
export function toggleTheme(): void {
  const root = document.documentElement
  const next: Theme = root.dataset.theme === THEMES.dark ? THEMES.light : THEMES.dark
  root.dataset.theme = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Storage blocked: the theme still switches for this visit.
  }
}
