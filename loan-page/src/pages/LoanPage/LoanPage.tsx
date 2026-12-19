import { Footer } from '../../components/Footer/Footer'
import { Header } from '../../components/Header/Header'
import { Hero } from '../../components/Hero/Hero'
import { LoanForm } from '../../components/LoanForm/LoanForm'
import { Steps } from '../../components/Steps/Steps'
import { Tabs } from '../../components/Tabs/Tabs'
import './LoanPage.scss'

export function LoanPage() {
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
