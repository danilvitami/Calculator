import { useRef } from 'react'
import type { ChangeEvent, KeyboardEvent, Ref } from 'react'
import errorIcon from '@/shared/assets/icons/error-circle.svg'
import successIcon from '@/shared/assets/icons/success-circle.svg'
import type { FieldStatus } from '../Input'
import './DatePicker.scss'

type DatePickerProps = {
  id: string
  name: string
  value: string
  placeholder?: string
  status?: FieldStatus
  required?: boolean
  describedBy?: string
  inputRef?: Ref<HTMLInputElement>
  onChange: (value: string) => void
  onBlur: () => void
}

const toNativeValue = (value: string) => {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value)

  if (!match) {
    return ''
  }

  return `${match[3]}-${match[2]}-${match[1]}`
}

const toDisplayValue = (value: string) => {
  if (!value) {
    return ''
  }

  const [year, month, day] = value.split('-')

  return `${day}-${month}-${year}`
}

export function DatePicker({
  id,
  name,
  value,
  placeholder,
  status = 'default',
  required = false,
  describedBy,
  inputRef,
  onChange,
  onBlur,
}: DatePickerProps) {
  const nativeInputRef = useRef<HTMLInputElement>(null)

  const openPicker = () => {
    const input = nativeInputRef.current

    if (!input) {
      return
    }

    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker()
        return
      } catch {
        input.focus()
        input.click()
        return
      }
    }

    input.focus()
    input.click()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openPicker()
    }
  }

  const handleNativeChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(toDisplayValue(event.target.value))
  }

  return (
    <span className={`date-picker date-picker--${status}`}>
      <input
        ref={inputRef}
        id={id}
        className="date-picker__field"
        type="text"
        name={name}
        value={value}
        placeholder={placeholder}
        readOnly
        required={required}
        aria-invalid={status === 'error'}
        aria-describedby={describedBy}
        aria-haspopup="dialog"
        onClick={openPicker}
        onKeyDown={handleKeyDown}
        onBlur={onBlur}
      />
      <input
        ref={nativeInputRef}
        className="date-picker__native"
        type="date"
        tabIndex={-1}
        value={toNativeValue(value)}
        aria-label="Choose date of birth"
        onChange={handleNativeChange}
        onBlur={onBlur}
      />
      {status === 'error' && (
        <img className="date-picker__icon" src={errorIcon} alt="" aria-hidden="true" />
      )}
      {status === 'success' && (
        <img className="date-picker__icon" src={successIcon} alt="" aria-hidden="true" />
      )}
    </span>
  )
}
