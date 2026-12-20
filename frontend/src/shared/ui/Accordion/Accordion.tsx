import chevronIcon from '@/shared/assets/icons/chevron-down.svg'
import './Accordion.scss'

export type AccordionItem = {
  id: string
  question: string
  answer: string
}

type AccordionProps = {
  items: AccordionItem[]
  openId: string | null
  onToggle: (id: string) => void
}

export function Accordion({ items, openId, onToggle }: AccordionProps) {
  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = item.id === openId
        const buttonId = `${item.id}-button`
        const panelId = `${item.id}-panel`

        return (
          <div className={`accordion__item${isOpen ? ' accordion__item--open' : ''}`} key={item.id}>
            <button
              className="accordion__question"
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => onToggle(item.id)}
            >
              <span className="accordion__question-text">{item.question}</span>
              <img className="accordion__icon" src={chevronIcon} alt="" aria-hidden="true" />
            </button>
            <div
              className="accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
            >
              <p className="accordion__answer">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
