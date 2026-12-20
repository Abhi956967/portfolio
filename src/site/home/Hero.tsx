import type { HomeData } from '@/site/data/get-home'
import { ButtonLink } from '@/site/ui/Button'

import { AgentScreen } from './AgentScreen'
import { PointerLight } from './PointerLight'

// Each headline line slides up a little after the one before it. The space after each line keeps
// the heading readable as one sentence for screen readers and search engines.
const LINE_DELAYS = ['0s', '0.12s', '0.24s']

export function Hero({ hero }: { hero: HomeData['hero'] }) {
  const last = hero.lines.length - 1
  return (
    <PointerLight id="hero" className="relative scroll-mt-[76px] bg-hero-glow pt-6 pb-6 sm:pt-8 lg:pt-10">
      <div className="wrap grid items-center gap-8 min-[901px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex flex-col items-start gap-8">
          <p className="caps flex items-center gap-2.5 text-accent">
            <span className="h-px w-12 bg-accent" />
            {hero.eyebrow}
          </p>
          <h1 className="mt-3 mb-3.5 font-serif text-display">
            {hero.lines.map((line, i) => (
              <span
                key={line}
                className="-mb-[0.16em] block overflow-hidden pb-[0.16em] min-[901px]:whitespace-nowrap"
              >
                <span className="block animate-line-up" style={{ animationDelay: LINE_DELAYS[i] }}>
                  {i === last ? <em className="text-sheen animate-sheen not-italic">{line}</em> : line}
                </span>{' '}
              </span>
            ))}
          </h1>
          <p className="max-w-[640px] animate-rise-slow text-lede text-muted [animation-delay:0.45s]">
            {hero.lede}
          </p>
          <div className="flex animate-rise-slow flex-wrap items-center gap-4 [animation-delay:0.6s]">
            <ButtonLink href="#work">View projects</ButtonLink>
            <ButtonLink href="#talk" variant="ghost">
              Contact me
            </ButtonLink>
          </div>
        </div>
        <div aria-hidden="true" className="grid justify-items-center">
          <AgentScreen label={hero.agentLabel} call={hero.call} badges={hero.agentBadges} />
        </div>
      </div>
    </PointerLight>
  )
}
