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
export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Glance />
      <Demo />
      <Work />
      <CallFlow />
      <Process />
      <Evals />
      <Skills />
      <Notes />
      <About />
      <Contact />
    </>
  )
}
