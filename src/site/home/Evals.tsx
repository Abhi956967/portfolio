import type { CSSProperties, ReactNode } from 'react'

import { cn } from '@/lib/cn'
import type { HomeData } from '@/site/data/get-home'
import { Card } from '@/site/ui/Card'
import { Highlight, Section } from '@/site/ui/SectionHead'

/** 06 Tested, not guessed: the AI assistant's test results as a ring, four bars and a grid of questions. */
export function Evals({ evals }: { evals: HomeData['evals'] }) {
  return (
    <Section
      id="evals"
      num="06"
      title={
        <>
          Tested, not <Highlight>guessed</Highlight>
        </>
      }
      note="The AI assistant on this site is tested before every change. (Sample data.)"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr_1.2fr]">
        <Tile className="items-center justify-center gap-1 text-center">
          <div
            className="grid size-[132px] place-items-center rounded-full"
            style={{
              background: `radial-gradient(closest-side, var(--surface) 84%, transparent 86%), conic-gradient(var(--accent) ${evals.passRate}%, var(--line) 0)`,
            }}
          >
            <span className="text-gold font-serif text-[34px] leading-none">{evals.score}</span>
          </div>
          <span className="text-note text-muted">correct on {evals.questions} test questions</span>
        </Tile>

        <Tile className="justify-center gap-3.5">
          {evals.bars.map((bar) => (
            <div key={bar.label} className="flex flex-col gap-2 text-[14px]">
              <span>{bar.label}</span>
              <b className="h-1.5 overflow-hidden rounded-md bg-line">
                {/* Bars grow from zero when the section scrolls into view. */}
                <i
                  className="block h-full w-(--w) rounded-md bg-accent transition-[width] delay-200 duration-1600 ease-calm in-data-[reveal=hidden]:w-0"
                  style={{ '--w': `${bar.value}%` } as CSSProperties}
                />
              </b>
            </div>
          ))}
        </Tile>

        <Tile className="gap-1 sm:col-span-full lg:col-span-1">
          <span className="caps text-muted">{evals.questions} test questions</span>
          <div
            aria-hidden="true"
            className="grid flex-1 grid-cols-[repeat(10,minmax(0,26px))] content-center gap-1.5"
          >
            {Array.from({ length: evals.questions }, (_, i) => (
              <Square key={i} failed={evals.failed.has(i)} />
            ))}
          </div>
          <span className="flex items-center gap-2 text-note">
            <Square className="w-3" />
            Pass
            <Square failed className="ml-3 w-3" />
            Fail
          </span>
        </Tile>
      </div>
    </Section>
  )
}

/** A results tile; each caller sets its own gap. */
function Tile({ className, children }: { className?: string; children: ReactNode }) {
  return <Card className={cn('flex min-h-[184px] flex-col p-[18px]', className)}>{children}</Card>
}

/** One test question: gold when it passed, outlined in orange when it failed. */
function Square({ failed = false, className }: { failed?: boolean; className?: string }) {
  return (
    <i
      className={cn('aspect-square rounded-[4px]', failed ? 'border border-fail' : 'bg-accent', className)}
    />
  )
}
