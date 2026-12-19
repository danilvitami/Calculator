import { createBrowserRouter, Navigate } from 'react-router-dom'
import { LoanPage } from './pages/LoanPage/LoanPage'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/loan" replace /> },
  { path: '/loan', element: <LoanPage /> },
  { path: '*', element: <Navigate to="/loan" replace /> },
])
