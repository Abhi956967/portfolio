'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Endless animations (voice bars, rings, shine) pause while their section is off screen, so the
 * browser does no work for motion nobody sees. One observer marks each top-level block of the
 * page with `data-offscreen`; globals.css pauses animations inside it, and `useMotionTicker`
 * skips its ticks there.
 */
export function PauseOffscreenMotion() {
  const pathname = usePathname()

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries)
        (target as HTMLElement).toggleAttribute('data-offscreen', !isIntersecting)
    })
    const blocks = document.querySelectorAll<HTMLElement>('main > *')
    for (const block of blocks) observer.observe(block)

    return () => {
      observer.disconnect()
      for (const block of blocks) block.removeAttribute('data-offscreen')
    }
  }, [pathname])

  return null
}
