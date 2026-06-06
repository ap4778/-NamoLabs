import type { ReactNode } from 'react'

type Props = {
  cardRef: React.RefObject<HTMLElement | null>
  title: string
  stage: ReactNode
  className?: string
  minHeight?: string
}

export function DeliverCardShell({
  cardRef,
  title,
  stage,
  className = '',
  minHeight = 'min-h-[280px] md:min-h-[320px]',
}: Props) {
  return (
    <article
      ref={cardRef}
      aria-label={title}
      className={`bento-card deliver-card group relative bg-surface-card border border-neutral-300 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden transition-colors duration-500 hover:border-lime ${minHeight} ${className}`}
    >
      <span className="sr-only">{title}</span>
      <div className={`deliver-stage deliver-stage--full relative w-full ${minHeight}`}>{stage}</div>
    </article>
  )
}
