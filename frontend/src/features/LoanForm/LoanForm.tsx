import type { CSSProperties } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Button, DatePicker, Input, Label, Select } from '@/shared/ui'
import type { FieldStatus } from '@/shared/ui'
import './LoanForm.scss'
import { INITIAL_VALUES, MAX_AMOUNT, MIN_AMOUNT, TERMS, validateField } from './validation'
import type { LoanFormValues } from './validation'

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

const getSliderValue = (value: string) => {
  const numericValue = Number(value)

  if (value.trim() === '' || !Number.isFinite(numericValue)) {
    return MIN_AMOUNT
  }

  return Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, numericValue))
}

export function LoanForm() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, touchedFields, isSubmitted },
  } = useForm<LoanFormValues>({
    defaultValues: INITIAL_VALUES,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  const values = watch()
  const sliderValue = getSliderValue(values.amount)
  const progress = ((sliderValue - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100
  const rangeStyle = { '--progress': `${progress}%` } as CSSProperties
  const amountNumber = Number(values.amount)
  const chosenAmount =
    values.amount.trim() !== '' && Number.isFinite(amountNumber) ? amountNumber : 0

  const getStatus = (name: keyof LoanFormValues): FieldStatus => {
    if (errors[name]) {
      return 'error'
    }

    if (name === 'term' || name === 'amount') {
      return 'default'
    }

    if ((touchedFields[name] || isSubmitted) && values[name].trim() !== '') {
      return 'success'
    }

    return 'default'
  }

  const validate = (name: keyof LoanFormValues) => (value: string, formValues: LoanFormValues) => {
    const formValuesWithValue = { ...formValues, [name]: value }
    return validateField(name, formValuesWithValue) ?? true
  }

  return (
    <form className="loan-form" id="apply" onSubmit={handleSubmit(() => undefined)} noValidate>
      <div className="loan-form__top">
        <div className="loan-form__top-left">
          <div className="loan-form__head">
            <h2 className="loan-form__title">Customize your card</h2>
            <span className="loan-form__step">Step 1 of 5</span>
          </div>
          <div className={`loan-form__amount${errors.amount ? ' loan-form__amount--error' : ''}`}>
            <Controller
              control={control}
              name="amount"
              rules={{ validate: validate('amount') }}
              render={({ field }) => (
                <>
                  <p className="loan-form__label">Select amount</p>
                  <input
                    ref={field.ref}
                    id={getFieldId('amount')}
                    className="loan-form__amount-input"
                    type="number"
                    name={field.name}
                    value={field.value}
                    min={MIN_AMOUNT}
                    max={MAX_AMOUNT}
                    step={STEP_AMOUNT}
                    inputMode="numeric"
                    aria-label="Select amount"
                    aria-invalid={Boolean(errors.amount)}
                    aria-describedby={errors.amount ? getErrorId('amount') : undefined}
                    onChange={(event) => field.onChange(event.target.value)}
                    onBlur={field.onBlur}
                  />
                  {errors.amount && (
                    <p
                      className="loan-form__error loan-form__amount-error"
                      id={getErrorId('amount')}
                    >
                      {errors.amount.message}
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
              )}
            />
          </div>
        </div>
        <div className="loan-form__chosen">
          <p className="loan-form__chosen-title">You have chosen the amount</p>
          <p className="loan-form__chosen-value">{formatMoney(chosenAmount)}</p>
        </div>
      </div>

      <div className="loan-form__contacts">
        <h3 className="loan-form__subtitle">Contact Information</h3>
        <div className="loan-form__grid">
          <div className="loan-form__field">
            <Label htmlFor={getFieldId('lastName')} required>
              Your last name
            </Label>
            <Controller
              control={control}
              name="lastName"
              rules={{ validate: validate('lastName') }}
              render={({ field }) => (
                <Input
                  id={getFieldId('lastName')}
                  name={field.name}
                  value={field.value}
                  placeholder="For Example Doe"
                  status={getStatus('lastName')}
                  required
                  inputRef={field.ref}
                  describedBy={errors.lastName ? getErrorId('lastName') : undefined}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.lastName && (
              <p className="loan-form__error" id={getErrorId('lastName')}>
                {errors.lastName.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('firstName')} required>
              Your first name
            </Label>
            <Controller
              control={control}
              name="firstName"
              rules={{ validate: validate('firstName') }}
              render={({ field }) => (
                <Input
                  id={getFieldId('firstName')}
                  name={field.name}
                  value={field.value}
                  placeholder="For Example Jhon"
                  status={getStatus('firstName')}
                  required
                  inputRef={field.ref}
                  describedBy={errors.firstName ? getErrorId('firstName') : undefined}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.firstName && (
              <p className="loan-form__error" id={getErrorId('firstName')}>
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('middleName')}>Your patronymic</Label>
            <Controller
              control={control}
              name="middleName"
              rules={{ validate: validate('middleName') }}
              render={({ field }) => (
                <Input
                  id={getFieldId('middleName')}
                  name={field.name}
                  value={field.value}
                  placeholder="For Example Victorovich"
                  status={getStatus('middleName')}
                  inputRef={field.ref}
                  describedBy={errors.middleName ? getErrorId('middleName') : undefined}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.middleName && (
              <p className="loan-form__error" id={getErrorId('middleName')}>
                {errors.middleName.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('term')} required>
              Select term
            </Label>
            <Controller
              control={control}
              name="term"
              rules={{ validate: validate('term') }}
              render={({ field }) => (
                <Select
                  id={getFieldId('term')}
                  name={field.name}
                  value={field.value}
                  options={termOptions}
                  required
                  selectRef={field.ref}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.term && (
              <p className="loan-form__error" id={getErrorId('term')}>
                {errors.term.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('email')} required>
              Your email
            </Label>
            <Controller
              control={control}
              name="email"
              rules={{ validate: validate('email') }}
              render={({ field }) => (
                <Input
                  id={getFieldId('email')}
                  name={field.name}
                  type="email"
                  value={field.value}
                  placeholder="test@gmail.com"
                  status={getStatus('email')}
                  inputMode="email"
                  required
                  inputRef={field.ref}
                  describedBy={errors.email ? getErrorId('email') : undefined}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.email && (
              <p className="loan-form__error" id={getErrorId('email')}>
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('birthdate')} required>
              Your date of birth
            </Label>
            <Controller
              control={control}
              name="birthdate"
              rules={{ validate: validate('birthdate') }}
              render={({ field }) => (
                <DatePicker
                  id={getFieldId('birthdate')}
                  name={field.name}
                  value={field.value}
                  placeholder="Select Date and Time"
                  status={getStatus('birthdate')}
                  required
                  inputRef={field.ref}
                  describedBy={errors.birthdate ? getErrorId('birthdate') : undefined}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.birthdate && (
              <p className="loan-form__error" id={getErrorId('birthdate')}>
                {errors.birthdate.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('passportSeries')} required>
              Your passport series
            </Label>
            <Controller
              control={control}
              name="passportSeries"
              rules={{ validate: validate('passportSeries') }}
              render={({ field }) => (
                <Input
                  id={getFieldId('passportSeries')}
                  name={field.name}
                  value={field.value}
                  placeholder="0000"
                  status={getStatus('passportSeries')}
                  inputMode="numeric"
                  maxLength={4}
                  required
                  inputRef={field.ref}
                  describedBy={errors.passportSeries ? getErrorId('passportSeries') : undefined}
                  onChange={(event) =>
                    field.onChange(normalizeValue('passportSeries', event.target.value))
                  }
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.passportSeries && (
              <p className="loan-form__error" id={getErrorId('passportSeries')}>
                {errors.passportSeries.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('passportNumber')} required>
              Your passport number
            </Label>
            <Controller
              control={control}
              name="passportNumber"
              rules={{ validate: validate('passportNumber') }}
              render={({ field }) => (
                <Input
                  id={getFieldId('passportNumber')}
                  name={field.name}
                  value={field.value}
                  placeholder="000000"
                  status={getStatus('passportNumber')}
                  inputMode="numeric"
                  maxLength={6}
                  required
                  inputRef={field.ref}
                  describedBy={errors.passportNumber ? getErrorId('passportNumber') : undefined}
                  onChange={(event) =>
                    field.onChange(normalizeValue('passportNumber', event.target.value))
                  }
                  onBlur={field.onBlur}
                />
              )}
            />
            {errors.passportNumber && (
              <p className="loan-form__error" id={getErrorId('passportNumber')}>
                {errors.passportNumber.message}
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
