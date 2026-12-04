import { groupTasks } from '../tasks.js'

function MetricIcon({ type }) {
  const icons = {
    active: <path d="M5 7h14M5 12h14M5 17h10" />,
    overdue: <><path d="M12 7v6" /><path d="M12 17h.01" /></>,
    today: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
    completed: <path d="m6 12 4 4 8-9" />,
  }

  return (
    <svg
      className="stat-icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  )
}

/**
 * Shows a concise summary of the task list.
 * @param {*} props The component props.
 * @param {Array} props.tasks All tasks.
 * @param {string} props.today Today's date in "YYYY-MM-DD" format.
 * @returns The task statistics section.
 */
function StatsStrip({ tasks, today }) {
  const groups = groupTasks(tasks, today)
  const stats = [
    { label: 'Active', value: tasks.length - groups.completed.length, icon: 'active', tone: 'active' },
    { label: 'Overdue', value: groups.overdue.length, icon: 'overdue', tone: 'overdue' },
    { label: 'Due today', value: groups.dueToday.length, icon: 'today', tone: 'today' },
    { label: 'Completed', value: groups.completed.length, icon: 'completed', tone: 'completed' },
  ]

  return (
    <section className="stats-strip" aria-label="Task statistics">
      <dl>
        {stats.map(({ label, value, icon, tone }) => (
          <div className={`stat stat-${tone}`} key={label}>
            <dt>
              <span className="stat-icon"><MetricIcon type={icon} /></span>
              <span className="stat-label">{label}</span>
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default StatsStrip
