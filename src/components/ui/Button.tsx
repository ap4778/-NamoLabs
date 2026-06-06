import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type ButtonVariant = 'lime' | 'ghost-dark' | 'ghost-light'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: React.ReactNode
}

type ButtonProps = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type LinkProps = BaseProps & { href: string; external?: boolean; target?: string; rel?: string }

type Props = ButtonProps | LinkProps

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  'lime':
    'bg-lime text-ink border-2 border-ink hover:bg-lime-dark hover:border-lime-dark transition-colors',
  'ghost-dark':
    'bg-transparent text-canvas border-2 border-canvas hover:bg-white/8 transition-colors',
  'ghost-light':
    'bg-transparent text-ink border-2 border-ink hover:bg-ink/5 transition-colors',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[13px]',
  md: 'px-6 py-3 text-[14px]',
  lg: 'px-8 py-4 text-[14px]',
}

const BASE = 'font-mono font-medium tracking-[0.08em] uppercase inline-flex items-center gap-2 cursor-pointer rounded-none'

export function Button({ variant = 'lime', size = 'md', className, children, ...props }: Props) {
  const classes = cn(BASE, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)

  if ('href' in props && props.href !== undefined) {
    const { href, external, target, rel, ...rest } = props as LinkProps
    if (external || href.startsWith('http')) {
      return (
        <a
          href={href}
          target={target ?? '_blank'}
          rel={rel ?? 'noopener noreferrer'}
          className={classes}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      )
    }
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
