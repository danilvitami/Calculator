import { Controller, useForm } from 'react-hook-form'
import { Button, DatePicker, Input, Label, Select } from '@/shared/ui'
import type { FieldStatus } from '@/shared/ui'
import './LoanForm.scss'
import { AmountField } from './AmountField'
import { INITIAL_VALUES, TERMS, validateFieldRule } from './validation'
import type { LoanFormValues } from './validation'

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

  return (
    <form className="loan-form" id="apply" onSubmit={handleSubmit(() => undefined)} noValidate>
      <div className="loan-form__top">
        <div className="loan-form__top-left">
          <div className="loan-form__head">
            <h2 className="loan-form__title">Customize your card</h2>
            <span className="loan-form__step">Step 1 of 5</span>
          </div>
          <AmountField control={control} error={errors.amount?.message} />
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
            <Input
              control={control}
              id={getFieldId('lastName')}
              name="lastName"
              rules={{ validate: validateFieldRule('lastName') }}
              placeholder="For Example Doe"
              status={getStatus('lastName')}
              required
              describedBy={errors.lastName ? getErrorId('lastName') : undefined}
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
            <Input
              control={control}
              id={getFieldId('firstName')}
              name="firstName"
              rules={{ validate: validateFieldRule('firstName') }}
              placeholder="For Example Jhon"
              status={getStatus('firstName')}
              required
              describedBy={errors.firstName ? getErrorId('firstName') : undefined}
            />
            {errors.firstName && (
              <p className="loan-form__error" id={getErrorId('firstName')}>
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div className="loan-form__field">
            <Label htmlFor={getFieldId('middleName')}>Your patronymic</Label>
            <Input
              control={control}
              id={getFieldId('middleName')}
              name="middleName"
              rules={{ validate: validateFieldRule('middleName') }}
              placeholder="For Example Victorovich"
              status={getStatus('middleName')}
              describedBy={errors.middleName ? getErrorId('middleName') : undefined}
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
              rules={{ validate: validateFieldRule('term') }}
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
            <Input
              control={control}
              id={getFieldId('email')}
              name="email"
              rules={{ validate: validateFieldRule('email') }}
              type="email"
              placeholder="test@gmail.com"
              status={getStatus('email')}
              inputMode="email"
              required
              describedBy={errors.email ? getErrorId('email') : undefined}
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
              rules={{ validate: validateFieldRule('birthdate') }}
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
            <Input
              control={control}
              id={getFieldId('passportSeries')}
              name="passportSeries"
              rules={{ validate: validateFieldRule('passportSeries') }}
              placeholder="0000"
              status={getStatus('passportSeries')}
              inputMode="numeric"
              maxLength={4}
              required
              normalize={(value) => normalizeValue('passportSeries', value)}
              describedBy={errors.passportSeries ? getErrorId('passportSeries') : undefined}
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
            <Input
              control={control}
              id={getFieldId('passportNumber')}
              name="passportNumber"
              rules={{ validate: validateFieldRule('passportNumber') }}
              placeholder="000000"
              status={getStatus('passportNumber')}
              inputMode="numeric"
              maxLength={6}
              required
              normalize={(value) => normalizeValue('passportNumber', value)}
              describedBy={errors.passportNumber ? getErrorId('passportNumber') : undefined}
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
