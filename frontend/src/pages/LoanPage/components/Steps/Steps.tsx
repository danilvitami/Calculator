import { Divider } from '@/shared/ui'
import './Steps.scss'

const steps = [
  'Fill out an online application - you do not need to visit the bank',
  "Find out the bank's decision immediately after filling out the application",
  'The bank will deliver the card free of charge, wherever convenient, to your city',
]

export function Steps() {
  return (
    <section className="steps">
      <h2 className="steps__title">How to get a card</h2>
      <ol className="steps__list">
        {steps.map((step, index) => (
          <li className="steps__item" key={step}>
            <div className="steps__top">
              <span className="steps__number">{index + 1}</span>
              <Divider className="steps__line" />
            </div>
            <p className="steps__text">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
