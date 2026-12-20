import { createBrowserRouter, Navigate } from 'react-router-dom'
import { LoanRoute } from './LoanRoute'
import { ROUTES } from './routes'

export const router = createBrowserRouter([
  { path: ROUTES.home, element: <Navigate to={ROUTES.loan} replace /> },
  { path: ROUTES.loan, element: <LoanRoute /> },
  { path: '*', element: <Navigate to={ROUTES.loan} replace /> },
])
