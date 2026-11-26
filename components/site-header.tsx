'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { SiteLink } from '@/components/site-link'
import { navLinks } from '@/lib/content'
import { cn } from '@/lib/utils'

const OBSERVED_SECTIONS = ['top', 'services', 'experience', 'projects', 'skills', 'education', 'contact']

function useActiveSection(pathname: string) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (pathname !== '/') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of OBSERVED_SECTIONS) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [pathname])

  return pathname === '/' ? active : null
}

const navLinkClass =
  'inline-flex min-h-11 items-center rounded-md px-3 py-2 text-[13px] font-medium leading-6 tracking-[-0.01em] text-foreground/90 transition-colors hover:bg-secondary hover:text-foreground [&[aria-current]]:bg-secondary [&[aria-current]]:text-foreground'

const contactButtonClass =
  'inline-flex min-h-11 items-center gap-3 rounded-lg border border-primary-strong bg-linear-to-b from-primary-soft to-primary px-[17px] py-2 text-[13px] font-medium leading-6 text-primary-foreground shadow-[inset_0_1px_rgb(255_255_255/0.2),0_2px_4px_-2px_rgb(0_0_0/0.2)] transition-[filter] hover:brightness-110'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const activeSection = useActiveSection(pathname)

  const currentFor = (href: string) => {
    const [path, hash] = href.split('#')
    if (hash) return pathname === (path || '/') && activeSection === hash ? 'true' : undefined
    return pathname === href ? 'page' : undefined
  }

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsideClick)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className="sticky top-0 z-50 pb-2 md:pb-4">
      <a
        href="#main"
        className="sr-only rounded-md bg-card px-4 py-2 text-sm font-medium focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
      >
        Skip to content
      </a>

      <div
        className={cn(
          'relative mx-auto mt-2 w-[min(760px,calc(100%-32px))] rounded-[14px] bg-white/92 p-1 shadow-[0_1px_1px_rgb(38_38_43/0.1),0_0_0_1px_rgb(38_38_43/0.04),0_2px_12px_-4px_rgb(38_38_43/0.16)] backdrop-blur-md md:mt-4 md:w-[min(760px,calc(100%-40px))] md:p-1.5',
          menuOpen && 'rounded-b-none bg-white',
        )}
      >
        <div className="flex min-h-11 items-center justify-between gap-3 pl-3 md:min-h-12 md:pl-4">
          <SiteLink
            href="/#top"
            className="whitespace-nowrap text-[clamp(19px,5.4vw,22px)] font-bold tracking-[-0.065em]"
            onClick={() => setMenuOpen(false)}
          >
            Lusungu<span className="text-primary">.</span>Mhango
          </SiteLink>

          <nav aria-label="Primary" className="hidden items-center gap-[3px] lg:flex">
            {navLinks.map((link) => (
              <SiteLink
                key={link.id}
                href={link.href}
                aria-current={currentFor(link.href)}
                className={navLinkClass}
              >
                {link.label}
              </SiteLink>
            ))}
            <SiteLink
              href="/contact"
              aria-current={currentFor('/contact')}
              className={cn(contactButtonClass, 'ml-2')}
            >
              Contact
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </SiteLink>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 shrink-0 place-items-center rounded-lg transition-colors hover:bg-secondary lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className={cn(
            'absolute left-0 top-[calc(100%-1px)] grid w-full rounded-b-[14px] bg-white shadow-[0_12px_20px_-8px_rgb(38_38_43/0.15)] transition-[grid-template-rows,visibility] duration-[270ms] motion-reduce:transition-none lg:hidden',
            menuOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              data-lenis-prevent
              className="flex max-h-[calc(100dvh-6rem)] flex-col overflow-y-auto overscroll-contain px-2.5 pb-2.5"
            >
              {navLinks.map((link) => (
                <SiteLink
                  key={link.id}
                  href={link.href}
                  aria-current={currentFor(link.href)}
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </SiteLink>
              ))}
              <SiteLink
                href="/contact"
                aria-current={currentFor('/contact')}
                className={cn(contactButtonClass, 'mt-1.5 justify-between px-3')}
                onClick={() => setMenuOpen(false)}
              >
                Contact
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </SiteLink>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
