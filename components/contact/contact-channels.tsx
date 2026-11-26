import { ArrowUpRight } from 'lucide-react'
import { channels } from '@/lib/content'

export function ContactChannels() {
  return (
    <div className="min-w-0">
      <h2 className="type-small font-medium uppercase tracking-[0.08em] text-faint">Channels</h2>
      <ul className="mt-3 border-t border-rule">
        {channels.map((channel, index) => {
          const external = /^https?:/.test(channel.href)

          return (
            <li key={channel.label} className="border-b border-rule">
              <a
                href={channel.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 py-5 transition-colors hover:text-primary md:gap-6"
              >
                <span className="w-6 shrink-0 text-xs leading-[18px] text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[22px] font-medium leading-7 tracking-[-0.025em] md:text-[26px] md:leading-8">
                    {channel.label}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </span>
                  <span className="type-small block text-muted-foreground [overflow-wrap:anywhere]">
                    {channel.value}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-6 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
