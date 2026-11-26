'use client'

import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 600)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={cn(
        'fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-[max(16px,env(safe-area-inset-right))] z-40 inline-flex min-h-12 min-w-12 items-center justify-center gap-2.5 rounded-full border border-primary bg-background p-3 text-xs font-semibold text-primary shadow-[0_3px_14px_rgb(25_26_24/0.08)] transition-[color,background-color,opacity,visibility] duration-200 hover:bg-primary hover:text-primary-foreground md:bottom-[max(24px,env(safe-area-inset-bottom))] md:right-[max(24px,env(safe-area-inset-right))] md:px-[18px]',
        visible ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <ArrowUp aria-hidden="true" className="size-5" />
      <span className="hidden md:inline">Top</span>
    </a>
  )
}
