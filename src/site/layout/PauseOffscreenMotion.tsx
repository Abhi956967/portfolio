'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Endless animations (voice bars, rings, shine) start only once the page has loaded and the browser
 * is idle (`data-motion` on <html>), and pause while their section is off screen, so the browser
 * does no work for motion nobody sees. One observer marks each top-level block of the page with
 * `data-offscreen`; globals.css pauses animations inside it, and `useMotionTicker` skips its ticks
 * in both cases.
 */
export function PauseOffscreenMotion() {
  const pathname = usePathname()

  useEffect(() => {
    const start = () => document.documentElement.setAttribute('data-motion', '')
    const whenIdle = () => {
      if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2000 })
      else setTimeout(start, 200) // Safari has no requestIdleCallback
    }
    if (document.readyState === 'complete') whenIdle()
    else window.addEventListener('load', whenIdle, { once: true })
    return () => window.removeEventListener('load', whenIdle)
  }, [])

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
