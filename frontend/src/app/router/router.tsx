import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Loader } from '@/shared/ui'
import { Layout } from '../layout'
import { ROUTES } from './routes'

export const router = createBrowserRouter([
  {
    Component: Layout,
    HydrateFallback: Loader,
    children: [
      { index: true, element: <Navigate to={ROUTES.loan} replace /> },
      {
        path: ROUTES.loan,
        lazy: {
          Component: () => import('@/pages/LoanPage').then((module) => module.default),
        },
      },
      { path: '*', element: <Navigate to={ROUTES.loan} replace /> },
    ],
  },
])
