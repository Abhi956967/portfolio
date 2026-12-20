import { cn } from '@/lib/cn'

/** Bar height in % for bar i: a fixed uneven pattern between 22% and 98%. */
const barHeight = (i: number) => 22 + (((i * 37 + 11) * 53) % 77)

/**
 * Animated voice bars. Each bar starts at a different point of the same loop, so the wave moves.
 * `paused` keeps it still until a parent `.group` is hovered (project cards).
 */
export function VoiceWave({
  bars,
  paused = false,
  className,
}: {
  bars: number
  paused?: boolean
  className?: string
}) {
  return (
    <div aria-hidden="true" className={cn('flex items-center gap-[3px]', className)}>
      {Array.from({ length: bars }, (_, i) => (
        <i
          key={i}
          className={cn(
            'min-w-[2px] flex-1 animate-wave rounded-[2px] bg-linear-to-b from-accent to-accent/40',
            paused && '[animation-play-state:paused] group-hover:[animation-play-state:running]',
          )}
          style={{ height: `${barHeight(i)}%`, animationDelay: `${i * -0.09}s` }}
        />
      ))}
    </div>
  )
}
