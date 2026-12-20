import './Rates.scss'

const rows = [
  { name: 'Card currency', value: 'Rubles, dollars, euro' },
  { name: 'Interest free period', value: '0% up to 160 days' },
  { name: 'Payment system', value: 'Mastercard, Visa' },
  { name: 'Maximum credit limit on the card', value: '600 000 ₽' },
  {
    name: 'Replenishment and withdrawal',
    value: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
  },
  { name: 'Max cashback per month', value: '15 000 ₽' },
  {
    name: 'Transaction Alert',
    value:
      '60 ₽ — SMS or push notifications\n0 ₽ — card statement, information about transactions in the online bank',
  },
]

export function Rates() {
  return (
    <section className="rates">
      <table className="rates__table">
        <tbody>
          {rows.map((row) => (
            <tr className="rates__row" key={row.name}>
              <th className="rates__name" scope="row">
                {row.name}
              </th>
              <td className="rates__value">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
