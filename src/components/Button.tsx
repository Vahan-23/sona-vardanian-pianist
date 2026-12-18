import { useRef, type MouseEvent, type ReactNode } from 'react'
import { scrollToTarget } from '../lib/scroll'

type Props = {
  href: string
  children: ReactNode
  variant?: 'solid' | 'ghost' | 'line'
  className?: string
}

const variants = {
  solid: 'bg-crimson text-ivory hover:bg-crimson-deep',
  ghost: 'border-ivory/70 text-ivory hover:bg-ivory hover:text-ink',
  line: 'border-ink/15 bg-transparent text-ink hover:border-crimson hover:text-crimson',
}

export function ButtonLink({ href, children, variant = 'solid', className = '' }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)

  const onMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const rect = el.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    el.style.transform = `translate3d(${x * 0.18}px, ${y * 0.22}px, 0)`
  }

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('#')) return
    event.preventDefault()
    scrollToTarget(href)
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`btn ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
