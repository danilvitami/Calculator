import type { ReactNode } from 'react'
import './Label.scss'

type LabelProps = {
  htmlFor: string
  children: ReactNode
  required?: boolean
}

export function Label({ htmlFor, children, required = false }: LabelProps) {
  return (
    <label className="label" htmlFor={htmlFor}>
      {children}
      {required && (
        <span className="label__required" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  )
}
