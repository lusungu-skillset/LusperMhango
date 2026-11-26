import { profile } from '@/lib/content'

export function ContactWordmark() {
  const [firstName, lastName] = profile.name.split(' ')

  return (
    <div aria-hidden="true" className="site-container pb-10 md:pb-16">
      <div className="@container">
        <p className="whitespace-nowrap text-[13cqi] leading-[1.1] tracking-[-0.06em]">
          <span className="font-serif italic">{firstName}</span>
          <span className="font-bold text-primary">.{lastName}</span>
        </p>
      </div>
    </div>
  )
}
