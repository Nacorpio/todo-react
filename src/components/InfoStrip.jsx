import { describeProgress, findNextDeadline } from '../tasks.js'
import { getDueStatus } from '../utils/taskDates.js'

/**
 * Writes a date out in words, for example "Thursday 3 December".
 * @param {string} dateString A date in "YYYY-MM-DD" format.
 * @returns The written date.
 */
function writeDate(dateString) {
  // The added time makes the date local instead of UTC.
  return new Date(`${dateString}T00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

/**
 * Shows today's date and the next deadline.
 * @param {*} props The props for the strip.
 * @param {Array} props.tasks All tasks.
 * @param {string} props.today Today's date in "YYYY-MM-DD" format.
 * @param {function} props.onOpen The callback function to call with the id of the next task.
 * @returns The information strip.
 */
function InfoStrip({ tasks, today, onOpen }) {
  const next = findNextDeadline(tasks, today)
  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <section className="info-strip" aria-label="Overview">
      <div>
        <p className="info-label">Today</p>
        <p>
          <time className="today-date-text" dateTime={today}>{writeDate(today)}</time>
        </p>
      </div>
      {tasks.length > 0 && (
        <div className="progress">
          <p className="info-label">{describeProgress(tasks)}</p>
          <progress value={completedCount} max={tasks.length} aria-label="Completed tasks" />
        </div>
      )}
      <div className="info-next">
        <p className="info-label">Next deadline</p>
        {next ? (
          <button type="button" className="next-task" onClick={() => onOpen(next.id)}>
            <span
              className="next-alert"
              style={{ backgroundColor: next.color }}
              aria-hidden="true"
            />
            <span className="next-title">{next.title}</span>
            <span className={next.dueDate === today ? 'next-due today' : 'next-due'}>{getDueStatus(next, today)}</span>
          </button>
        ) : (
          <p>No upcoming deadlines</p>
        )}
      </div>
    </section>
  )
}

export default InfoStrip
