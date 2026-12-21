import type { ComponentType } from 'react'
import { MotionConfig } from 'motion/react'
import { SectionId } from './types/audience'
import { AudienceProvider } from './context/AudienceProvider'
import { useAudience } from './hooks/useAudience'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { Marquee } from './components/Marquee'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { Engineering } from './components/Engineering'
import { Process } from './components/Process'
import { WhyMe } from './components/WhyMe'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { OpenSource } from './components/OpenSource'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { WelcomeGate } from './components/WelcomeGate'

/** Every section the layouts in data/audiences.ts can ask for. */
const sectionComponents: Record<SectionId, ComponentType> = {
  [SectionId.Work]: Projects,
  [SectionId.Services]: Services,
  [SectionId.Engineering]: Engineering,
  [SectionId.Process]: Process,
  [SectionId.WhyMe]: WhyMe,
  [SectionId.About]: About,
  [SectionId.Experience]: Experience,
  [SectionId.Skills]: Skills,
  [SectionId.OpenSource]: OpenSource,
  [SectionId.Contact]: Contact,
}

function Page() {
  const { config, needsChoice } = useAudience()
  return (
    <>
      {/* While the welcome screen asks its question, the page behind it is out of reach. */}
      <div inert={needsChoice}>
        <ScrollProgress />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Marquee />
          {config.sections.map((id) => {
            const Section = sectionComponents[id]
            return <Section key={id} />
          })}
        </main>
        <Footer />
      </div>
      <WelcomeGate />
    </>
  )
}

export default function App() {
  return (
    <AudienceProvider>
      <MotionConfig reducedMotion="user">
        <div aria-hidden="true" className="page-atmosphere" />
        <Page />
      </MotionConfig>
    </AudienceProvider>
  )
}
