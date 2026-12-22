import cardCredit from '@/shared/assets/images/card-credit.png'
import { Button, Tooltip } from '@/shared/ui'
import './Hero.scss'

const stats = [
  {
    value: 'Up to 160 days',
    label: 'No percent',
    tooltip: 'When repaying the full debt up to 160 days.',
  },
  {
    value: 'Up to 600 000 ₽',
    label: 'Credit limit',
    tooltip: 'Over the limit willaccrue percent',
  },
  {
    value: '0 ₽',
    label: 'Card service is free',
    tooltip: 'Promotion valid until December 31, 2022.',
  },
]

export function Hero() {
  return (
    <section className="hero" id="card">
      <div className="hero__content">
        <h1 className="hero__title">Platinum digital credit card</h1>
        <p className="hero__text">
          Our best credit card. Suitable for everyday spending and shopping. <br />
          Cash withdrawals and transfers without commission and interest.
        </p>
        <div className="hero__stats">
          {stats.map((stat) => (
            <Tooltip className="hero__stat" text={stat.tooltip} key={stat.label}>
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </Tooltip>
          ))}
        </div>
        <Button className="hero__button" href="#apply">
          Apply for card
        </Button>
      </div>
      <img className="hero__card" src={cardCredit} alt="Platinum digital credit card" />
    </section>
  )
}
