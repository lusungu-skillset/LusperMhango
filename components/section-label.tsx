import { cn } from '@/lib/utils'

type SectionLabelProps = {
  index: string
  title: string
  aside?: string
  className?: string
}

export function SectionLabel({ index, title, aside, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        'type-small flex justify-between gap-5 border-t border-rule pt-[15px] font-medium',
        className,
      )}
    >
      <span>
        {index} / {title}
      </span>
      {aside && <span className="text-right">{aside}</span>}
    </div>
  )
}
