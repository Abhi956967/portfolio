import type { ComponentProps } from 'react'

import { cn } from '@/lib/cn'

type CardStyle = {
  /** tile: rounded card (projects, notes, at a glance). panel: square with a gold top line (about, contact). */
  kind?: 'tile' | 'panel'
  /** Lift and turn the border gold on hover; use it when the whole card is a link. */
  lift?: boolean
}

const kinds = {
  tile: 'overflow-hidden rounded-card bg-surface',
  panel: 'gold-edge flex flex-col gap-3 bg-panel p-[18px] sm:p-[22px]',
}

/** Card classes, for when the card itself must be a link or another element. */
export function cardClass({ kind = 'tile', lift = false }: CardStyle = {}, className?: string): string {
  return cn(
    'relative border border-line shadow-card',
    kinds[kind],
    lift && 'transition duration-600 ease-calm hover:-translate-y-1.5 hover:border-accent',
    className,
  )
}

/** A card that is itself a link: lifts 8 px and turns its border gold on hover. */
export const linkCardClass = cardClass(
  {},
  'group flex flex-col transition duration-600 ease-calm hover:-translate-y-2 hover:border-accent',
)

export function Card({ kind, lift, className, ...props }: CardStyle & ComponentProps<'div'>) {
  return <div className={cardClass({ kind, lift }, className)} {...props} />
}
