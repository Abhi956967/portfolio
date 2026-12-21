'use client'

import { type RefObject, useEffect, useRef } from 'react'

/**
 * Calls `onTick` every `ms` while the element is worth animating: the tab is visible, the page has
 * loaded and its section is on screen (see PauseOffscreenMotion) and `skip` (if given) says no. Nothing ticks for
 * visitors who ask for reduced motion. Returns the ref to put on the animated element.
 */
export function useMotionTicker<T extends HTMLElement>(
  ms: number,
  onTick: () => void,
  skip?: () => boolean,
): RefObject<T | null> {
  const ref = useRef<T>(null)
  const latest = useRef({ onTick, skip })
  useEffect(() => {
    latest.current = { onTick, skip }
  })

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      const offscreen = ref.current?.closest('[data-offscreen]')
      const waiting = !document.documentElement.hasAttribute('data-motion') // see PauseOffscreenMotion
      if (document.visibilityState !== 'visible' || waiting || offscreen || latest.current.skip?.()) return
      latest.current.onTick()
    }, ms)
    return () => clearInterval(id)
  }, [ms])

  return ref
}
