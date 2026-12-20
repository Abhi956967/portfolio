import Link from 'next/link'
import type { ReactNode } from 'react'

import { talk } from '@/site/data/sample-data'
import { contact, site } from '@/site/site-config'
import { Card } from '@/site/ui/Card'
import { NudgeArrow } from '@/site/ui/icons'
import { IstClock } from '@/site/ui/IstClock'
import { Highlight, Section } from '@/site/ui/SectionHead'

import { ContactList } from './ContactList'

/** 10 Contact: an invitation with three facts on the left, ways to reach me on the right. */
export function Contact() {
  return (
    <Section id="talk" compact num="10" title="Contact" note="WhatsApp, email, LinkedIn or GitHub.">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex flex-col gap-3.5 pt-2 pb-1">
          <p className="font-serif text-[clamp(18.72px,1.87vw,26.52px)] leading-[1.2]">
            Have a project or a role in mind? <Highlight>Let’s talk.</Highlight>
          </p>
          <p className="max-w-[520px] text-note text-muted">
            Tell me what you are building and where it is stuck. A short message is enough.
          </p>
          <dl className="mt-1 grid border-t border-line sm:grid-cols-3">
            <Fact label="Reply time">{talk.replyTime}</Fact>
            <Fact label="Based in">
              India · <IstClock /> IST
            </Fact>
            <Fact label="Open to">{talk.openTo}</Fact>
          </dl>
          <Link
            href={site.resumeHref}
            className="group caps mt-1 inline-flex items-center gap-2.5 self-start bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:100%_1px] bg-position-[0_80%] bg-no-repeat py-3.5 transition-colors hover:text-accent-2"
          >
            Download resume
            <NudgeArrow />
          </Link>
        </div>

        <Card kind="panel" className="max-sm:p-[22px]">
          <h3 className="mb-1 font-serif text-h3">Message me directly.</h3>
          <ContactList
            links={[
              { label: 'WhatsApp', action: 'Start chat', href: contact.whatsApp },
              { label: 'Email', action: 'Write a message' },
              { label: 'LinkedIn', action: 'View profile', href: contact.linkedIn },
              { label: 'GitHub', action: 'View code', href: contact.gitHub },
            ]}
          />
        </Card>
      </div>
    </Section>
  )
}

/** One fact in the row under the invitation; side by side from 640 px, stacked on a phone. */
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="pt-3 pr-4 max-sm:not-first:mt-3 max-sm:not-first:border-t max-sm:not-first:border-line sm:not-first:border-l sm:not-first:border-line sm:not-first:pl-4">
      <dt className="caps mb-1 text-accent">{label}</dt>
      <dd className="text-[14px]">{children}</dd>
    </div>
  )
}
