import { confirmDelete } from '../tasks.js'
import { getDueStatus, getStartStatus, isDueToday, isOverdue } from '../utils/taskDates'

/**
 * Returns the classes of the date pill, colored by urgency.
 * @param {*} task The task.
 * @returns The class names.
 */
function dateClassName(task, today) {
  if (isOverdue(task, today)) return 'task-date due-date'
  if (isDueToday(task, today)) return 'task-date today-date'

  return 'task-date'
}

/**
 * Represents a single task item in the task list. It displays the task's color, title, and due date (if available). 
 * When clicked, it triggers the `onOpen` callback with the task's ID.
 * @param {*} props The properties for the TaskItem component.
 * @param {Object} props.task The task object containing id, title, color, and dueDate.
 * @param {function} props.onOpen The callback function to call when the task item is clicked.
 * @param {string} props.activeId The currently opened task id.
 * @param {function} props.onComplete The callback function to call when the complete button is pressed.
 * @param {function} props.onReopen The callback function to call when a completed task is reopened.
 * @param {function} props.onEdit The callback function to edit the task.
 * @param {function} props.onDelete The callback function to call when the task is deleted.
 * @param {boolean} [props.showStartDate] Whether to show the start date.
 * @param {string} props.today Today's date in "YYYY-MM-DD" format.
 * @returns The task item element as a list item with buttons to open, complete or reopen, and delete the task.
 */
function TaskItem({ task, onOpen, activeId, onComplete, onReopen, onEdit, onDelete, showStartDate, today }) 
{
  // Determine the label to display for the task's date based on whether to show the start date or due date.
  const dateLabel = showStartDate
    ? getStartStatus(task, today)
    : !task.completed && task.dueDate
      ? getDueStatus(task, today)
      : null

  function handleDelete() {
    if (confirmDelete(task)) onDelete(task.id)
  }

  return (
    <li
      className={task.completed ? 'task-row completed' : 'task-row'}
      style={{
        '--task-color': task.color,
        viewTransitionName: activeId === task.id ? 'none' : `task-${task.id}`,
      }}
    >
      <button type="button" className="task-item" onClick={() => onOpen(task.id)}>
        {task.completed && (
          <svg
            className="task-complete-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 12 4 4 8-9" />
          </svg>
        )}
        <span className="task-title">{task.title}</span>
        {dateLabel && (
          <span className={dateClassName(task, today)}>{dateLabel}</span>
        )}
        {task.completed && <span className="task-completed">Completed</span>}
      </button>
      {/* Shown while the row is hovered or has keyboard focus. */}
      <div className="task-actions">
        {task.completed ? (
          <button
            type="button"
            className="task-action reopen"
            title="Undo completion"
            aria-label={`Undo completion of "${task.title}"`}
            onClick={() => onReopen(task.id)}
          >
            ↺
          </button>
        ) : (
          <button
            type="button"
            className="task-action complete"
            title="Mark as complete"
            aria-label={`Mark "${task.title}" as complete`}
            onClick={() => onComplete(task.id)}
          >
            ✓
          </button>
        )}
        <button
          type="button"
          className="task-action edit"
          title="Edit task"
          aria-label={`Edit "${task.title}"`}
          onClick={() => onEdit(task.id)}
        >
          ✎
        </button>
        <button
          type="button"
          className="task-action delete"
          title="Delete"
          aria-label={`Delete "${task.title}"`}
          onClick={handleDelete}
        >
          ✕
        </button>
      </div>
    </li>
  )
}

export default TaskItem
