import { About } from './About'
import { CallFlow } from './CallFlow'
import { Contact } from './Contact'
import { Evals } from './Evals'
import { Glance } from './Glance'
import { Hero } from './Hero'
import { Marquee } from './Marquee'
import { Notes } from './Notes'
import { Process } from './Process'
import { Skills } from './Skills'
import { Work } from './Work'

/** Home, in the mock-up's order. Section 02 (featured demo) arrives in the demo player PR. */
export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Glance />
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
