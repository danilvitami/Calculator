import { useState } from 'react'
import chevronIcon from '../../assets/chevron-down.svg'
import './LoanForm.scss'

const terms = [6, 12, 18, 24]
const MIN_AMOUNT = 15000
const MAX_AMOUNT = 600000
const STEP_AMOUNT = 1000

const formatMoney = (value: number) => `${value.toLocaleString('ru-RU')} ₽`

export function LoanForm() {
  const [amount, setAmount] = useState(150000)
  const progress = ((amount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100
  const rangeBackground = `linear-gradient(to right, #5b35d5 0%, #5b35d5 ${progress}%, #e6e6ec ${progress}%, #e6e6ec 100%)`

  return (
    <form className="loan-form" id="apply" onSubmit={(event) => event.preventDefault()} noValidate>
      <div className="loan-form__top">
        <div className="loan-form__top-left">
          <div className="loan-form__head">
            <h2 className="loan-form__title">Customize your card</h2>
            <span className="loan-form__step">Step 1 of 5</span>
          </div>
          <div className="loan-form__amount">
            <p className="loan-form__label">Select amount</p>
            <p className="loan-form__amount-value">{amount.toLocaleString('ru-RU')}</p>
            <input
              className="loan-form__range"
              type="range"
              min={MIN_AMOUNT}
              max={MAX_AMOUNT}
              step={STEP_AMOUNT}
              value={amount}
              style={{ background: rangeBackground }}
              aria-label="Select amount"
              onChange={(event) => setAmount(Number(event.target.value))}
            />
            <div className="loan-form__range-labels">
              <span>{MIN_AMOUNT.toLocaleString('ru-RU')}</span>
              <span>{MAX_AMOUNT.toLocaleString('ru-RU')}</span>
            </div>
          </div>
        </div>
        <div className="loan-form__chosen">
          <p className="loan-form__chosen-title">You have chosen the amount</p>
          <p className="loan-form__chosen-value">{formatMoney(amount)}</p>
        </div>
      </div>

      <div className="loan-form__contacts">
        <h3 className="loan-form__subtitle">Contact Information</h3>
        <div className="loan-form__grid">
          <label className="loan-form__field">
            <span className="loan-form__field-label">
              Your last name <span className="loan-form__required">*</span>
            </span>
            <span className="loan-form__control">
              <input
                className="loan-form__input"
                type="text"
                name="lastName"
                placeholder="For Example Doe"
              />
            </span>
          </label>

          <label className="loan-form__field">
            <span className="loan-form__field-label">
              Your first name <span className="loan-form__required">*</span>
            </span>
            <span className="loan-form__control">
              <input
                className="loan-form__input"
                type="text"
                name="firstName"
                placeholder="For Example Jhon"
              />
            </span>
          </label>

          <label className="loan-form__field">
            <span className="loan-form__field-label">Your patronymic</span>
            <span className="loan-form__control">
              <input
                className="loan-form__input"
                type="text"
                name="middleName"
                placeholder="For Example Victorovich"
              />
            </span>
          </label>

          <label className="loan-form__field">
            <span className="loan-form__field-label">
              Select term <span className="loan-form__required">*</span>
            </span>
            <span className="loan-form__control">
              <select className="loan-form__input loan-form__select" name="term" defaultValue={6}>
                {terms.map((term) => (
                  <option value={term} key={term}>
                    {term} month
                  </option>
                ))}
              </select>
              <img className="loan-form__select-icon" src={chevronIcon} alt="" />
            </span>
          </label>

          <label className="loan-form__field">
            <span className="loan-form__field-label">
              Your email <span className="loan-form__required">*</span>
            </span>
            <span className="loan-form__control">
              <input
                className="loan-form__input"
                type="email"
                name="email"
                placeholder="test@gmail.com"
              />
            </span>
          </label>

          <label className="loan-form__field">
            <span className="loan-form__field-label">
              Your date of birth <span className="loan-form__required">*</span>
            </span>
            <span className="loan-form__control">
              <input
                className="loan-form__input"
                type="text"
                name="birthdate"
                placeholder="Select Date and Time"
              />
            </span>
          </label>

          <label className="loan-form__field">
            <span className="loan-form__field-label">
              Your passport series <span className="loan-form__required">*</span>
            </span>
            <span className="loan-form__control">
              <input
                className="loan-form__input"
                type="text"
                name="passportSeries"
                inputMode="numeric"
                maxLength={4}
                placeholder="0000"
              />
            </span>
          </label>

          <label className="loan-form__field">
            <span className="loan-form__field-label">
              Your passport number <span className="loan-form__required">*</span>
            </span>
            <span className="loan-form__control">
              <input
                className="loan-form__input"
                type="text"
                name="passportNumber"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
              />
            </span>
          </label>
        </div>
      </div>

      <button className="loan-form__submit" type="submit">
        Continue
      </button>
    </form>
  )
}
