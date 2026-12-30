import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AboutCard } from '../AboutCard'
import { Cashback } from '../Cashback'
import { Faq } from '../Faq'
import { Rates } from '../Rates'
import './Tabs.scss'

const tabs = ['About card', 'Rates and conditions', 'Cashback', 'FAQ']

export const Tabs = () => {
  const [active, setActive] = useState(tabs[0])
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const activeIndex = tabs.indexOf(active)

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return
    }

    event.preventDefault()

    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (index + direction + tabs.length) % tabs.length

    setActive(tabs[nextIndex])
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section className="tabs">
      <div className="tabs__nav" role="tablist" aria-label="Credit card information">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            id={`tabs-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={tab === active}
            aria-controls={`tabs-panel-${index}`}
            tabIndex={tab === active ? 0 : -1}
            className={`tabs__item${tab === active ? ' tabs__item--active' : ''}`}
            onClick={() => setActive(tab)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div
        className="tabs__panel"
        id={`tabs-panel-${activeIndex}`}
        role="tabpanel"
        aria-labelledby={`tabs-tab-${activeIndex}`}
      >
        {active === 'About card' && <AboutCard />}
        {active === 'Rates and conditions' && <Rates />}
        {active === 'Cashback' && <Cashback />}
        {active === 'FAQ' && <Faq />}
      </div>
    </section>
  )
}
