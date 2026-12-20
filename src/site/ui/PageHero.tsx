import type { ReactNode } from 'react'

import { Crumbs } from './Crumbs'

/** The top of a page: crumbs, a big title (with a small count on list pages), a short intro and optional extras. */
export function PageHero({
  crumb,
  title,
  count,
  lede,
  children,
}: {
  crumb: string
  title: ReactNode
  count?: number
  lede: string
  children?: ReactNode
}) {
  return (
    <section className="wrap flex flex-col items-start gap-2.5 pt-8">
      <Crumbs items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
      <h1 className="mt-3 mb-3.5 font-serif text-[clamp(28.08px,3.744vw,53.04px)] leading-none tracking-[-0.012em]">
        {title}
        {count !== undefined && (
          <>
            {' '}
            <sup className="static top-0 align-super font-mono text-[16px] leading-4 tracking-normal text-accent">
              {count}
            </sup>
          </>
        )}
      </h1>
      <p className="max-w-[640px] text-lede text-muted">{lede}</p>
      {children}
    </section>
  )
}
