'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

type SiteLinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string }

export function SiteLink({ href, ...props }: SiteLinkProps) {
  const pathname = usePathname()
  const [path, hash] = href.split('#')

  // Same-page sections stay plain anchors so the smooth-scroll handler picks them up.
  if (hash !== undefined && (path === '' || path === pathname)) {
    return <a href={`#${hash}`} {...props} />
  }

  return <Link href={href} {...props} />
}
