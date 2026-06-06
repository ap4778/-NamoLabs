import { cn } from '../../lib/utils'
import type { ProductStatus } from '../../data/products'

const STATUS_CONFIG: Record<
  ProductStatus,
  { label: string; bg: string; text: string; border?: string }
> = {
  live: {
    label: 'LIVE',
    bg: '#1C1C1C',
    text: '#8FD400',
  },
  'in-development': {
    label: 'IN DEVELOPMENT',
    bg: 'transparent',
    text: '#FF8709',
    border: '#FF8709',
  },
  'coming-soon': {
    label: 'COMING SOON',
    bg: 'transparent',
    text: '#6B6B6B',
    border: '#C0B9B0',
  },
}

interface Props {
  status: ProductStatus
  className?: string
}

export function StatusBadge({ status, className }: Props) {
  const config = STATUS_CONFIG[status]
  return (
    <span
      className={cn(
        'font-mono text-[11px] font-medium tracking-[0.08em] uppercase px-2 py-1 rounded-sm inline-block',
        className
      )}
      style={{
        backgroundColor: config.bg,
        color: config.text,
        border: config.border ? `1px solid ${config.border}` : 'none',
      }}
    >
      {config.label}
    </span>
  )
}
