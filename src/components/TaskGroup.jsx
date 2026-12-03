import TaskItem from './TaskItem.jsx'

/**
 * Represents a group of tasks: an optional title and a list of tasks.
 * @param {*} props The properties for the TaskGroup component.
 * @param {string} [props.title] The title of the task group.
 * @param {string} [props.tone] Colors the title: 'overdue' or 'today'.
 * @param {Array} props.tasks The array of tasks to display in the group.
 * @param {function} props.onOpen The callback function to call when a task is opened.
 * @param {function} props.onComplete The callback function to call when a task is completed from the list.
 * @param {function} props.onReopen The callback function to call when a completed task is reopened.
 * @param {function} props.onDelete The callback function to call when a task is deleted from the list.
 * @param {boolean} [props.showStartDate=false] Whether to show the start date for tasks in the group.
 * @param {string} props.today Today's date in "YYYY-MM-DD" format.
 * @returns The group, or nothing when it has no tasks.
 */
function TaskGroup({ title, tone, tasks, onOpen, onComplete, onReopen, onDelete, showStartDate = false, today }) 
{
  // Empty groups are not shown.
  if (tasks.length === 0) return null

  return (
    <section className={tone ? `task-group ${tone}` : 'task-group'}>
      {title && (
        <h2>
          {title} <span className="count">{tasks.length}</span>
        </h2>
      )}
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onOpen={onOpen}
            onComplete={onComplete}
            onReopen={onReopen}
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
