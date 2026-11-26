import { ArrowUpRight } from 'lucide-react'
import { TextLink } from '@/components/text-link'
import { profile } from '@/lib/content'

export function ContactCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-16 bg-primary text-background"
    >
      <div className="site-container py-[25px] md:pb-[30px] md:pt-[35px]">
        <div className="type-small flex justify-between gap-5 font-medium">
          <span>I am open to work.</span>
          <span className="hidden md:inline">{profile.name} / Portfolio</span>
        </div>

        <div className="my-10 flex items-center justify-between gap-6 md:my-[58px]">
          <h2 id="contact-title" className="type-cta text-balance">
            Let&apos;s
            <br />
            connect.
          </h2>
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.name}`}
            className="grid size-16 shrink-0 place-items-center rounded-full border border-background/50 transition-colors hover:bg-background hover:text-primary md:size-[clamp(80px,14vw,210px)]"
          >
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-[38px] md:size-[clamp(44px,7vw,110px)]"
            />
          </a>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-5 text-xs md:flex-row md:items-center md:gap-5 md:text-[13px]">
          <p className="flex min-w-0 max-w-full flex-wrap gap-x-5 gap-y-1">
            <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 max-w-full items-center underline-offset-4 [overflow-wrap:anywhere] hover:underline">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              {profile.phone}
            </a>
          </p>
          <TextLink href={profile.whatsapp} icon="right" className="hover:text-white">
            Message on WhatsApp
          </TextLink>
        </div>
      </div>
    </section>
  )
}
