import type { ReactNode } from 'react'
import './Button.css'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  external?: boolean
}

function Button({
  href,
  children,
  variant = 'primary',
  external = false,
}: ButtonProps) {
  return (
    <a
      className={`btn btn--${variant}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export default Button