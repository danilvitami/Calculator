import type { CSSProperties } from 'react'
import { Controller } from 'react-hook-form'
import type { Control } from 'react-hook-form'
import { MAX_AMOUNT, MIN_AMOUNT, validateFieldRule } from './validation'
import type { LoanFormValues } from './validation'

const STEP_AMOUNT = 1000
const AMOUNT_FIELD_ID = 'loan-form-amount'
const AMOUNT_ERROR_ID = 'loan-form-amount-error'

const getSliderValue = (value: string) => {
  const numericValue = Number(value)

  if (value.trim() === '' || !Number.isFinite(numericValue)) {
    return MIN_AMOUNT
  }

  return Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, numericValue))
}

type AmountFieldProps = {
  control: Control<LoanFormValues>
  error?: string
}

export const AmountField = ({ control, error }: AmountFieldProps) => (
  <div className={`loan-form__amount${error ? ' loan-form__amount--error' : ''}`}>
    <Controller
      control={control}
      name="amount"
      rules={{ validate: validateFieldRule('amount') }}
      render={({ field }) => {
        const sliderValue = getSliderValue(field.value)
        const progress = ((sliderValue - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100
        const rangeStyle = { '--progress': `${progress}%` } as CSSProperties

        return (
          <>
            <p className="loan-form__label">Select amount</p>
            <input
              ref={field.ref}
              id={AMOUNT_FIELD_ID}
              className="loan-form__amount-input"
              type="number"
              name={field.name}
              value={field.value}
              min={MIN_AMOUNT}
              max={MAX_AMOUNT}
              step={STEP_AMOUNT}
              inputMode="numeric"
              aria-label="Select amount"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? AMOUNT_ERROR_ID : undefined}
              onChange={(event) => field.onChange(event.target.value)}
              onBlur={field.onBlur}
            />
            {error && (
              <p className="loan-form__error loan-form__amount-error" id={AMOUNT_ERROR_ID}>
                {error}
              </p>
            )}
            <input
              className="loan-form__range"
              type="range"
              min={MIN_AMOUNT}
              max={MAX_AMOUNT}
              step={1}
              value={sliderValue}
              style={rangeStyle}
              aria-label="Select amount slider"
              onChange={(event) => field.onChange(event.target.value)}
            />
            <div className="loan-form__range-labels">
              <span>{MIN_AMOUNT.toLocaleString('ru-RU')}</span>
              <span>{MAX_AMOUNT.toLocaleString('ru-RU')}</span>
            </div>
          </>
        )
      }}
    />
  </div>
)
