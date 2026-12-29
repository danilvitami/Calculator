import type { ChangeEvent, Ref } from 'react'
import errorIcon from '@/shared/assets/icons/error-circle.svg'
import successIcon from '@/shared/assets/icons/success-circle.svg'
import './Input.scss'

export type FieldStatus = 'default' | 'error' | 'success'

type InputProps = {
  id: string
  name: string
  type?: 'text' | 'email'
  value: string
  placeholder?: string
  status?: FieldStatus
  inputMode?: 'text' | 'numeric' | 'email'
  maxLength?: number
  required?: boolean
  describedBy?: string
  inputRef?: Ref<HTMLInputElement>
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onBlur: () => void
}

export function Input({
  id,
  name,
  type = 'text',
  value,
  placeholder,
  status = 'default',
  inputMode,
  maxLength,
  required = false,
  describedBy,
  inputRef,
  onChange,
  onBlur,
}: InputProps) {
  return (
    <span className={`input input--${status}`}>
      <input
        ref={inputRef}
        id={id}
        className="input__field"
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        required={required}
        aria-invalid={status === 'error'}
        aria-describedby={describedBy}
        onChange={onChange}
        onBlur={onBlur}
      />
      {status === 'error' && (
        <img className="input__icon" src={errorIcon} alt="" aria-hidden="true" />
      )}
      {status === 'success' && (
        <img className="input__icon" src={successIcon} alt="" aria-hidden="true" />
      )}
    </span>
  )
}
