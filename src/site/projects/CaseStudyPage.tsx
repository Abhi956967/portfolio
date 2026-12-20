import Link from 'next/link'

import type { CaseStudy, Project } from '@/site/data/content'
import { cardClass } from '@/site/ui/Card'
import { Crumbs } from '@/site/ui/Crumbs'
import { ArrowRightIcon } from '@/site/ui/icons'
import { PointColumns } from '@/site/ui/PointColumns'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { Stats } from '@/site/ui/Stats'
import { StepList } from '@/site/ui/StepList'
import { TextLink } from '@/site/ui/TextLink'
import { VideoPlayer } from '@/site/video/VideoPlayer'

/**
 * A case study: hero with up to four facts, then demo (when the project has a video or planned
 * chapters), problem, how it works, what broke and the result, and a card for the next project.
 * A section left empty in Studio is left out.
 */
export function CaseStudyPage({ project, projects }: { project: Project; projects: Project[] }) {
  const { demo, caseStudy: study } = project
  // Sections are numbered in order, so the numbers stay right when the demo is left out.
  let count = 0
  const num = () => String(++count).padStart(2, '0')

  return (
    <>
      <Hero project={project} />

      {demo && (
        <Section
          id="demo"
          compact
          num={num()}
          title={
            <>
              The <Highlight>demo</Highlight>
            </>
          }
          note={`A ${Math.round(demo.length / 60)}-minute walkthrough. Click a chapter to jump to it.`}
        >
          <div className="grid gap-x-6 gap-y-3 [grid-template-areas:'stage'_'pbar'_'chaps'] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:[grid-template-areas:'stage_chaps'_'pbar_chaps']">
            <VideoPlayer
              src={demo.src}
              poster={demo.poster}
              duration={demo.length}
              chapters={demo.chapters}
              label={`${project.title} demo`}
            />
          </div>
        </Section>
      )}

      {study.problem.statement && (
        <Section
          id="problem"
          compact
          num={num()}
          title={
            <>
              The <Highlight>problem</Highlight>
            </>
          }
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
            <p className="max-w-[760px] font-serif text-[clamp(17.16px,1.64vw,23.4px)] leading-[1.3]">
              {study.problem.statement}
            </p>
            <PointColumns items={study.problem.points} />
          </div>
        </Section>
      )}

      {study.steps.length > 0 && (
        <Section
          id="how"
          compact
          num={num()}
          title={
            <>
              How it <Highlight>works</Highlight>
            </>
          }
        >
          <StepList steps={study.steps} className="min-[901px]:grid-cols-5" titleClassName="font-semibold" />
        </Section>
      )}

      {study.broke.length > 0 && (
        <Section
          id="broke"
          compact
          num={num()}
          title={
            <>
              What <Highlight>broke</Highlight>
            </>
          }
          note="Real problems, and how I fixed each one."
        >
          <WhatBroke rows={study.broke} />
        </Section>
      )}

      {study.results.length > 0 && (
        <Section
          id="result"
          compact
          num={num()}
          title={
            <>
              The <Highlight>result</Highlight>
            </>
          }
          note={study.resultNote ?? undefined}
        >
          <Stats items={study.results} className="border-b" />
        </Section>
      )}

      <NextProject current={project} projects={projects} />
    </>
  )
}

function Hero({ project }: { project: Project }) {
  // The words after the first one get the gold sheen, as in the mock-up.
  const [first, ...rest] = project.title.split(' ')
  return (
    <section className="bg-hero-glow pt-6 pb-6 sm:pt-8 lg:pt-10">
      <div className="wrap flex flex-col items-start gap-4">
        <Crumbs items={[{ label: 'Projects', href: '/projects' }, { label: project.title }]} />
        <p className="caps flex items-center gap-2.5 text-accent">
          <span className="h-px w-12 bg-accent" />
          Case study
        </p>
        <h1 className="mt-3 mb-3.5 font-serif text-display">
          {first} <em className="text-sheen animate-sheen not-italic">{rest.join(' ')}</em>
        </h1>
        {project.caseStudy.lede && (
          <p className="max-w-[640px] text-lede text-muted">{project.caseStudy.lede}</p>
        )}
        {project.caseStudy.facts.length > 0 && <Stats items={project.caseStudy.facts} className="mt-2" />}
      </div>
    </section>
  )
}

const BROKE_LABELS = ['Problem', 'How I found it', 'The fix']

/** Problem, how it was found and the fix, in three columns from 901 px; stacked below. */
function WhatBroke({ rows }: { rows: CaseStudy['broke'] }) {
  return (
    <div className="flex flex-col">
      <div aria-hidden="true" className="caps hidden grid-cols-3 gap-6 pb-2 text-accent min-[901px]:grid">
        {BROKE_LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={row.problem}
          className="grid gap-6 border-t border-line py-3.5 last:border-b *:text-[15px] *:text-muted min-[901px]:grid-cols-3"
        >
          <p>
            <span className="sr-only">{BROKE_LABELS[0]}: </span>
            <strong className="mb-1 block font-semibold text-text">{row.problem}</strong>
            {row.detail}
          </p>
          <p>
            <span className="sr-only">{BROKE_LABELS[1]}: </span>
            {row.found}
          </p>
          <p>
            <span className="sr-only">{BROKE_LABELS[2]}: </span>
            {row.fix}
          </p>
        </div>
      ))}
    </div>
  )
}

/** A big card to the next project in the list (the last one leads back to the first). */
function NextProject({ current, projects }: { current: Project; projects: Project[] }) {
  const index = (projects.findIndex((p) => p.slug === current.slug) + 1) % projects.length
  const next = projects[index]
  const position = `${String(index + 1).padStart(2, '0')} of ${String(projects.length).padStart(2, '0')}`
  return (
    <section data-reveal="" className="wrap flex flex-col items-start gap-3 pt-8 sm:pt-9 lg:pt-10">
      <Link
        href={`/projects/${next.slug}`}
        className={cardClass(
          { lift: true },
          'group flex w-full items-center justify-between gap-3 bg-[linear-gradient(160deg,color-mix(in_srgb,var(--text)_5%,var(--surface)),var(--surface)_55%)] p-[18px] sm:p-[22px]',
        )}
      >
        <span className="flex flex-col gap-3.5">
          <span className="caps text-accent">Next project · {position}</span>
          <span className="font-serif text-title">{next.title}</span>
        </span>
        <span className="grid size-13 shrink-0 place-items-center rounded-full bg-accent-2 text-on-accent transition-transform duration-400 ease-calm group-hover:translate-x-1.5">
          <ArrowRightIcon />
        </span>
      </Link>
      <TextLink href="/projects" arrow={false}>
        Back to all projects
      </TextLink>
    </section>
  )
}
