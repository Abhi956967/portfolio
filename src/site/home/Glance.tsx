import Image from 'next/image'
import type { CSSProperties, ReactNode } from 'react'

import { cn } from '@/lib/cn'
import type { HomeData } from '@/site/data/get-home'
import { Card } from '@/site/ui/Card'
import { IstClock } from '@/site/ui/IstClock'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { TechTags } from '@/site/ui/Tag'

/** 01 At a glance: photo, proof numbers, where I am, what I'm building, activity. */
export function Glance({ glance }: { glance: HomeData['glance'] }) {
  return (
    <Section
      id="glance"
      num="01"
      title={
        <>
          At a <Highlight>glance</Highlight>
        </>
      }
    >
      <div className="grid auto-rows-[minmax(140px,auto)] grid-flow-row-dense grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <Tile className="row-span-2">
          {glance.photo ? (
            <div className="relative flex-1">
              <Image
                src={glance.photo}
                alt={glance.name}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="grid flex-1 place-items-center bg-stripes text-[13px] text-muted">Your photo</div>
          )}
          <Caption title={glance.name} className="border-t border-line px-5 py-3.5">
            {glance.tagline}
          </Caption>
        </Tile>

        <Tile tight>
          <span className="text-gold font-serif text-[36px] leading-none">{glance.years}</span>
          <span className="text-note leading-[1.35] text-muted">years building AI systems</span>
          <span className="text-gold mt-1.5 font-serif text-[24px] leading-none">{glance.systemsLive}</span>
          <span className="text-note leading-[1.35] text-muted">systems live in production</span>
        </Tile>

        <Tile className="col-span-2 sm:col-span-3 lg:col-span-2">
          <div aria-hidden="true" className="map-dots absolute inset-0" />
          <span aria-hidden="true" className="absolute top-[42%] left-[66%] size-3.5 rounded-full bg-accent">
            <i className="absolute inset-0 animate-ring rounded-full border border-accent" />
          </span>
          <Caption title="Based in India" className="relative">
            IST · <IstClock />
          </Caption>
        </Tile>

        <Tile>
          <Label live>Now building</Label>
          <strong className="mt-auto font-serif text-[18.72px] leading-[1.1] font-normal">
            {glance.nowBuilding}
          </strong>
          <div aria-hidden="true" className="my-1.5 h-1 overflow-hidden rounded-sm bg-line">
            <i className="block h-full w-[78%] origin-left animate-progress rounded-sm bg-accent" />
          </div>
          <span className="text-note text-muted">at {glance.company}</span>
        </Tile>

        <Tile className="col-span-2 sm:col-span-3 lg:col-span-2">
          <Label>GitHub activity · sample data</Label>
          <div
            aria-hidden="true"
            className="my-1 grid flex-1 auto-cols-fr grid-flow-col grid-rows-7 gap-[3px]"
          >
            {ACTIVITY.map((level, i) => (
              <i key={i} className="heat-cell" style={{ '--level': level } as CSSProperties} />
            ))}
          </div>
          <span className="text-note text-muted">{glance.contributions} contributions in the last year</span>
        </Tile>
      </div>
    </Section>
  )
}

/** A fixed, natural-looking pattern of 0–4 levels (same on every build, so no layout shift). */
function sampleActivity(count: number): number[] {
  let seed = 7
  return Array.from({ length: count }, () => {
    seed = (seed * 9301 + 49297) % 233280
    return Math.floor((seed / 233280) * 5)
  })
}

/** 30 weeks × 7 days of activity levels; a sample pattern until GitHub data is wired. */
const ACTIVITY = sampleActivity(30 * 7)

/** A bento tile. `tight` drops the gap between lines (the numbers tile). */
function Tile({
  tight = false,
  className,
  children,
}: {
  tight?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <Card lift className={cn('flex flex-col p-[18px]', tight ? 'gap-0' : 'gap-1', className)}>
      {children}
    </Card>
  )
}

function Caption({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn('mt-auto flex flex-col gap-1', className)}>
      <strong>{title}</strong>
      <TechTags>{children}</TechTags>
    </div>
  )
}

function Label({ live = false, children }: { live?: boolean; children: ReactNode }) {
  return (
    <span className="caps inline-flex items-center gap-2.5 text-muted">
      {live && <i className="size-1.5 animate-blink rounded-full bg-rec" />}
      {children}
    </span>
  )
}
