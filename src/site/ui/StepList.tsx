import { cn } from '@/lib/cn'

import { TechTags } from './Tag'

type Step = { title: string; text: string; tags?: string | null }

const STEP = cn(
  'relative flex flex-col gap-2 pt-5 pr-5 pb-6',
  // Every step after the first gets a divider on its left.
  'not-first:border-l not-first:border-line not-first:pl-5',
  // Two columns below 901 px: a line above each step.
  'max-[900px]:border-t max-[900px]:border-line',
  // One row from 901 px: a small gold arrow sits on each divider.
  'min-[901px]:not-first:before:absolute min-[901px]:not-first:before:top-8 min-[901px]:not-first:before:-left-[5px] min-[901px]:not-first:before:size-2 min-[901px]:not-first:before:rotate-45 min-[901px]:not-first:before:border-t min-[901px]:not-first:before:border-r min-[901px]:not-first:before:border-accent min-[901px]:not-first:before:bg-bg',
)

/**
 * Numbered steps joined by small gold arrows (How I work, a case study's How it works).
 * The caller sets the columns and the title style.
 */
export function StepList({
  steps,
  className,
  titleClassName,
}: {
  steps: Step[]
  className: string
  titleClassName: string
}) {
  return (
    <ol className={cn('grid grid-cols-2 border-y border-line', className)}>
      {steps.map((step, i) => (
        <li key={step.title} className={STEP}>
          <span className="grid size-9 place-items-center rounded-full border border-accent font-mono text-[13px] text-accent-2">
            {i + 1}
          </span>
          <h3 className={titleClassName}>{step.title}</h3>
          <p className="text-[15px] text-muted">{step.text}</p>
          {step.tags && (
            <span className="mt-auto">
              <TechTags>{step.tags}</TechTags>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
