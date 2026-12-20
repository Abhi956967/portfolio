import Link from 'next/link'

import { demo } from '@/site/data/sample-data'
import { NudgeArrow } from '@/site/ui/icons'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { TechTags } from '@/site/ui/Tag'
import { VideoPlayer } from '@/site/video/VideoPlayer'

/**
 * 02 Featured demo. Laptop: screen and control bar on the left (8 of 12 columns), project details
 * and chapters on the right. Smaller screens stack them: screen, bar, chapters, details.
 */
export function Demo() {
  return (
    <Section
      id="demo"
      compact
      num="02"
      title={
        <>
          Featured <Highlight>demo</Highlight>
        </>
      }
      note="A 2-minute walkthrough of one project, recorded by me."
    >
      <div className="grid gap-x-6 gap-y-3 [grid-template-areas:'stage'_'pbar'_'chaps'_'meta'] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr_auto] lg:[grid-template-areas:'stage_meta'_'stage_chaps'_'stage_.'_'pbar_.']">
        <VideoPlayer
          src={demo.src}
          poster={demo.poster}
          duration={demo.duration}
          chapters={demo.chapters}
          label={`${demo.project} demo`}
        />
        <div className="flex flex-col items-start gap-2 [grid-area:meta]">
          <span className="font-serif text-h3">{demo.project}</span>
          <TechTags>{demo.tags}</TechTags>
          <Link
            href={demo.caseStudyHref}
            className="group caps inline-flex items-center gap-2.5 bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:100%_1px] bg-position-[0_80%] bg-no-repeat py-3.5 transition-colors hover:text-accent-2"
          >
            Read the case study
            <NudgeArrow />
          </Link>
        </div>
      </div>
    </Section>
  )
}
