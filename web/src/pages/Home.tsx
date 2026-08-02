import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Experience } from '../components/Experience'
import { Projects } from '../components/Projects'
import { HomeLab } from '../components/HomeLab'
import { Stack } from '../components/Stack'
import { Education } from '../components/Education'
import { WallLink } from '../components/WallLink'

export function Home() {
  return (
    <>
      <Hero />
      <hr className="divider" />
      <About />
      <Experience />
      <Education />
      <Projects />
      <HomeLab />
      <Stack />
      <div className="home-wall-cta">
        <WallLink />
      </div>
    </>
  )
}
