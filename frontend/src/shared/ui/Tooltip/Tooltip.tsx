import type { ReactNode } from 'react'
import './Tooltip.scss'

type TooltipProps = {
  text: string
  children: ReactNode
  className?: string
}

export function Tooltip({ text, children, className = '' }: TooltipProps) {
  return (
    <span className={`tooltip${className ? ` ${className}` : ''}`} tabIndex={0}>
      {children}
      <span className="tooltip__content" role="tooltip">
        {text}
      </span>
    </span>
  )
}
