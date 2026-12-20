import type { HomeData } from '@/site/data/get-home'
import { Highlight, Section } from '@/site/ui/SectionHead'
import { StepList } from '@/site/ui/StepList'

/** 05 How I work: the same four steps on every project, joined by small gold arrows. */
export function Process({ steps }: { steps: HomeData['process'] }) {
  return (
    <Section
      id="process"
      compact
      num="05"
      title={
        <>
          How I <Highlight>work</Highlight>
        </>
      }
      note="The same four steps on every project."
    >
      <StepList steps={steps} className="lg:grid-cols-4" titleClassName="font-serif text-h3" />
    </Section>
  )
}
