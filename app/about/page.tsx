import type { Metadata } from 'next'
import { AboutHero } from '@/components/about/about-hero'
import { AboutPrinciples } from '@/components/about/about-principles'
import { AboutStory } from '@/components/about/about-story'
import { AboutTimeline } from '@/components/about/about-timeline'
import { ContactCta } from '@/components/contact-cta'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Lusungu Mhango, a full-stack developer and aspiring DevOps engineer with a Computer Sciences background, ICT support experience and field research work.',
}

export default function AboutPage() {
  return (
    <main id="main">
      <AboutHero />
      <AboutStory />
      <AboutTimeline />
      <AboutPrinciples />
      <ContactCta />
    </main>
  )
}
