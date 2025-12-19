import { useState } from 'react'
import TaskList from './TaskList'
import uxBookingComplete from '../ux_booking-complete.svg'
import uxBookingInProgress from '../ux_booking-in-progress.svg'
import uxChevron from '../ux_chevron.svg'

function AccordionGroup({ group, groupIndex, onTaskToggle }) {
  const [isOpen, setIsOpen] = useState(groupIndex === 0)

  const remainingTasks = group.tasks.filter((t) => !t.checked).length
  const isCompleted = remainingTasks === 0
  const panelId = `panel-${groupIndex}`
  const buttonId = `group-${groupIndex}`

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleToggle()
    }
  }

  return (
    <article
      className={`accordion ${isCompleted ? 'accordion--completed' : ''}`}
    >
      <button
        type="button"
        className="accordion__header"
        aria-expanded={isOpen}
        aria-controls={panelId}
        id={buttonId}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
      >
        <div className="accordion__title-wrapper">
          <img
            src={isCompleted ? uxBookingComplete : uxBookingInProgress}
            alt=""
            className="accordion__icon"
            aria-hidden="true"
          />
          <span className="accordion__title">{group.name}</span>
        </div>
        <div className="accordion__controls">
          <span className="accordion__toggle-text" aria-hidden="true">
            {isOpen ? 'Hide' : 'Show'}
          </span>
          <div className="accordion__chevron-wrapper" aria-hidden="true">
            <img
              src={uxChevron}
              alt=""
              className={`accordion__chevron-icon ${
                isOpen ? 'accordion__chevron-icon--open' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </div>
      </button>

      <div
        className={`accordion__panel ${isOpen ? 'accordion__panel--open' : ''}`}
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
      >
        <TaskList
          tasks={group.tasks}
          groupIndex={groupIndex}
          onTaskToggle={onTaskToggle}
        />
      </div>
    </article>
  )
}

export default AccordionGroup
