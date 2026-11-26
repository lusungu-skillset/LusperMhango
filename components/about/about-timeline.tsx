import { SectionLabel } from '@/components/section-label'
import { TextLink } from '@/components/text-link'
import { timeline } from '@/lib/content'

export function AboutTimeline() {
  return (
    <section aria-labelledby="timeline-title" className="site-container pb-[55px] md:pb-[95px]">
      <SectionLabel index="02" title="Timeline" aside="Most recent first" />

      <div className="mt-9 grid gap-8 md:mt-[58px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-[10%]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="timeline-title" className="type-section text-balance">
            Year by
            <br />
            <em className="font-serif font-normal text-primary">year.</em>
          </h2>
          <p className="type-body mb-5 mt-5 max-w-[320px] text-muted-foreground">
            Roles, study and credentials in a line each. The full detail is on the home page.
          </p>
          <TextLink href="/#experience">Full experience</TextLink>
        </div>

        <ol className="min-w-0 divide-y divide-border border-y border-border">
          {timeline.map((entry) => (
            <li
              key={entry.title}
              className="grid grid-cols-[52px_minmax(0,1fr)] gap-3 py-6 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-4"
            >
              <span className="type-small pt-0.5 text-primary">{entry.year}</span>
              <div>
                <h3 className="type-item">{entry.title}</h3>
                <p className="type-body mt-1.5 text-muted-foreground">{entry.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
