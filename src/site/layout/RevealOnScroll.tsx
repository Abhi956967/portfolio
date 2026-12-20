'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Blocks marked `data-reveal` rise into view as they scroll in. One observer watches every block on
 * the page. Only blocks still below the screen are hidden first, and nothing is hidden when the
 * visitor asks for reduced motion, so content can never get stuck invisible.
 */
export function RevealOnScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          ;(entry.target as HTMLElement).dataset.reveal = 'shown'
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12 },
    )
    const blocks = document.querySelectorAll<HTMLElement>('[data-reveal]')
    for (const block of blocks) {
      if (block.getBoundingClientRect().top <= window.innerHeight) continue
      block.dataset.reveal = 'hidden'
      observer.observe(block)
    }

    return () => {
      observer.disconnect()
      for (const block of blocks) block.dataset.reveal = 'shown'
    }
  }, [pathname])

  return null
}
