import { ContactCta } from '@/components/contact-cta'
import { Education } from '@/components/education'
import { Experience } from '@/components/experience'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { Services } from '@/components/services'
import { Skills } from '@/components/skills'

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <ContactCta />
    </main>
  )
}
