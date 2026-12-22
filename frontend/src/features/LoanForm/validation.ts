export type LoanFormValues = {
  lastName: string
  firstName: string
  middleName: string
  term: string
  email: string
  birthdate: string
  passportSeries: string
  passportNumber: string
}

export type LoanFormErrors = Partial<Record<keyof LoanFormValues, string>>

export const FIELD_NAMES: Array<keyof LoanFormValues> = [
  'lastName',
  'firstName',
  'middleName',
  'term',
  'email',
  'birthdate',
  'passportSeries',
  'passportNumber',
]

export const INITIAL_VALUES: LoanFormValues = {
  lastName: '',
  firstName: '',
  middleName: '',
  term: '6',
  email: '',
  birthdate: '',
  passportSeries: '',
  passportNumber: '',
}

const NAME_PATTERN = /^[A-Za-zА-Яа-яЁё]+$/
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
    return 'Incorrect date of birth'
  }

  return undefined
}

export function validateField(
  name: keyof LoanFormValues,
  values: LoanFormValues,
): string | undefined {
  switch (name) {
    case 'lastName':
      return validateRequiredName(
        values.lastName,
        'Enter your last name',
        'The last name must contain only letters',
      )
    case 'firstName':
      return validateRequiredName(
        values.firstName,
        'Enter your first name',
        'The first name must contain only letters',
      )
    case 'middleName': {
      const trimmed = values.middleName.trim()

      if (!trimmed) {
        return undefined
      }

      if (!NAME_PATTERN.test(trimmed)) {
        return 'The patronymic must contain only letters'
      }

      return undefined
    }
    case 'term':
      return undefined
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
        return 'The series must be 6 digits'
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
