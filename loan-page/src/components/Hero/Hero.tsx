import cardCredit from '../../assets/card-credit.png'
import './Hero.scss'

const stats = [
  { value: 'Up to 160 days', label: 'No percent' },
  { value: 'Up to 600 000 ₽', label: 'Credit limit' },
  { value: '0 ₽', label: 'Card service is free' },
]

export function Hero() {
  return (
    <section className="hero" id="card">
      <div className="hero__content">
        <h1 className="hero__title">Platinum digital credit card</h1>
        <p className="hero__text">
          Our best credit card. Suitable for everyday spending and shopping.
          <br />
          Cash withdrawals and transfers without commission and interest.
        </p>
        <div className="hero__stats">
          {stats.map((stat) => (
            <div className="hero__stat" key={stat.label}>
              <strong className="hero__stat-value">{stat.value}</strong>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
        <a className="hero__button" href="#apply">
          Apply for card
        </a>
      </div>
      <img className="hero__card" src={cardCredit} alt="Platinum digital credit card" />
    </section>
  )
}
