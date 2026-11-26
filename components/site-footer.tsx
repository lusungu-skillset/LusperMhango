import { ArrowUpRight } from 'lucide-react'
import { SiteLink } from '@/components/site-link'
import { navLinks, profile, projects } from '@/lib/content'

const linkClass =
  'inline-flex min-h-11 max-w-full items-center gap-[7px] text-[13px] font-medium leading-6 tracking-[-0.01em] [overflow-wrap:anywhere] transition-colors hover:text-primary md:text-sm'

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight aria-hidden="true" className="size-[13px] text-faint" />
    </a>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background pb-8 pt-12 md:pb-10 md:pt-[76px]">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[clamp(32px,6vw,80px)]">
          <div className="min-w-0">
            <SiteLink href="/#top" className="text-lg font-bold tracking-[-0.05em]">
              Lusungu<span className="text-primary">.</span>Mhango
            </SiteLink>
            <p className="mb-[18px] mt-2.5 max-w-[430px] text-xs leading-[1.8] text-faint">
              {profile.roles.join(' · ')}
              <br />
              {profile.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid min-w-0 grid-cols-2 items-start gap-x-6 gap-y-8 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h2 className="type-small mb-2.5 text-faint">Sections</h2>
              <ul className="flex flex-col gap-2">
                {[...navLinks, { label: 'Contact', href: '/contact', id: 'contact' }].map((link) => (
                  <li key={link.id}>
                    <SiteLink href={link.href} className={linkClass}>
                      {link.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-last col-span-2 min-w-0 sm:order-none sm:col-span-1">
              <h2 className="type-small mb-2.5 text-faint">Projects</h2>
              <ul className="flex flex-col gap-2">
                {projects.map((project) => {
                  const href = project.liveUrl ?? project.sourceUrl
                  if (!href) return null

                  return (
                    <li key={project.title}>
                      <ExternalLink href={href}>
                        {project.title.replace(/ \(.*\)$/, '')}
                      </ExternalLink>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="min-w-0">
              <h2 className="type-small mb-2.5 text-faint">Connect</h2>
              <ul className="flex flex-col gap-2">
                <li>
                  <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={profile.github}>GitHub</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={profile.whatsapp}>WhatsApp</ExternalLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-9 flex min-w-0 flex-col items-start justify-between gap-4 md:mt-12 sm:flex-row sm:flex-wrap sm:items-end">
          <p className="text-[11px] leading-[1.8] text-faint">
            &copy; 2026 {profile.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="type-small inline-flex min-h-11 max-w-full items-center text-muted-foreground [overflow-wrap:anywhere] transition-colors hover:text-primary"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
