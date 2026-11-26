import Image from 'next/image'
import { TextLink } from '@/components/text-link'
import { about, experience, profile } from '@/lib/content'

export function AboutHero() {
  return (
    <section
      id="top"
      aria-labelledby="about-title"
      className="site-container scroll-mt-28 pb-[55px] pt-4 md:pb-[95px] md:pt-8"
    >
      <div className="type-small flex justify-between gap-5 font-medium text-muted-foreground">
        <span>About {profile.name}</span>
        <span>{profile.status}</span>
      </div>

      <div className="@container mt-4">
        <h1 id="about-title" className="type-display text-balance">
          <span className="block">Build it. Ship it.</span>
          <span className="block text-primary">Keep it running.</span>
        </h1>
      </div>

      <div className="mt-8 grid items-center gap-10 md:mt-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-[8%]">
        <figure className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-lg bg-muted lg:max-w-none">
          <Image
            src="/images/portrait-transparent.png"
            alt="Portrait of Lusungu Mhango"
            width={1120}
            height={1400}
            priority
            sizes="(max-width: 479px) 100vw, (max-width: 1023px) 420px, 42vw"
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <figcaption className="type-small absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-x-4 rounded-md bg-card px-4 py-3">
            <span className="font-semibold">{profile.name}</span>
            <span className="text-muted-foreground">{profile.roles[0]}</span>
          </figcaption>
        </figure>

        <div className="min-w-0">
          <p className="type-small font-medium">Full-stack developer. Aspiring DevOps engineer.</p>
          <h2 className="type-section mt-4 text-balance">
            From the interface
            <br />
            to the <em className="font-serif font-normal text-primary">infrastructure.</em>
          </h2>
          <p className="type-body mt-5 max-w-[480px] text-muted-foreground">{about.summary}</p>

          <dl className="mt-8 divide-y divide-border border-y border-border">
            {experience.map((job) => (
              <div key={`${job.company}-${job.role}`} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:items-baseline sm:gap-4">
                <dt className="type-small text-faint">{job.company}</dt>
                <dd className="type-item sm:text-right">{job.role}</dd>
              </div>
            ))}
          </dl>

          <TextLink href="#story" icon="down" className="mt-8">
            Read the background
          </TextLink>
        </div>
      </div>
    </section>
  )
}
