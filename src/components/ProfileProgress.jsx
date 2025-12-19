import { useState, useEffect, useRef } from 'react'
import AccordionGroup from './AccordionGroup'
import confetti from 'canvas-confetti'

const API_URL =
  'https://gist.githubusercontent.com/huvber/ba0d534f68e34f1be86d7fe7eff92c96/raw/98a91477905ea518222a6d88dd8b475328a632d3/mock-progress'

function ProfileProgress() {
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [overallProgress, setOverallProgress] = useState(0)
  const hasCelebrated = useRef(false)

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error('Network error')
        }
        const data = await response.json()

        // Calculate total sum of all task values
        const total = data.reduce(
          (sum, group) =>
            sum +
            group.tasks.reduce((inner, t) => inner + Number(t.value || 0), 0),
          0
        )

        // Normalize values to percentages
        const normalizedGroups = data.map((group) => ({
          name: group.name,
          tasks: group.tasks.map((task) => ({
            description: task.description,
            value: Number(task.value || 0),
            checked: Boolean(task.checked),
            normalised:
              total > 0 ? (Number(task.value || 0) * 100) / Number(total) : 0,
          })),
        }))

        setGroups(normalizedGroups)
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Calculate overall progress whenever groups change
  useEffect(() => {
    const totalNormalised = groups.reduce(
      (sum, group) =>
        sum +
        group.tasks.reduce(
          (inner, task) => inner + (task.checked ? task.normalised : 0),
          0
        ),
      0
    )

    const clamped = Math.max(0, Math.min(100, totalNormalised))
    const rounded = Math.round(clamped * 100) / 100
    setOverallProgress(rounded)

    // Trigger confetti when progress reaches 100%
    if (rounded >= 100 && !hasCelebrated.current && groups.length > 0) {
      hasCelebrated.current = true

      // Confetti from bottom left
      confetti({
        particleCount: 200,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 1 },
        colors: ['#02bc9c'],
        startVelocity: 60,
        gravity: 0.8,
        scalar: 1.2,
      })

      // Confetti from bottom right
      confetti({
        particleCount: 200,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 1 },
        colors: ['#02bc9c'],
        startVelocity: 60,
        gravity: 0.8,
        scalar: 1.2,
      })

      // Additional bursts for more coverage
      setTimeout(() => {
        confetti({
          particleCount: 150,
          angle: 90,
          spread: 80,
          origin: { x: 0.5, y: 1 },
          colors: ['#02bc9c'],
          startVelocity: 50,
          gravity: 0.8,
          scalar: 1.2,
        })
      }, 200)
    }

    // Reset celebration flag if progress drops below 100%
    if (rounded < 100) {
      hasCelebrated.current = false
    }
  }, [groups])

  const handleTaskToggle = (groupIndex, taskIndex) => {
    setGroups((prevGroups) => {
      const updated = [...prevGroups]
      updated[groupIndex] = {
        ...updated[groupIndex],
        tasks: [...updated[groupIndex].tasks],
      }
      updated[groupIndex].tasks[taskIndex] = {
        ...updated[groupIndex].tasks[taskIndex],
        checked: !updated[groupIndex].tasks[taskIndex].checked,
      }
      return updated
    })
  }

  if (loading) {
    return (
      <section className="card" aria-labelledby="profile-progress-title">
        <header className="card__header">
          <div>
            <h1 id="profile-progress-title" className="card__title">
              Lodgify Grouped Tasks
            </h1>
          </div>
        </header>
        <div className="accordions" aria-busy="true" aria-live="polite">
          <p className="card__status-text">Loading profile tasks…</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="card" aria-labelledby="profile-progress-title">
        <header className="card__header">
          <div>
            <h1 id="profile-progress-title" className="card__title">
              Lodgify Grouped Tasks
            </h1>
          </div>
        </header>
        <div className="accordions" aria-live="assertive">
          <p className="card__status-text" role="alert">
            Unable to load profile progress. Please try again later.
          </p>
        </div>
      </section>
    )
  }

  const progressPercentage = Math.round(overallProgress)

  return (
    <section className="card" aria-labelledby="profile-progress-title">
      <header className="card__header">
        <div>
          <h1 id="profile-progress-title" className="card__title">
            Lodgify Grouped Tasks
          </h1>
          <div
            className="progressbar"
            role="progressbar"
            aria-valuenow={overallProgress}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label={`Profile completion: ${progressPercentage}%`}
            aria-live="polite"
          >
            <div
              className="progress"
              style={{ width: `${overallProgress}%` }}
              aria-hidden="true"
            >
              <span className="progress__label" aria-hidden="true">
                {progressPercentage}%
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="accordions" aria-live="polite">
        {groups.map((group, groupIndex) => (
          <AccordionGroup
            key={groupIndex}
            group={group}
            groupIndex={groupIndex}
            onTaskToggle={handleTaskToggle}
          />
        ))}
      </div>
    </section>
  )
}

export default ProfileProgress
