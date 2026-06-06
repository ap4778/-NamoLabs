import { cn } from '../../lib/utils'
import type { Domain } from '../../data/services'
import { DOMAIN_COLORS, DOMAIN_LABELS } from '../../data/services'

interface Props {
  domain: Domain
  className?: string
}

export function DomainTag({ domain, className }: Props) {
  const color = DOMAIN_COLORS[domain]
  const label = DOMAIN_LABELS[domain]

  return (
    <span
      className={cn(
        'font-mono text-[11px] font-medium tracking-[0.08em] uppercase px-3 py-1 rounded-pill inline-block',
        className
      )}
      style={{ color, borderColor: color, border: '1px solid' }}
    >
      {label}
    </span>
  )
}

interface GenericTagProps {
  label: string
  color?: string
  className?: string
}

export function Tag({ label, color = '#8FD400', className }: GenericTagProps) {
  return (
    <span
      className={cn(
        'font-mono text-[11px] font-medium tracking-[0.08em] uppercase px-3 py-1 rounded-pill inline-block',
        className
      )}
      style={{ color, borderColor: color, border: '1px solid' }}
    >
      {label}
    </span>
  )
}
