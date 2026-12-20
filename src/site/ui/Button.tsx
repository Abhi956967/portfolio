import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { ArrowRightIcon } from './icons'

export type ButtonVariant = 'primary' | 'ghost' | 'small'

const base =
  'caps inline-flex shrink-0 items-center rounded-full whitespace-nowrap transition duration-400 ease-calm'

const variants: Record<ButtonVariant, string> = {
  // Main action: navy fill (light theme) or gold fill (dark theme), with a round arrow on the right.
  primary:
    'group h-[46px] gap-3 bg-btn pr-1.5 pl-[22px] text-[13px] font-semibold text-on-accent shadow-btn hover:-translate-y-[3px] hover:shadow-btn-hover sm:h-12',
  // Second action: gold outline that fills on hover.
  ghost:
    'h-[46px] border border-accent px-[30px] font-semibold text-accent-2 hover:bg-accent-2 hover:text-on-accent sm:h-12',
  // Header action (Resume): small and filled.
  small: 'h-9 gap-2 bg-btn px-4 text-on-accent shadow-cta hover:brightness-112',
}

type ButtonProps = { variant?: ButtonVariant; children: ReactNode }

/** The round arrow inside a primary button; it turns when the button is hovered. */
function Arrow() {
  return (
    <span className="grid size-9 place-items-center rounded-full bg-on-accent text-accent-2 transition-transform duration-400 ease-calm group-hover:-rotate-45">
      <ArrowRightIcon />
    </span>
  )
}

/** A button that goes to another page or section. */
export function ButtonLink({
  variant = 'primary',
  children,
  className,
  ...props
}: ButtonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {children}
      {variant === 'primary' && <Arrow />}
    </Link>
  )
}

/** A button that does something on the page. */
export function Button({
  variant = 'primary',
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps & ComponentProps<'button'>) {
  return (
    <button type={type} className={cn(base, 'cursor-pointer', variants[variant], className)} {...props}>
      {children}
      {variant === 'primary' && <Arrow />}
    </button>
  )
}
