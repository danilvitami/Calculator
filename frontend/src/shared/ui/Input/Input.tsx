import { Controller } from 'react-hook-form'
import type { Control, FieldPath, FieldValues, RegisterOptions } from 'react-hook-form'
import type { ChangeEvent, Ref } from 'react'
import errorIcon from '@/shared/assets/icons/error-circle.svg'
import successIcon from '@/shared/assets/icons/success-circle.svg'
import './Input.scss'

export type FieldStatus = 'default' | 'error' | 'success'

type BaseInputProps = {
  id: string
  type?: 'text' | 'email'
  placeholder?: string
  status?: FieldStatus
  inputMode?: 'text' | 'numeric' | 'email'
  maxLength?: number
  required?: boolean
  describedBy?: string
}

type StandaloneInputProps = BaseInputProps & {
  name: string
  control?: undefined
  value: string
  inputRef?: Ref<HTMLInputElement>
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onBlur: () => void
}

type FormInputProps<TFieldValues extends FieldValues> = BaseInputProps & {
  name: FieldPath<TFieldValues>
  control: Control<TFieldValues>
  rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>
  normalize?: (value: string) => string
}

type InputProps<TFieldValues extends FieldValues = FieldValues> =
  StandaloneInputProps | FormInputProps<TFieldValues>

function InputField({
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
}: StandaloneInputProps) {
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

export function Input<TFieldValues extends FieldValues = FieldValues>(
  props: InputProps<TFieldValues>,
) {
  if (props.control) {
    const { control, name, rules, normalize, status, ...base } = props

    return (
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field }) => (
          <InputField
            {...base}
            name={field.name}
            value={typeof field.value === 'string' ? field.value : ''}
            status={status}
            inputRef={field.ref}
            onChange={(event) =>
              field.onChange(normalize ? normalize(event.target.value) : event.target.value)
            }
            onBlur={field.onBlur}
          />
        )}
      />
    )
  }

  return <InputField {...props} />
}
