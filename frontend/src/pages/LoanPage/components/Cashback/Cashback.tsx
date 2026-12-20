import './Cashback.scss'

const items = [
  { title: 'For food delivery, cafes and restaurants', value: '5%' },
  { title: 'In supermarkets with our subscription', value: '5%' },
  { title: "In clothing stores and children's goods", value: '2%' },
  { title: 'Other purchases and payment of services and fines', value: '1%' },
  { title: 'Shopping in online stores', value: 'up to 3%' },
  { title: 'Purchases from our partners', value: '30%' },
]

export function Cashback() {
  return (
    <section className="cashback">
      {items.map((item, index) => (
        <article
          className={`cashback__card cashback__card--${index % 2 === 0 ? 'light' : 'blue'}`}
          key={item.title}
        >
          <p className="cashback__title">{item.title}</p>
          <p className="cashback__value">{item.value}</p>
        </article>
      ))}
    </section>
  )
}
