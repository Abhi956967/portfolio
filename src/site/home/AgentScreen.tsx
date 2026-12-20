'use client'

import { useEffect, useState } from 'react'

import { cn } from '@/lib/cn'
import type { CallLine } from '@/site/data/sample-data'
import { Badge } from '@/site/ui/Tag'
import { VoiceWave } from '@/site/ui/VoiceWave'

const VISIBLE = 3 // lines on screen at once
const EVERY_MS = 2200 // a new line every 2.2 s

type Props = { label: string; call: CallLine[]; badges: string[] }

/** The hero's live call screen: a moving voice wave and a sample call that loops line by line. */
export function AgentScreen({ label, call, badges }: Props) {
  const shown = useLoopingCount(VISIBLE, EVERY_MS)
  // The last three lines said so far; `n` keys each line so only the new one animates in.
  const lines = Array.from({ length: VISIBLE }, (_, i) => shown - VISIBLE + i)

  return (
    <div className="w-full max-w-[440px] overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <i key={dot} className="size-[9px] rounded-full bg-line" />
          ))}
        </span>
        <span className="font-mono text-tag text-accent">{label}</span>
        <span className="ml-auto inline-flex items-center gap-2 font-mono text-[12px]">
          <i className="size-1.5 animate-blink rounded-full bg-rec" />
          Live
        </span>
      </div>
      <VoiceWave bars={44} className="h-16 px-4 py-3" />
      <div className="flex min-h-[150px] flex-col gap-2 px-4 pt-1 pb-3 text-[13px] leading-[1.45]">
        {lines.map((n) => {
          const line = call[n % call.length]
          const lead = line.who === 'Lead'
          return (
            <p
              key={n}
              className={cn(
                'max-w-[86%] animate-rise-in px-[13px] py-[9px]',
                lead
                  ? 'self-end rounded-[12px_12px_3px_12px] bg-accent-2 text-on-accent'
                  : 'rounded-[12px_12px_12px_3px] bg-text/7',
              )}
            >
              <b className="block font-mono text-[10px] font-medium tracking-[0.08em] uppercase opacity-70">
                {line.who}
              </b>
              {line.text}
            </p>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        {badges.map((badge) => (
          <Badge key={badge} className="text-text">
            {badge}
          </Badge>
        ))}
      </div>
    </div>
  )
}

/**
 * A counter that starts at `start` and goes up by one every `ms` while the tab is visible.
 * It stays still for visitors who ask for reduced motion.
 */
function useLoopingCount(start: number, ms: number): number {
  const [count, setCount] = useState(start)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') setCount((c) => c + 1)
    }, ms)
    return () => clearInterval(id)
  }, [ms])
  return count
}
