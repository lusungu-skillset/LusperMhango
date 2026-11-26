import { SectionLabel } from '@/components/section-label'
import { skillGroups } from '@/lib/content'

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="site-container scroll-mt-20 pb-[55px] md:pb-[95px]"
    >
      <SectionLabel index="04" title="Skills" aside="Technical and non-technical" />

      <h2 id="skills-title" className="type-section my-[30px] text-balance md:my-10">
        Skills and tools.
      </h2>

      <dl className="border-b border-border">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-3 border-t border-border py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-10"
          >
            <dt className="type-item">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-card/70 px-3 py-1 text-[13px] leading-6"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
