import { useState } from 'react'
import type { ChangeEvent, CSSProperties, FormEvent } from 'react'
import { Button, DatePicker, Input, Label, Select } from '@/shared/ui'
import type { FieldStatus } from '@/shared/ui'
import './LoanForm.scss'
import { FIELD_NAMES, INITIAL_VALUES, validateField, validateForm } from './validation'
import type { LoanFormErrors, LoanFormValues } from './validation'

const TERMS = [6, 12, 18, 24]
const MIN_AMOUNT = 15000
const MAX_AMOUNT = 600000
const STEP_AMOUNT = 1000

const termOptions = TERMS.map((term) => ({
  value: String(term),
  label: `${term} month`,
}))

const formatMoney = (value: number) => `${value.toLocaleString('ru-RU')} ₽`
const getFieldId = (name: keyof LoanFormValues) => `loan-form-${name}`
const getErrorId = (name: keyof LoanFormValues) => `loan-form-${name}-error`

const PASSPORT_LIMITS: Partial<Record<keyof LoanFormValues, number>> = {
  passportSeries: 4,
  passportNumber: 6,
}

const normalizeValue = (name: keyof LoanFormValues, value: string) => {
  const limit = PASSPORT_LIMITS[name]

  if (!limit) {
    return value
  }

  return value.replace(/\D/g, '').slice(0, limit)
}

export function LoanForm() {
  const [amount, setAmount] = useState(150000)
  const [values, setValues] = useState<LoanFormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<LoanFormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof LoanFormValues, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)

  const progress = ((amount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100
  const rangeStyle = { '--progress': `${progress}%` } as CSSProperties

  const updateError = (name: keyof LoanFormValues, error?: string) => {
    setErrors((current) => {
      const next = { ...current }

      if (error) {
        next[name] = error
      } else {
        delete next[name]
      }

      return next
    })
  }

  const handleChange = (name: keyof LoanFormValues, value: string) => {
    const normalizedValue = normalizeValue(name, value)
    const nextValues = { ...values, [name]: normalizedValue }
    setValues(nextValues)

    if (touched[name] || submitted) {
      updateError(name, validateField(name, nextValues))
    }
  }

  const handleBlur = (name: keyof LoanFormValues) => {
    setTouched((current) => ({ ...current, [name]: true }))
    updateError(name, validateField(name, values))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrors(validateForm(values))
    setSubmitted(true)
    setTouched((current) => {
      const next = { ...current }
      FIELD_NAMES.forEach((name) => {
        next[name] = true
      })
      return next
    })
  }

  const getStatus = (name: keyof LoanFormValues): FieldStatus => {
    if (errors[name]) {
      return 'error'
    }

    if (name === 'term') {
      return 'default'
    }

    if ((touched[name] || submitted) && values[name].trim() !== '') {
      return 'success'
    }

    return 'default'
  }

  const handleInputChange =
    (name: keyof LoanFormValues) => (event: ChangeEvent<HTMLInputElement>) => {
      handleChange(name, event.target.value)
    }

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    handleChange('term', event.target.value)
  }

  return (
    <form className="loan-form" id="apply" onSubmit={handleSubmit} noValidate>
      <div className="loan-form__top">
        <div className="loan-form__top-left">
          <div className="loan-form__head">
            <h2 className="loan-form__title">Customize your card</h2>
            <span className="loan-form__step">Step 1 of 5</span>
          </div>
          <div className="loan-form__amount">
            <p className="loan-form__label">Select amount</p>
            <p className="loan-form__amount-value">{amount.toLocaleString('ru-RU')}</p>
            <input
              className="loan-form__range"
              type="range"
              min={MIN_AMOUNT}
              max={MAX_AMOUNT}
              step={STEP_AMOUNT}
              value={amount}
              style={rangeStyle}
              aria-label="Select amount"
              onChange={(event) => setAmount(Number(event.target.value))}
            />
            <div className="loan-form__range-labels">
              <span>{MIN_AMOUNT.toLocaleString('ru-RU')}</span>
              <span>{MAX_AMOUNT.toLocaleString('ru-RU')}</span>
            </div>
          </div>
        </div>
        <div className="loan-form__chosen">
          <p className="loan-form__chosen-title">You have chosen the amount</p>
          <p className="loan-form__chosen-value">{formatMoney(amount)}</p>
        </div>
      </div>

      <div className="loan-form__contacts">
        <h3 className="loan-form__subtitle">Contact Information</h3>
        <div className="loan-form__grid">
          <div className="loan-form__field">
            <Label htmlFor={getFieldId('lastName')} required>
              Your last name
            </Label>
            <Input
              id={getFieldId('lastName')}
              name="lastName"
              value={values.lastName}
              placeholder="For Example Doe"
              status={getStatus('lastName')}
              required
              describedBy={errors.lastName ? getErrorId('lastName') : undefined}
              onChange={handleInputChange('lastName')}
              onBlur={() => handleBlur('lastName')}
            />
            {errors.lastName && (
              <p className="loan-form__error" id={getErrorId('lastName')}>
                {errors.lastName}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('firstName')} required>
              Your first name
            </Label>
            <Input
              id={getFieldId('firstName')}
              name="firstName"
              value={values.firstName}
              placeholder="For Example Jhon"
              status={getStatus('firstName')}
              required
              describedBy={errors.firstName ? getErrorId('firstName') : undefined}
              onChange={handleInputChange('firstName')}
              onBlur={() => handleBlur('firstName')}
            />
            {errors.firstName && (
              <p className="loan-form__error" id={getErrorId('firstName')}>
                {errors.firstName}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('middleName')}>Your patronymic</Label>
            <Input
              id={getFieldId('middleName')}
              name="middleName"
              value={values.middleName}
              placeholder="For Example Victorovich"
              status={getStatus('middleName')}
              describedBy={errors.middleName ? getErrorId('middleName') : undefined}
              onChange={handleInputChange('middleName')}
              onBlur={() => handleBlur('middleName')}
            />
            {errors.middleName && (
              <p className="loan-form__error" id={getErrorId('middleName')}>
                {errors.middleName}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('term')} required>
              Select term
            </Label>
            <Select
              id={getFieldId('term')}
              name="term"
              value={values.term}
              options={termOptions}
              required
              onChange={handleSelectChange}
              onBlur={() => handleBlur('term')}
            />
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('email')} required>
              Your email
            </Label>
            <Input
              id={getFieldId('email')}
              name="email"
              type="email"
              value={values.email}
              placeholder="test@gmail.com"
              status={getStatus('email')}
              inputMode="email"
              required
              describedBy={errors.email ? getErrorId('email') : undefined}
              onChange={handleInputChange('email')}
              onBlur={() => handleBlur('email')}
            />
            {errors.email && (
              <p className="loan-form__error" id={getErrorId('email')}>
                {errors.email}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('birthdate')} required>
              Your date of birth
            </Label>
            <DatePicker
              id={getFieldId('birthdate')}
              name="birthdate"
              value={values.birthdate}
              placeholder="Select Date and Time"
              status={getStatus('birthdate')}
              required
              describedBy={errors.birthdate ? getErrorId('birthdate') : undefined}
              onChange={(value) => handleChange('birthdate', value)}
              onBlur={() => handleBlur('birthdate')}
            />
            {errors.birthdate && (
              <p className="loan-form__error" id={getErrorId('birthdate')}>
                {errors.birthdate}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('passportSeries')} required>
              Your passport series
            </Label>
            <Input
              id={getFieldId('passportSeries')}
              name="passportSeries"
              value={values.passportSeries}
              placeholder="0000"
              status={getStatus('passportSeries')}
              inputMode="numeric"
              maxLength={4}
              required
              describedBy={errors.passportSeries ? getErrorId('passportSeries') : undefined}
              onChange={handleInputChange('passportSeries')}
              onBlur={() => handleBlur('passportSeries')}
            />
            {errors.passportSeries && (
              <p className="loan-form__error" id={getErrorId('passportSeries')}>
                {errors.passportSeries}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('passportNumber')} required>
              Your passport number
            </Label>
            <Input
              id={getFieldId('passportNumber')}
              name="passportNumber"
              value={values.passportNumber}
              placeholder="000000"
              status={getStatus('passportNumber')}
              inputMode="numeric"
              maxLength={6}
              required
              describedBy={errors.passportNumber ? getErrorId('passportNumber') : undefined}
              onChange={handleInputChange('passportNumber')}
              onBlur={() => handleBlur('passportNumber')}
            />
            {errors.passportNumber && (
              <p className="loan-form__error" id={getErrorId('passportNumber')}>
                {errors.passportNumber}
              </p>
            )}
          </div>
        </div>
      </div>

      <Button className="loan-form__submit" type="submit">
        Continue
      </Button>
    </form>
  )
}
