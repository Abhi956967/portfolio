'use client'

import { useEffect } from 'react'

import { applySavedTheme, toggleTheme } from '@/site/theme'

import { MoonIcon, SunIcon } from './icons'

/** Moon in the light theme, sun in the dark theme. CSS picks the icon, so it is right on first paint. */
export function ThemeToggle() {
  useEffect(applySavedTheme, [])
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark"
      className="grid size-[34px] shrink-0 cursor-pointer place-items-center rounded-full border border-line text-text transition duration-500 ease-calm hover:rotate-20 hover:border-accent"
    >
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </button>
  )
}
