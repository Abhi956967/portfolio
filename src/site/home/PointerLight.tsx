'use client'

import type { ComponentProps, PointerEvent } from 'react'

/** A section whose background light (bg-hero-glow) follows the pointer. */
export function PointerLight(props: ComponentProps<'section'>) {
  const follow = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
  }
  return <section onPointerMove={follow} {...props} />
}
