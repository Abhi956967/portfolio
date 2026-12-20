import type { ReactNode } from 'react'

import { THEMES, type Theme } from '@/site/theme'
import { Button, ButtonLink } from '@/site/ui/Button'
import { Card } from '@/site/ui/Card'
import { Highlight, SectionHead } from '@/site/ui/SectionHead'
import { Badge, Chip, SkillList, TechTags } from '@/site/ui/Tag'

/**
 * /dev/kit (development only): every shared piece in both themes, for checking against the mock-up.
 * Header, footer, skip link and phone menu are on the page itself; the moon/sun button switches them.
 */
export function KitPage() {
  return (
    <div className="wrap grid gap-10 py-10">
      <SectionHead
        num="00"
        title={
          <>
            Design <Highlight>kit</Highlight>
          </>
        }
        note="Every shared piece, light then dark."
      />
      <ThemeBlock theme={THEMES.light} />
      <ThemeBlock theme={THEMES.dark} />
      <RevealDemo />
    </div>
  )
}

const COLOURS = ['bg', 'surface', 'line', 'text', 'muted', 'accent', 'accent-2', 'on-accent']

function ThemeBlock({ theme }: { theme: Theme }) {
  return (
    <section
      data-theme={theme}
      className="grid gap-8 rounded-card border border-line bg-bg p-6 text-text sm:p-8"
    >
      <p className="caps text-accent">
        {theme === THEMES.light ? 'Ivory Gold (light)' : 'Midnight Sapphire (dark)'}
      </p>

      <Row label="Colours">
        <div className="flex flex-wrap gap-3">
          {COLOURS.map((name) => (
            <span key={name} className="grid gap-1.5 text-center">
              <span
                className="size-14 rounded-xl border border-line"
                style={{ background: `var(--${name})` }}
              />
              <span className="font-mono text-[11px] text-muted">{name}</span>
            </span>
          ))}
        </div>
      </Row>

      <Row label="Type">
        <div className="grid gap-3">
          <p className="caps flex items-center gap-2.5 text-accent">
            <span className="h-px w-12 bg-accent" />
            Voice agents · RAG · Automation · Evals
          </p>
          <h1 className="font-serif text-display">
            I build AI agents that work in the <Highlight>real world.</Highlight>
          </h1>
          <h2 className="font-serif text-title">
            Selected <Highlight>projects</Highlight>
          </h2>
          <h3 className="font-serif text-h3">Voice agent for lead calls</h3>
          <p className="max-w-[640px] text-lede text-muted">
            I build AI systems for real businesses and run them in production: voice agents, chat assistants
            and automation.
          </p>
          <p>Body text at 16 px. Calm, readable and never smaller than 10.5 px anywhere on the site.</p>
          <p className="text-note text-muted">A note at 14 px for captions and secondary lines.</p>
          <TechTags>Python · LLMs · Twilio · Postgres</TechTags>
        </div>
      </Row>

      <Row label="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="#kit">View projects</ButtonLink>
          <ButtonLink href="#kit" variant="ghost">
            Contact me
          </ButtonLink>
          <Button variant="small">Resume</Button>
        </div>
      </Row>

      <Row label="Pills, chips, badges">
        <div className="grid gap-4">
          <SkillList items={['Python', 'TypeScript', 'LangGraph', 'RAG', 'Postgres', 'Docker']} />
          <div className="flex flex-wrap gap-1.5">
            <Chip pressed count={11}>
              All
            </Chip>
            <Chip count={4}>Voice</Chip>
            <Chip count={3}>RAG</Chip>
            <Chip count={4}>Automation</Chip>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Multilingual</Badge>
            <Badge>Lead score 8 / 10</Badge>
            <Badge>620 ms reply</Badge>
          </div>
        </div>
      </Row>

      <Row label="Cards">
        <div className="grid gap-3 md:grid-cols-3">
          <Card lift className="flex flex-col gap-1.5 p-[18px]">
            <TechTags>Voice · Python</TechTags>
            <h3 className="font-serif text-h3">Tile card</h3>
            <p className="text-note text-muted">
              Rounded, soft long shadow. Lifts on hover when it is a link.
            </p>
          </Card>
          <Card kind="panel">
            <h3 className="font-serif text-h3">Panel card</h3>
            <p className="text-note text-muted">
              Square, with a gold line on top. Used for About and Contact.
            </p>
          </Card>
          <Card className="grid gap-2 p-[18px]">
            <SectionHead
              num="03"
              title={
                <>
                  Section <Highlight>head</Highlight>
                </>
              }
            />
            <p className="text-note text-muted">Number, title and an optional note on the right.</p>
          </Card>
        </div>
      </Row>
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 lg:grid-cols-[160px_1fr] lg:gap-8">
      <p className="caps text-[11px] font-medium text-muted">{label}</p>
      {children}
    </div>
  )
}

/** Blocks below the screen rise in as they scroll into view. */
function RevealDemo() {
  return (
    <section id="kit" className="grid gap-3 sm:grid-cols-3">
      {['Reveal one', 'Reveal two', 'Reveal three'].map((title) => (
        <Card key={title} data-reveal="" className="p-[18px]">
          <h3 className="font-serif text-h3">{title}</h3>
          <p className="text-note text-muted">Rises into view on scroll; stays put with reduced motion.</p>
        </Card>
      ))}
    </section>
  )
}
