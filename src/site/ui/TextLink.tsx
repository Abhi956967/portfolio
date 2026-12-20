import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { NudgeArrow } from './icons'

/** A caps text link with a thin gold underline, e.g. "Read the case study". */
export function TextLink({
  href,
  arrow = true,
  className,
  children,
}: {
  href: string
  arrow?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group caps inline-flex items-center gap-2.5 bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:100%_1px] bg-position-[0_80%] bg-no-repeat py-3.5 transition-colors hover:text-accent-2',
        className,
      )}
    >
      {children}
      {arrow && <NudgeArrow />}
    </Link>
  )
}
