import { MindsetOrbit } from '@/components/mindset-orbit'
import { experience, experienceIntro } from '@/lib/content'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-16 bg-inverse text-inverse-foreground"
    >
      <div className="site-container grid gap-10 py-[55px] md:py-[95px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[8%]">
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="type-small font-medium">02 / Experience</p>
          <h2 id="experience-title" className="type-section mb-6 mt-[30px] text-balance md:mt-10">
            Professional experience.
          </h2>
          <p className="type-body max-w-[640px] text-inverse-muted">
            {experienceIntro}
          </p>
          <MindsetOrbit />
          <p className="type-small mt-6 text-inverse-muted">
            Professional references available upon request.
          </p>
        </div>

        <ol className="min-w-0 divide-y divide-inverse-foreground/15">
          {experience.map((job) => (
            <li key={`${job.company}-${job.role}`} className="py-7 first:pt-0 last:pb-0">
              <div className="type-small flex flex-wrap justify-between gap-x-4 text-inverse-muted">
                <span>
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 transition-colors hover:text-inverse-foreground"
                    >
                      {job.company}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    job.company
                  )}
                </span>
                <span>{job.period}</span>
              </div>
              <div className="my-1 flex flex-wrap items-center gap-3">
                <h3 className="type-item">{job.role}</h3>
                {job.current && (
                  <span className="type-small inline-flex items-center gap-2 rounded-full border border-inverse-foreground/20 px-2.5 py-0.5">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                    Current
                  </span>
                )}
              </div>
              {job.programme && (
                <p className="type-small mt-2 font-medium">{job.programme}</p>
              )}
              <p className="type-small mt-2 text-inverse-muted">{job.engagement}</p>
              <p className="type-body mt-4 text-inverse-muted">{job.description}</p>
              <h4 className="type-small mt-5 font-medium">Key responsibilities</h4>
              <ul className="type-body mt-3 flex flex-col gap-2 text-inverse-muted">
                {job.points.map((point) => (
                  <li key={point} className="relative pl-5">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[11px] h-px w-2.5 bg-inverse-muted"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <h4 className="type-small mt-5 font-medium">Skills</h4>
              <ul className="type-small mt-3 flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-inverse-foreground/20 px-2.5 py-1 text-inverse-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
