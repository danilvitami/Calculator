import { Footer } from '@/widgets/Footer'
import { Header } from '@/widgets/Header'
import { LoanForm } from '@/features/LoanForm'
import { Hero } from './components/Hero'
import { Steps } from './components/Steps'
import { Tabs } from './components/Tabs'
import './LoanPage.scss'

export default function LoanPage() {
  return (
    <div className="loan-page">
      <Header />
      <main className="loan-page__main">
        <div className="loan-page__container">
          <Hero />
          <Tabs />
          <Steps />
          <LoanForm />
        </div>
      </main>
      <Footer />
    </div>
  )
}
