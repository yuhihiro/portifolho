import type { ReactNode } from 'react'
import { delay } from '@/lib/utils'

type Props = {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
}

export function SectionHeading({ index, eyebrow, title, description }: Props) {
  return (
    <div className="mb-14 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">
          <span className="text-zinc-500">{index}</span> {eyebrow}
        </p>
        <h2 className="section-title">{title}</h2>
      </div>
      {description && (
        <p className="reveal max-w-sm text-pretty text-zinc-400 md:text-right" style={delay(100)}>
          {description}
        </p>
      )}
    </div>
  )
}
