import { useState } from 'react'
import { AboutCard } from '../AboutCard'
import { Cashback } from '../Cashback'
import { Faq } from '../Faq'
import { Rates } from '../Rates'
import './Tabs.scss'

const tabs = ['About card', 'Rates and conditions', 'Cashback', 'FAQ']

export function Tabs() {
  const [active, setActive] = useState('About card')

  return (
    <section className="tabs">
      <div className="tabs__nav" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={tab === active}
            className={`tabs__item${tab === active ? ' tabs__item--active' : ''}`}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {active === 'About card' && <AboutCard />}
      {active === 'Rates and conditions' && <Rates />}
      {active === 'Cashback' && <Cashback />}
      {active === 'FAQ' && <Faq />}
    </section>
  )
}
