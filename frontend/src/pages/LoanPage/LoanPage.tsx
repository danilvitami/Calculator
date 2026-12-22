import { LoanForm } from '@/features/LoanForm'
import { Hero } from './components/Hero'
import { Steps } from './components/Steps'
import { Tabs } from './components/Tabs'

export default function LoanPage() {
  return (
    <>
      <Hero />
      <Tabs />
      <Steps />
      <LoanForm />
    </>
  )
}
