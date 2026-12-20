import type { HomeData } from '@/site/data/get-home'

import { About } from './About'
import { CallFlow } from './CallFlow'
import { Contact } from './Contact'
import { Demo } from './Demo'
import { Evals } from './Evals'
import { Glance } from './Glance'
import { Hero } from './Hero'
import { Marquee } from './Marquee'
import { Notes } from './Notes'
import { Process } from './Process'
import { Skills } from './Skills'
import { Work } from './Work'

/** Home, in the mock-up's order. */
export function HomePage({ data }: { data: HomeData }) {
  return (
    <>
      <Hero hero={data.hero} />
      <Marquee items={data.marquee} />
      <Glance glance={data.glance} />
      {data.demo && <Demo project={data.demo} />}
      <Work projects={data.featured} />
      <CallFlow flow={data.flow} />
      <Process steps={data.process} />
      <Evals evals={data.evals} />
      <Skills groups={data.skillGroups} />
      <Notes notes={data.notes} />
      <About about={data.about} />
      <Contact contact={data.contact} />
    </>
  )
}
