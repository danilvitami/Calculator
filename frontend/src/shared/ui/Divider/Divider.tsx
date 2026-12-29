type DividerProps = {
  orientation?: 'horizontal' | 'vertical'
  variant?: 'solid' | 'dashed'
  className?: string
}

export function Divider({
  orientation = 'horizontal',
  variant = 'solid',
  className = '',
}: DividerProps) {
  const classes = `divider divider--${orientation} divider--${variant}${
    className ? ` ${className}` : ''
  }`

  if (orientation === 'vertical') {
    return <span className={classes} role="separator" aria-orientation="vertical" />
  }

  return <hr className={classes} />
}
