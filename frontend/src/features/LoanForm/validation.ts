export type LoanFormValues = {
  amount: string
  term: string
  lastName: string
  firstName: string
  middleName: string
  email: string
  birthdate: string
  passportSeries: string
  passportNumber: string
}

export type LoanFormErrors = Partial<Record<keyof LoanFormValues, string>>

export const MIN_AMOUNT = 150000
export const MAX_AMOUNT = 600000
export const TERMS = [6, 12, 18, 24]
export const TERM_VALUES = TERMS.map(String)

export const FIELD_NAMES: Array<keyof LoanFormValues> = [
  'amount',
  'term',
  'lastName',
  'firstName',
  'middleName',
  'email',
  'birthdate',
  'passportSeries',
  'passportNumber',
]

export const INITIAL_VALUES: LoanFormValues = {
  amount: String(MIN_AMOUNT),
  term: '6',
  lastName: '',
  firstName: '',
  middleName: '',
  email: '',
  birthdate: '',
  passportSeries: '',
  passportNumber: '',
}

const NAME_PATTERN = /^[A-Za-z]+$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateRequiredName(
  value: string,
  requiredMessage: string,
  invalidMessage: string,
): string | undefined {
  const trimmed = value.trim()

  if (!trimmed) {
    return requiredMessage
  }

  if (!NAME_PATTERN.test(trimmed)) {
    return invalidMessage
  }

  return undefined
}

function validateBirthdate(value: string): string | undefined {
  const trimmed = value.trim()

  if (!trimmed) {
    return 'Enter your date of birth'
  }

  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(trimmed)

  if (!match) {
    return 'Incorrect date of birth'
  }

  const day = Number(match[1])
  const month = Number(match[2])
  const year = Number(match[3])
  const date = new Date(year, month - 1, day)

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return 'Incorrect date of birth'
  }

  const today = new Date()
  let age = today.getFullYear() - year
  const currentMonth = today.getMonth() + 1
  const currentDay = today.getDate()

  if (currentMonth < month || (currentMonth === month && currentDay < day)) {
    age -= 1
  }

  if (age < 18) {
    return 'You must be at least 18 years old'
  }

  return undefined
}

function validateAmount(value: string): string | undefined {
  const trimmed = value.trim()

  if (!trimmed) {
    return 'Enter the loan amount'
  }

  const amount = Number(trimmed)

  if (!Number.isFinite(amount) || amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
    return 'Amount must be between 150 000 and 600 000'
  }

  return undefined
}

export function validateField(
  name: keyof LoanFormValues,
  values: LoanFormValues,
): string | undefined {
  switch (name) {
    case 'amount':
      return validateAmount(values.amount)
    case 'term':
      return TERM_VALUES.includes(values.term) ? undefined : 'Select a term'
    case 'lastName':
      return validateRequiredName(
        values.lastName,
        'Enter your last name',
        'The last name must contain only Latin letters',
      )
    case 'firstName':
      return validateRequiredName(
        values.firstName,
        'Enter your first name',
        'The first name must contain only Latin letters',
      )
    case 'middleName': {
      const trimmed = values.middleName.trim()

      if (!trimmed) {
        return undefined
      }

      if (!NAME_PATTERN.test(trimmed)) {
        return 'The patronymic must contain only Latin letters'
      }

      return undefined
    }
    case 'email': {
      const trimmed = values.email.trim()

      if (!trimmed) {
        return 'Enter your email'
      }

      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Incorrect email address'
      }

      return undefined
    }
    case 'birthdate':
      return validateBirthdate(values.birthdate)
    case 'passportSeries': {
      const trimmed = values.passportSeries.trim()

      if (!trimmed) {
        return 'Enter your passport series'
      }

      if (!/^\d{4}$/.test(trimmed)) {
        return 'The series must be 4 digits'
      }

      return undefined
    }
    case 'passportNumber': {
      const trimmed = values.passportNumber.trim()

      if (!trimmed) {
        return 'Enter your passport number'
      }

      if (!/^\d{6}$/.test(trimmed)) {
        return 'The number must be 6 digits'
      }

      return undefined
    }
  }
}

export function validateForm(values: LoanFormValues): LoanFormErrors {
  const errors: LoanFormErrors = {}

  FIELD_NAMES.forEach((name) => {
    const error = validateField(name, values)

    if (error) {
      errors[name] = error
    }
  })

  return errors
}

export const validateFieldRule =
  (name: keyof LoanFormValues) => (value: string, formValues: LoanFormValues) => {
    const formValuesWithValue = { ...formValues, [name]: value }
    return validateField(name, formValuesWithValue) ?? true
  }
