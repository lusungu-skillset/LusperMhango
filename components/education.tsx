import { SectionLabel } from '@/components/section-label'
import { TextLink } from '@/components/text-link'
import { certification, education } from '@/lib/content'

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="site-container scroll-mt-20 pb-[55px] md:pb-[95px]"
    >
      <SectionLabel index="05" title="Education" aside="Degrees and credentials" />

      <h2 id="education-title" className="type-section my-[30px] text-balance md:my-10">
        Education and
        <br />
        certifications.
      </h2>

      <div className="grid gap-10 md:grid-cols-2 md:gap-[8%]">
        <div>
          <h3 className="type-small mb-2 text-faint">Education</h3>
          <ol className="divide-y divide-border border-y border-border">
            {education.map((entry) => (
              <li key={entry.title} className="py-5">
                <p className="type-small text-primary">{entry.period}</p>
                <p className="type-item mt-1">{entry.title}</p>
                <p className="type-body text-muted-foreground">{entry.school}</p>
                {entry.note && <p className="type-small text-faint">{entry.note}</p>}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="type-small mb-2 text-faint">Certifications &amp; credentials</h3>
          <article className="rounded-lg border border-border bg-card p-5 md:p-6">
            <div className="type-small flex flex-wrap justify-between gap-x-4">
              <span className="text-primary">{certification.provider}</span>
              <span>{certification.kind}</span>
            </div>
            <p className="type-item mt-3">{certification.title}</p>

            <dl className="type-small mt-4 grid gap-y-1.5">
              {certification.details.map((detail) => (
                <div key={detail.label} className="grid gap-0.5 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-3">
                  <dt className="text-faint">{detail.label}</dt>
                  <dd className="min-w-0 text-muted-foreground [overflow-wrap:anywhere]">{detail.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="type-small mt-4 flex flex-wrap gap-x-3 gap-y-1 text-faint">
              {certification.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>

            <TextLink href={certification.verifyUrl} className="mt-5">
              Verify credential
            </TextLink>
          </article>
        </div>
      </div>
    </section>
  )
}
