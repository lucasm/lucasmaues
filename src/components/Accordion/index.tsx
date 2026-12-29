import { IconMinus, IconPlus } from '@tabler/icons-react'
import { useState } from 'react'

interface AccordionProps {
  title: string
  children: React.ReactNode
}

const Accordion = ({ title, children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleAccordion = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div>
      <button
        aria-expanded={isOpen}
        aria-controls="accordion-content"
        onClick={toggleAccordion}
        style={{ display: 'flex', alignItems: 'center' }}>
        <span>{title}</span>
        <span style={{ marginLeft: 'auto' }}>
          {isOpen ? <IconMinus /> : <IconPlus />}
        </span>
      </button>
      <div
        id="accordion-content"
        role="region"
        style={{ display: isOpen ? 'block' : 'none' }}>
        {children}
      </div>
    </div>
  )
}

export default Accordion
