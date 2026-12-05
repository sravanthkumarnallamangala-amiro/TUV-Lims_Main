import { useState } from 'react'
import { Icon } from '../brand/Icon'

export type FaqItem = {
  question: string
  answer: string
  category?: string
}

type FaqAccordionProps = {
  items: FaqItem[]
  defaultOpenIndex?: number
  className?: string
}

export function FaqAccordion({ items, defaultOpenIndex = 0, className = '' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className={['faq-accordion', className].filter(Boolean).join(' ')}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`
        const headerId = `faq-header-${index}`

        return (
          <div
            className={['faq-accordion__item', isOpen ? 'faq-accordion__item--open' : ''].filter(Boolean).join(' ')}
            key={item.question}
          >
            <button
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="faq-accordion__trigger"
              id={headerId}
              onClick={() => toggle(index)}
              type="button"
            >
              <span className="faq-accordion__question">{item.question}</span>
              <span className="faq-accordion__icon" aria-hidden="true">
                <Icon name="arrow" />
              </span>
            </button>
            <div
              aria-labelledby={headerId}
              className="faq-accordion__content"
              id={panelId}
              role="region"
              hidden={!isOpen}
            >
              <p className="faq-accordion__answer">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

