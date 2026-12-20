export const ROUTES = {
  home: '/',
  loan: '/loan',
} as const

export const HEADER_LINKS = [
  { label: 'Credit card', to: ROUTES.loan, active: true },
  { label: 'Product', to: ROUTES.loan, active: false },
  { label: 'Account', to: ROUTES.loan, active: false },
  { label: 'Resources', to: ROUTES.loan, active: false },
]

export const FOOTER_LINKS = [
  'About bank',
  'Ask a Question',
  'Quality of service',
  'Requisites',
  'Press center',
  'Bank career',
  'Investors',
  'Analytics',
  'Business and processes',
  'Compliance and business ethics',
]
