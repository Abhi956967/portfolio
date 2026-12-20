import Link from 'next/link'
import type { ReactNode } from 'react'

import { NudgeArrow } from './icons'

/** The "See all …" link at the end of a section header. */
export function SeeAll({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group caps inline-flex items-center gap-2.5 border-b border-accent py-1 text-[11px] text-accent-2 sm:ml-6"
    >
      {children}
      <NudgeArrow />
    </Link>
  )
}
