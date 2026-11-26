import { SectionLabel } from '@/components/section-label'
import { TextLink } from '@/components/text-link'
import { services } from '@/lib/content'

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="site-container scroll-mt-20 py-[55px] md:py-[95px]"
    >
      <SectionLabel index="01" title="Services" aside="Web. Backend. DevOps. Data." />

      <div className="my-9 grid gap-7 md:mb-[68px] md:mt-[58px] md:grid-cols-[1.2fr_1fr] md:gap-[10%]">
        <h2 id="services-title" className="type-section text-balance">
          Robust systems.
          <br />
          Built to <em className="font-serif font-normal text-primary">scale.</em>
        </h2>

        <div>
          <p className="type-body mb-5 max-w-[480px] text-muted-foreground">
            I&apos;m a full-stack developer and aspiring DevOps engineer, building web applications
            and developing practical skills in deployment and automation.
          </p>
          <p className="type-body mb-5 max-w-[480px] text-muted-foreground">
            My project work spans websites, APIs and databases, alongside hands-on learning in
            containers and CI/CD pipelines.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <TextLink href="#projects">See recent projects</TextLink>
            <TextLink href="/about">More about me</TextLink>
          </div>
        </div>
      </div>

      <ol className="grid gap-6 sm:grid-cols-2 md:gap-[38px] xl:grid-cols-4">
        {services.map((service, index) => (
          <li key={service.title} className="relative pl-[34px] pt-[18px] md:pl-0">
            <span className="absolute left-0 top-[22px] text-xs leading-[18px] text-primary md:static">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="type-item mb-2.5 md:mb-[13px] md:mt-[27px]">{service.title}</h3>
            <p className="type-body text-muted-foreground md:max-w-[345px]">{service.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
