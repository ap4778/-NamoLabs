import { cn } from '../../lib/utils'

interface Props {
  children: React.ReactNode
  light?: boolean
  color?: string
  className?: string
}

export function SectionLabel({ children, light, color, className }: Props) {
  return (
    <p
      className={cn(
        'font-mono text-[12px] font-medium tracking-[0.1em] uppercase mb-6',
        light ? 'text-neutral-500' : 'text-neutral-500',
        className
      )}
      style={color ? { color } : undefined}
    >
      {children}
    </p>
  )
}
