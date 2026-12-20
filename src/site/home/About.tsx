import { about } from '@/site/data/sample-data'
import { Card } from '@/site/ui/Card'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { TechTags } from '@/site/ui/Tag'

/** 09 About me: a short statement, three columns, and a timeline card. */
export function About() {
  return (
    <Section
      id="about"
      compact
      num="09"
      title={
        <>
          About <Highlight>me</Highlight>
        </>
      }
      note="Forward deployed engineer."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <div className="flex flex-col justify-center gap-5">
          <p className="max-w-[760px] font-serif text-[clamp(17.16px,1.64vw,23.4px)] leading-[1.3]">
            {about.statement} <Highlight>{about.highlight}</Highlight>.
          </p>
          <div className="grid gap-6 border-t border-line pt-3.5 lg:grid-cols-3">
            {about.columns.map((column) => (
              <div key={column.title}>
                <h3 className="caps mb-3 font-medium text-accent">{column.title}</h3>
                <p className="text-[15px] leading-normal text-muted">{column.text}</p>
              </div>
            ))}
          </div>
        </div>

        <Card kind="panel" className="gap-3.5 max-sm:p-[22px]">
          <p className="caps text-accent">My path so far</p>
          <ol className="ml-[5px] flex flex-col border-l border-line-gold pl-5">
            {about.path.map((step, i) => {
              const now = i === about.path.length - 1
              return (
                <li key={step.what} className="relative flex flex-col gap-0.5 pb-4 text-[15px] last:pb-0">
                  {/* Timeline dot; the current step is filled and glows. */}
                  <i
                    aria-hidden="true"
                    className={
                      now
                        ? 'absolute top-[5px] -left-[26px] size-[11px] rounded-full border border-accent bg-accent shadow-[0_0_0_6px] shadow-accent/20'
                        : 'absolute top-[5px] -left-[26px] size-[11px] rounded-full border border-accent bg-bg'
                    }
                  />
                  <TechTags>{step.when}</TechTags>
                  <strong>{step.what}</strong>
                </li>
              )
            })}
          </ol>
        </Card>
      </div>
    </Section>
  )
}
