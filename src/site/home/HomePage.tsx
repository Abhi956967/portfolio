import { CallFlow } from './CallFlow'
import { Glance } from './Glance'
import { Hero } from './Hero'
import { Marquee } from './Marquee'
import { Process } from './Process'
import { Work } from './Work'

/**
 * Home, in the mock-up's order. Sections 02 (featured demo) and 06–10 arrive in the next phase 2 PRs.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Glance />
      <Work />
      <CallFlow />
      <Process />
    </>
  )
}
