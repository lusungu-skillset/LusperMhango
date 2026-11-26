import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { SiteLink } from '@/components/site-link'
import { cn } from '@/lib/utils'

const icons = {
  'up-right': ArrowUpRight,
  right: ArrowRight,
  down: ArrowDown,
}

type TextLinkProps = {
  href: string
  children: ReactNode
  icon?: keyof typeof icons
  className?: string
}

export function TextLink({ href, children, icon = 'up-right', className }: TextLinkProps) {
  const external = /^https?:/.test(href)
  const internal = href.startsWith('/') || href.startsWith('#')
  const Icon = icons[icon]

  const linkClass = cn(
    'inline-flex min-h-11 max-w-full items-center justify-between gap-4 border-b border-current py-[7px] text-sm font-medium leading-6 transition-colors hover:text-primary sm:gap-6',
    className,
  )

  const content = (
    <>
      <span className="min-w-0 [overflow-wrap:anywhere]">
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </span>
      <Icon aria-hidden="true" className="size-[18px] shrink-0" />
    </>
  )

  if (internal) {
    return (
      <SiteLink href={href} className={linkClass}>
        {content}
      </SiteLink>
    )
  }

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={linkClass}
    >
      {content}
    </a>
  )
}
