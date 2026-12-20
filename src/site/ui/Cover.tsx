import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import type { Cover as CoverKind } from '@/site/data/sample-data'

/** Six shapes; --k (0–5) sets each one's size or strength. */
const shapes = Array.from({ length: 6 }, (_, k) => k)

const kinds: Record<CoverKind, string> = {
  // Circles growing out from the centre, like sound.
  rings:
    '*:absolute *:aspect-square *:w-[calc(40px+var(--k)*44px)] *:rounded-full *:border *:border-accent *:opacity-[calc(1-var(--k)*0.15)] *:transition-transform *:duration-800 *:ease-calm group-hover:*:scale-112',
  // A row of test results with one failure.
  grid: 'gap-2.5 *:size-[22px] *:rounded-[5px] *:bg-accent *:opacity-[calc(0.25+var(--k)*0.15)] *:nth-4:border *:nth-4:border-fail *:nth-4:bg-transparent *:nth-4:opacity-100',
  // Bars getting shorter: reply time going down.
  bars: 'items-end gap-2.5 pb-7 *:h-[calc(120px-var(--k)*19px)] *:w-[26px] *:rounded-t-[5px] *:bg-accent *:opacity-[calc(0.35+var(--k)*0.13)]',
  // Search results: a 3 × 2 grid with one picked.
  tiles:
    'grid grid-cols-[repeat(3,46px)] content-center *:h-[30px] *:rounded-md *:border *:border-accent *:nth-5:bg-accent',
  // Chat turns: overlapping circles.
  dots: '*:not-first:-ml-3 *:size-[36px] *:rounded-full *:border *:border-accent *:bg-surface *:odd:bg-[color-mix(in_srgb,var(--accent)_35%,var(--surface))]',
}

/** A small drawn cover for project and note cards. Each kind sets its own spacing; the caller sets the height. */
export function Cover({ kind, className }: { kind: CoverKind; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-preview',
        kinds[kind],
        className,
      )}
    >
      {shapes.map((k) => (
        <i key={k} style={{ '--k': k } as CSSProperties} />
      ))}
    </div>
  )
}
