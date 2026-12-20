import { lazy, Suspense } from 'react'
import { Loader } from '@/shared/ui'

const LoanPage = lazy(() => import('@/pages/LoanPage'))

export function LoanRoute() {
  return (
    <Suspense fallback={<Loader />}>
      <LoanPage />
    </Suspense>
  )
}
