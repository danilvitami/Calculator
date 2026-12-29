import type { ChangeEvent, Ref } from 'react'
import chevronIcon from '@/shared/assets/icons/chevron-down.svg'
import './Select.scss'

export type SelectOption = {
  value: string
  label: string
}

type SelectProps = {
  id: string
  name: string
  value: string
  options: SelectOption[]
  required?: boolean
  selectRef?: Ref<HTMLSelectElement>
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void
  onBlur: () => void
}

export function Select({
  id,
  name,
  value,
  options,
  required = false,
  selectRef,
  onChange,
  onBlur,
}: SelectProps) {
  return (
    <span className="select">
      <select
        ref={selectRef}
        id={id}
        className="select__field"
        name={name}
        value={value}
        required={required}
        onChange={onChange}
        onBlur={onBlur}
      >
        {options.map((option) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <img className="select__icon" src={chevronIcon} alt="" aria-hidden="true" />
    </span>
  )
}
