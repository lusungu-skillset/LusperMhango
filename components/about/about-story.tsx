import { SectionLabel } from '@/components/section-label'
import { about } from '@/lib/content'

export function AboutStory() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="site-container scroll-mt-20 pb-[55px] md:pb-[95px]"
    >
      <SectionLabel index="01" title="Background" aside="Study. Software. Operations." />

      <div className="mt-9 grid gap-8 md:mt-[58px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-[10%]">
        <div>
          <h2 id="story-title" className="type-section text-balance">
            The short
            <br />
            <em className="font-serif font-normal text-primary">version.</em>
          </h2>
          <ul className="type-small mt-5 flex flex-col gap-1 text-muted-foreground">
            {about.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <p className="type-lead font-medium">{about.lead}</p>
          {about.story.map((paragraph) => (
            <p key={paragraph} className="type-body text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
