import Link from 'next/link'

import { cn } from '@/lib/cn'

import type { Project, ProjectVisual } from '@/site/data/sample-data'
import { cardClass } from '@/site/ui/Card'
import { ArrowRightIcon } from '@/site/ui/icons'
import { TechTags } from '@/site/ui/Tag'
import { VoiceWave } from '@/site/ui/VoiceWave'

/** A project card: small visual on top, then number, title, summary, tags and metrics. The whole card links to the case study. */
export function ProjectCard({
  project,
  index,
  className,
}: {
  project: Project
  index: number
  className?: string
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cardClass(
        {},
        cn(
          'group flex flex-col transition duration-600 ease-calm hover:-translate-y-2 hover:border-accent',
          className,
        ),
      )}
    >
      <div className="relative grid h-[164px] place-items-center overflow-hidden border-b border-line bg-preview p-4">
        <div className="flex w-full max-w-[260px] flex-col gap-2.5 rounded-[14px] border border-line bg-surface p-3.5 shadow-mini transition-transform duration-700 ease-calm group-hover:-translate-y-1.5 group-hover:scale-[1.04]">
          <Visual kind={project.visual} />
        </div>
        <span className="caps absolute bottom-[18px] left-1/2 -translate-x-1/2 translate-y-3 rounded-full bg-accent-2 px-4 py-2.5 text-on-accent opacity-0 transition-[opacity,translate] duration-500 ease-calm group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:hidden">
          Watch preview
        </span>
      </div>
      <div className="flex flex-1 flex-col items-start gap-1.5 px-5 pt-4 pb-5">
        <span className="font-mono text-[13px] tracking-[0.04em] text-accent">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="font-serif text-h3">{project.title}</h3>
        <p className="text-note text-muted">{project.summary}</p>
        <TechTags>{project.tags}</TechTags>
        <span className="mt-1.5 block font-mono text-[12px] text-muted">{project.metrics}</span>
        <span className="caps mt-auto inline-flex items-center gap-2.5 pt-2 whitespace-nowrap text-accent-2">
          Case study
          <ArrowRightIcon className="transition-transform duration-400 ease-calm group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  )
}

const line = 'h-2 rounded bg-text/12'

/** The small picture inside a card, one per kind of project. */
function Visual({ kind }: { kind: ProjectVisual }) {
  if (kind === 'voice') {
    return (
      <>
        <VoiceWave bars={24} paused className="h-[50px]" />
        <div className="flex items-center gap-3">
          <span className="size-[34px] rounded-full bg-rec" />
          <TechTags>00:42 · on call</TechTags>
        </div>
      </>
    )
  }
  if (kind === 'doc') {
    return (
      <>
        <div className="flex flex-col gap-2">
          <i className={line} />
          <i className={`${line} w-[82%]`} />
          <i className="h-2 w-[92%] rounded bg-accent/55" />
          <i className={`${line} w-[64%]`} />
          <i className={line} />
        </div>
        <div className="flex flex-col gap-2 rounded-[10px] border border-accent p-3">
          <i className={line} />
          <i className={`${line} w-[58%]`} />
          <TechTags>Source · policy.pdf, p. 4</TechTags>
        </div>
      </>
    )
  }
  const chat = [
    { out: false, text: 'Hi, I need a quote' },
    { out: true, text: 'Sure. Which city?' },
    { out: false, text: 'Mumbai' },
    { out: true, text: 'Got it. A person will call you today.' },
  ]
  return (
    <div className="flex flex-col gap-1.5 text-[11px] leading-[1.35]">
      {chat.map(({ out, text }) => (
        <span
          key={text}
          className={
            out
              ? 'max-w-[82%] self-end rounded-[10px_10px_3px_10px] bg-wa-bubble px-[9px] py-1.5 text-wa-ink'
              : 'max-w-[82%] self-start rounded-[10px_10px_10px_3px] bg-text/8 px-[9px] py-1.5'
          }
        >
          {text}
        </span>
      ))}
    </div>
  )
}
