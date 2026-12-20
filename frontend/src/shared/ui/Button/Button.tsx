import type { MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './Button.scss'

type ButtonProps = {
  children: ReactNode
  className?: string
  type?: 'button' | 'submit'
  to?: string
  href?: string
  disabled?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export function Button({
  children,
  className = '',
  type = 'button',
  to,
  href,
  disabled = false,
  onClick,
}: ButtonProps) {
  const classes = `button${className ? ` ${className}` : ''}`

  if (to) {
    return (
      <Link className={classes} to={to}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
