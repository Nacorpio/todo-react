import { getDueStatus, getStartStatus, isDueToday, isOverdue } from '../utils/taskDates'

/**
 * Returns the classes of the date pill, colored by urgency.
 * @param {*} task The task.
 * @returns The class names.
 */
function dateClassName(task) {
  if (isOverdue(task)) return 'task-date due-date'
  if (isDueToday(task)) return 'task-date today-date'

  return 'task-date'
}

/**
 * Represents a single task item in the task list. It displays the task's color, title, and due date (if available). 
 * When clicked, it triggers the `onOpen` callback with the task's ID.
 * @param {*} props The properties for the TaskItem component.
 * @param {Object} props.task The task object containing id, title, color, and dueDate.
 * @param {function} props.onOpen The callback function to call when the task item is clicked.
 * @param {function} props.onComplete The callback function to call when the checkbox is checked.
 * @param {boolean} [props.showStartDate] Whether to show the start date.
 * @returns The task item element as a list item containing a checkbox and a button.
 */
function TaskItem({ task, onOpen, onComplete, showStartDate }) 
{
  // Determine the label to display for the task's date based on whether to show the start date or due date.
  const dateLabel = showStartDate
    ? getStartStatus(task)
    : !task.completed && task.dueDate
      ? getDueStatus(task)
      : null

  return (
    <li className="task-row">
      <input
        type="checkbox"
        className="task-check"
        aria-label={`Mark "${task.title}" as complete`}
        checked={task.completed}
        disabled={task.completed}
        onChange={() => onComplete(task.id)}
      />
      <button
        type="button"
        className={task.completed ? 'task-item completed' : 'task-item'}
        style={{ '--task-color': task.color }}
        onClick={() => onOpen(task.id)}
      >
        <span className="task-title">{task.title}</span>
        {dateLabel && (
          <span className={dateClassName(task)}>{dateLabel}</span>
        )}
        {task.completed && <span className="task-completed">Completed</span>}
      </button>
    </li>
  )
}

export default TaskItem
