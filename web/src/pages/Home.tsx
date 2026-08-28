import { Hero } from '../components/Hero'
import { Work } from '../components/Work'
import { Projects } from '../components/Projects'
import { Studies } from '../components/Studies'
import { Stack } from '../components/Stack'
import { HomeWall } from '../components/HomeWall'
import { SpaceScene } from '../components/SpaceScene'
import { Footer } from '../components/Footer'

export function Home() {
  return (
    <>
      <Hero />
      {/* reserves one screen of scroll so the pinned hero shows before the
         opaque body below climbs up and covers it */}
      <div className="hero-spacer" aria-hidden="true" />
      <div className="home-body">
        <SpaceScene />
        <Work />
        <Projects />
        <Studies />
        <Stack />
        <HomeWall />
        <Footer />
      </div>
    </>
  )
}
