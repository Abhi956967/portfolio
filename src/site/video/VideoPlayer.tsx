'use client'

import { type PointerEvent, type ReactNode, useRef, useState } from 'react'

import { cn } from '@/lib/cn'
import type { Chapter } from '@/site/data/sample-data'
import { PauseIcon, PlayIcon } from '@/site/ui/icons'

import { clock, currentChapter } from './time'

type Props = {
  /** Video file; null until a recording exists, which shows a "coming soon" frame. */
  src: string | null
  poster?: string | null
  /** Length in seconds before the file's own length is known. */
  duration: number
  chapters: Chapter[]
  label: string
}

/**
 * Demo player with chapters. It renders three blocks (screen, control bar, chapter list) with
 * `contents`, so the parent grid can place each one in its own area.
 */
export function VideoPlayer({ src, poster, duration: plannedDuration, chapters, label }: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(plannedDuration)
  const [playing, setPlaying] = useState(false)
  const ready = src !== null
  const started = playing || time > 0
  const current = currentChapter(chapters, time)

  const toggle = () => {
    const v = video.current
    if (v) void (v.paused ? v.play() : v.pause())
  }
  const seek = (seconds: number) => {
    const v = video.current
    if (!v) return
    v.currentTime = seconds
    void v.play()
  }
  const seekFromTrack = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    seek(((e.clientX - box.left) / box.width) * duration)
  }

  return (
    <div className="contents">
      <Stage>
        {ready ? (
          <video
            ref={video}
            src={src}
            poster={poster ?? undefined}
            preload="metadata"
            playsInline
            aria-label={label}
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            className="absolute inset-0 size-full bg-bg object-cover"
          />
        ) : (
          <p className="absolute inset-x-0 bottom-[7%] px-[8%] text-center text-[clamp(12px,1.3vw,17px)]">
            Demo video coming soon.
          </p>
        )}
        <Corners />
        {!started && (
          <button
            type="button"
            onClick={toggle}
            disabled={!ready}
            aria-label={`Play ${label}`}
            className="group/play absolute top-1/2 left-1/2 -mt-[54px] -ml-[54px] size-[108px] cursor-pointer disabled:cursor-default"
          >
            <span className="absolute inset-0 animate-ring rounded-full border border-accent opacity-25" />
            <span className="caps absolute inset-0 grid place-items-center rounded-full border border-accent bg-bg text-accent-2 transition-colors duration-400 group-enabled/play:group-hover/stage:bg-accent-2 group-enabled/play:group-hover/stage:text-on-accent">
              {ready ? 'Play' : 'Soon'}
            </span>
          </button>
        )}
      </Stage>

      <div className="flex items-center gap-[18px] [grid-area:pbar]">
        <button
          type="button"
          onClick={toggle}
          disabled={!ready}
          aria-label={playing ? 'Pause the demo' : 'Play the demo'}
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-btn text-on-accent transition-transform duration-400 ease-calm enabled:hover:scale-108 disabled:cursor-default disabled:opacity-60"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <span className="font-mono text-tag text-accent">
          {clock(time)} / {clock(duration)}
        </span>
        <div
          aria-hidden="true"
          onPointerDown={ready ? seekFromTrack : undefined}
          className={cn(
            'relative h-1.5 flex-1 rounded-md bg-line before:absolute before:inset-x-0 before:-inset-y-3',
            ready && 'cursor-pointer',
          )}
        >
          <i
            className="absolute inset-y-0 left-0 rounded-md bg-accent"
            style={{ width: `${(time / duration) * 100}%` }}
          />
          {chapters.slice(1).map((chapter) => (
            <b
              key={chapter.at}
              className="absolute -top-[3px] h-3 w-0.5 bg-bg"
              style={{ left: `${(chapter.at / duration) * 100}%` }}
            />
          ))}
        </div>
        {!ready && (
          <span className="hidden items-center rounded-full border border-line px-3.5 py-2 font-mono text-[12px] text-accent-2 lg:inline-flex">
            Recording coming soon
          </span>
        )}
      </div>

      <ol className="grid grid-cols-2 content-start gap-1.5 [grid-area:chaps] lg:grid-cols-1">
        {chapters.map((chapter) => (
          <li key={chapter.at} className="grid">
            <button
              type="button"
              onClick={() => seek(chapter.at)}
              disabled={!ready}
              aria-current={ready && chapter === current ? 'true' : undefined}
              className="flex min-h-11 cursor-pointer items-baseline gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-left text-[14px] transition duration-400 ease-calm enabled:hover:-translate-y-[3px] enabled:hover:border-accent disabled:cursor-default aria-[current=true]:border-accent aria-[current=true]:shadow-[inset_0_-3px_0] aria-[current=true]:shadow-accent"
            >
              <span className="font-mono text-tag text-accent">{clock(chapter.at)}</span>
              {chapter.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** The framed 16:9 screen with a soft light at the top. */
function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="group/stage gold-edge relative aspect-video border border-line bg-panel shadow-card [grid-area:stage]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_0%,rgb(var(--glow)/0.14),transparent_70%)]"
      />
      {children}
    </div>
  )
}

/** Four gold corner marks inside the screen. */
function Corners() {
  const corners = [
    'top-[18px] left-[18px] border-t border-l',
    'top-[18px] right-[18px] border-t border-r',
    'bottom-[18px] left-[18px] border-b border-l',
    'bottom-[18px] right-[18px] border-b border-r',
  ]
  return corners.map((place) => (
    <span key={place} aria-hidden="true" className={`absolute size-[22px] border-accent ${place}`} />
  ))
}
