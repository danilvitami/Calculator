import bagIcon from '@/shared/assets/icons/bag.svg'
import calendarIcon from '@/shared/assets/icons/calendar.svg'
import clockIcon from '@/shared/assets/icons/clock.svg'
import creditCardIcon from '@/shared/assets/icons/credit-card.svg'
import moneyIcon from '@/shared/assets/icons/money.svg'
import './AboutCard.scss'

const cards = [
  {
    icon: moneyIcon,
    title: 'Up to 50 000 ₽',
    text: 'Cash and transfers without commission and percent',
  },
  {
    icon: calendarIcon,
    title: 'Up to 160 days',
    text: 'Without percent on the loan',
  },
  {
    icon: clockIcon,
    title: 'Free delivery',
    text: 'We will deliver your card by courier at a convenient place and time for you',
  },
  {
    icon: bagIcon,
    title: 'Up to 12 months',
    text: 'No percent. For equipment, clothes and other purchases in installments',
  },
  {
    icon: creditCardIcon,
    title: 'Convenient deposit and withdrawal',
    text: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
  },
]

export function AboutCard() {
  return (
    <section className="about-card">
      {cards.map((card, index) => (
        <article
          className={`about-card__card about-card__card--${index % 2 === 0 ? 'light' : 'blue'}`}
          key={card.title}
        >
          <img className="about-card__icon" src={card.icon} alt="" aria-hidden="true" />
          <h3 className="about-card__title">{card.title}</h3>
          <p className="about-card__text">{card.text}</p>
        </article>
      ))}
    </section>
  )
}
