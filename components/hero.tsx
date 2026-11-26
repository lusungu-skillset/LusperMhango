import Image from 'next/image'
import { FlowLines } from '@/components/flow-lines'
import { TextLink } from '@/components/text-link'
import { profile } from '@/lib/content'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate scroll-mt-28">
      <FlowLines />

      <div className="site-container grid items-center gap-8 pb-12 pt-3 md:min-h-[calc(100svh-92px)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-[4%] md:pb-9">
        <div className="@container min-w-0 py-2 md:py-6">
          <div className="type-small mb-[18px] flex items-center gap-4 text-muted-foreground">
            <span className="inline-flex items-center gap-2 font-medium text-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
              {profile.status}
            </span>
            <span className="border-l border-foreground/15 pl-4">Portfolio</span>
          </div>

          <h1 id="hero-title" className="type-display">
            <span className="block whitespace-nowrap">Hey there, I&apos;m</span>
            <span className="block whitespace-nowrap text-primary">{profile.name}.</span>
          </h1>

          <p className="type-lead mt-5">{profile.roles.map((role) => `${role}.`).join(' ')}</p>
          <p className="mt-2 max-w-[420px] text-sm leading-[22px] text-muted-foreground">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium leading-6 text-primary-foreground transition-colors hover:bg-primary-strong"
            >
              View projects
            </a>
            <TextLink href="#contact">Let&apos;s talk</TextLink>
          </div>
        </div>

        <div className="min-w-0 self-end md:-ml-[8%]">
          <Image
            src="/images/portrait-transparent.png"
            alt="Portrait of Lusungu Mhango"
            width={1120}
            height={1400}
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className="mx-auto h-auto max-h-[min(640px,74svh)] w-auto max-w-full mask-b-from-90% mask-b-to-100% md:ml-auto md:mr-0"
          />
        </div>
      </div>
    </section>
  )
}
