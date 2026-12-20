'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/cn'
import { callFlow } from '@/site/data/sample-data'
import { FlowIcon } from '@/site/ui/icons'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { Badge, TechTags } from '@/site/ui/Tag'

const STEP_MS = 1100 // time each step stays lit

/** 04 How a call flows: six steps that light up in turn; hovering a step lights it. */
export function CallFlow() {
  const { steps, badges } = callFlow
  const [active, setActive] = useState(0)
  const hovering = useRef(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (document.visibilityState === 'visible' && !hovering.current)
        setActive((i) => (i + 1) % steps.length)
    }, STEP_MS)
    return () => clearInterval(id)
  }, [steps.length])

  return (
    <Section
      id="flow"
      num="04"
      title={
        <>
          How a call <Highlight>flows</Highlight>
        </>
      }
      note="One sample call, from the form to the CRM."
    >
      <>
        <ol
          onPointerEnter={() => (hovering.current = true)}
          onPointerLeave={() => (hovering.current = false)}
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
        >
          {steps.map((step, i) => {
            const on = i === active
            return (
              <li
                key={step.title}
                onPointerEnter={() => setActive(i)}
                aria-current={on ? 'step' : undefined}
                className={cn(
                  'relative flex flex-col items-center gap-2 rounded-2xl border bg-surface px-2 py-4 text-center text-[14px] transition duration-500 ease-calm',
                  on ? '-translate-y-1.5 border-accent shadow-glow' : 'border-line',
                  // Connector line and a travelling dot between steps (laptop only).
                  i > 0 &&
                    'lg:before:absolute lg:before:top-[38px] lg:before:-left-6 lg:before:h-px lg:before:w-6 lg:before:bg-accent/50 lg:after:absolute lg:after:top-[35px] lg:after:-left-6 lg:after:size-[7px] lg:after:animate-wire lg:after:rounded-full lg:after:bg-accent',
                )}
              >
                <span
                  className={cn(
                    'grid size-11 place-items-center rounded-full transition-colors duration-400',
                    on ? 'bg-accent text-on-accent' : 'bg-accent/10 text-accent',
                  )}
                >
                  <FlowIcon name={step.icon} />
                </span>
                <strong>{step.title}</strong>
                <TechTags>{step.tag}</TechTags>
              </li>
            )
          })}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge className="bg-surface text-text">
            <i className="size-1.5 animate-blink rounded-full bg-rec" />
            <span aria-live="polite">{steps[active].title}</span>
          </Badge>
          {badges.map((badge) => (
            <Badge key={badge} className="bg-surface text-text">
              {badge}
            </Badge>
          ))}
        </div>
      </>
    </Section>
  )
}
