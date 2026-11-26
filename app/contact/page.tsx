import type { Metadata } from 'next'
import { ContactChannels } from '@/components/contact/contact-channels'
import { ContactWordmark } from '@/components/contact/contact-wordmark'
import { profile } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Lusungu Mhango by email, WhatsApp, phone, LinkedIn or GitHub about a role or a project.',
}

export default function ContactPage() {
  return (
    <main id="main">
      <section
        id="top"
        aria-labelledby="contact-page-title"
        className="site-container grid scroll-mt-28 gap-12 pb-[55px] pt-6 md:pb-20 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-[8%]"
      >
        <div className="@container min-w-0">
          <p className="type-small mb-[18px] inline-flex items-center gap-2 font-medium">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            {profile.status}
          </p>
          <h1 id="contact-page-title" className="type-display text-balance">
            Have a role
            <br />
            or a <em className="font-serif font-normal text-primary">project?</em>
            <br />
            Let&apos;s talk.
          </h1>
          <p className="type-lead mt-6 max-w-[420px] text-muted-foreground">
            Whether it&apos;s a position, a build or just a question, pick the channel that suits
            you.
          </p>
        </div>

        <ContactChannels />
      </section>

      <ContactWordmark />
    </main>
  )
}
