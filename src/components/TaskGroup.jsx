import TaskItem from './TaskItem.jsx'

function GroupIcon({ title, tone }) {
  let shape

  if (tone === 'overdue') {
    shape = <><path d="M12 7v6" /><path d="M12 17h.01" /></>
  } else if (tone === 'today') {
    shape = <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>
  } else if (title === 'Upcoming') {
    shape = <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>
  } else {
    shape = <><path d="M6 8h12" /><path d="M6 12h9" /><path d="M6 16h6" /></>
  }

  return (
    <svg
      className="task-group-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape}
    </svg>
  )
}

/**
 * Represents a group of tasks: an optional title and a list of tasks.
 * @param {*} props The properties for the TaskGroup component.
 * @param {string} [props.title] The title of the task group.
 * @param {string} [props.tone] Colors the title: 'overdue' or 'today'.
 * @param {Array} props.tasks The array of tasks to display in the group.
 * @param {function} props.onOpen The callback function to call when a task is opened.
 * @param {string} props.activeId The currently opened task id.
 * @param {function} props.onComplete The callback function to call when a task is completed from the list.
 * @param {function} props.onReopen The callback function to call when a completed task is reopened.
 * @param {function} props.onEdit The callback function to edit a task.
 * @param {function} props.onDelete The callback function to call when a task is deleted from the list.
 * @param {boolean} [props.showStartDate=false] Whether to show the start date for tasks in the group.
 * @param {string} props.today Today's date in "YYYY-MM-DD" format.
 * @returns The group, or nothing when it has no tasks.
 */
function TaskGroup({ title, tone, tasks, onOpen, activeId, onComplete, onReopen, onEdit, onDelete, showStartDate = false, today }) 
{
  // Empty groups are not shown.
  if (tasks.length === 0) return null

  return (
    <section className={`${tone ? `task-group ${tone}` : 'task-group'}${title ? '' : ' ungrouped'}`}>
      {title && (
        <header className="task-group-heading">
          <h2>
            <GroupIcon title={title} tone={tone} />
            {title} <span className="count">{tasks.length}</span>
          </h2>
        </header>
      )}
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onOpen={onOpen}
            activeId={activeId}
            onComplete={onComplete}
            onReopen={onReopen}
            onEdit={onEdit}
            onDelete={onDelete}
            showStartDate={showStartDate}
            today={today}
          />
        ))}
      </ul>
    </section>
  )
}

export default TaskGroup
