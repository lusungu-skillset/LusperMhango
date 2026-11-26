import { TextLink } from '@/components/text-link'
import { principles } from '@/lib/content'

export function AboutPrinciples() {
  return (
    <section aria-labelledby="principles-title" className="bg-inverse text-inverse-foreground">
      <div className="site-container py-[55px] md:py-[95px]">
        <div className="type-small flex justify-between gap-5 border-t border-inverse-foreground/20 pt-[15px] font-medium">
          <span>03 / How I work</span>
          <span className="text-right">Beyond the stack</span>
        </div>

        <div className="mt-9 grid gap-7 md:mt-[58px] md:grid-cols-[1.2fr_1fr] md:gap-[10%]">
          <h2 id="principles-title" className="type-section text-balance">
            Three habits
            <br />
            behind the work.
          </h2>
          <p className="type-body max-w-[420px] text-inverse-muted">
            The non-technical side of the job, as it has shown up in the roles I have held.
          </p>
        </div>

        <ol className="mt-10 grid gap-8 md:mt-[68px] md:grid-cols-3 md:gap-[38px]">
          {principles.map((principle, index) => (
            <li key={principle.title} className="border-t border-inverse-foreground/20 pt-[18px]">
              <span className="text-xs leading-[18px] text-inverse-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="type-item mb-2.5 mt-4 md:mt-[27px]">{principle.title}</h3>
              <p className="type-body text-inverse-muted">{principle.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 md:mt-[58px]">
          <TextLink href="/#skills" className="hover:text-inverse-muted">
            Technical toolkit
          </TextLink>
          <TextLink href="/#education" className="hover:text-inverse-muted">
            Education and certifications
          </TextLink>
        </div>
      </div>
    </section>
  )
}
