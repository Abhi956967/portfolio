import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'
import type { ResumeData } from '@/site/data/get-site-info'

/** The resume as a white page, the same in both themes. Used by the resume preview and /resume. */
export function ResumeDoc({
  name,
  resume,
  className,
}: {
  name: string
  resume: ResumeData
  className?: string
}) {
  return (
    <article
      className={cn(
        'flex flex-col gap-[22px] rounded-md bg-paper p-[30px] text-[14px] leading-[1.55] text-paper-ink shadow-paper',
        className,
      )}
    >
      <header className="flex flex-col gap-1.5">
        <h2 className="font-serif text-[26px] leading-[1.15]">{name}</h2>
        <small className="font-mono text-[12px] text-paper-accent">
          AI/ML Engineer · Forward Deployed Engineer
        </small>
        <p className="pt-1.5 text-paper-ink/75">{resume.summary}</p>
      </header>
      <Part title="Experience">
        {resume.experience.map((job) => (
          <div key={job.role} className="flex flex-col gap-1">
            <Line title={job.role} org={job.org} period={job.period} />
            <ul className="flex list-disc flex-col gap-0.5 pl-[18px] text-paper-ink/75">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </Part>
      <Part title="Skills">
        {resume.skillGroups.map((group) => (
          <p key={group.title} className="text-paper-ink/75">
            <strong className="font-semibold text-paper-ink">{group.title}:</strong> {group.items.join(', ')}
          </p>
        ))}
      </Part>
      <Part title="Education">
        {resume.education.map((item) => (
          <Line key={item.title} {...item} />
        ))}
      </Part>
    </article>
  )
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h3 className="caps border-b border-paper-accent/40 pb-1.5 text-[11px] font-medium text-paper-accent">
        {title}
      </h3>
      {children}
    </section>
  )
}

function Line({ title, org, period }: { title: string; org: string; period: string }) {
  return (
    <p className="flex flex-wrap justify-between gap-x-4">
      <span>
        <strong className="font-semibold">{title}</strong> · {org}
      </span>
      <span className="font-mono text-[12px] text-paper-ink/60">{period}</span>
    </p>
  )
}
