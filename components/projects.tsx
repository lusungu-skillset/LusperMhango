import Image from 'next/image'
import { SectionLabel } from '@/components/section-label'
import { TextLink } from '@/components/text-link'
import { type Project, projects } from '@/lib/content'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden bg-muted">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, (max-width: 1440px) 33vw, 400px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full flex-col justify-between bg-inverse p-6 text-inverse-foreground">
            <span className="type-small text-inverse-muted">
              {project.liveUrl ? 'Website' : 'API / No interface'}
            </span>
            <span className="type-section">{project.stack.slice(0, 2).join(' + ')}</span>
          </div>
        )}
      </div>

      <div className="type-small mb-3 mt-[19px] flex flex-wrap justify-between gap-x-4 gap-y-1">
        <span className="min-w-0 text-primary">{project.category}</span>
        <span className="shrink-0">{project.stack[0]}</span>
      </div>

      <h3 className="type-item">{project.title}</h3>
      <p className="type-body mt-[13px] text-muted-foreground">{project.description}</p>

      <ul className="type-small mt-4 flex flex-wrap gap-x-3 gap-y-1 text-faint">
        {project.stack.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5">
        {project.liveUrl && <TextLink href={project.liveUrl}>Live site</TextLink>}
        {project.sourceUrl && (
          <TextLink href={project.sourceUrl}>
            <span className="inline-flex items-center gap-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-4 shrink-0"
              >
                <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.4-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
              </svg>
              View Source Code
            </span>
          </TextLink>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="site-container scroll-mt-20 py-[55px] md:py-[95px]"
    >
      <SectionLabel index="03" title="Projects" aside="Recent work" />

      <h2 id="projects-title" className="type-section my-[30px] text-balance md:my-10">
        My recent
        <br />
        projects.
      </h2>

      <ul className="grid gap-x-[30px] gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <li key={project.title} className="min-w-0">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
