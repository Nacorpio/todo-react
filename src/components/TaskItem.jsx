import { getDueStatus, getStartStatus, isOverdue } from '../utils/taskDates'

/**
 * Represents a single task item in the task list. It displays the task's color, title, and due date (if available). 
 * When clicked, it triggers the `onOpen` callback with the task's ID.
 * @param {*} props The properties for the TaskItem component.
 * @param {Object} props.task The task object containing id, title, color, and dueDate.
 * @param {function} props.onOpen The callback function to call when the task item is clicked.
 * @param {boolean} [props.showStartDate] Whether to show the start date.
 * @returns The task item element as a list item containing a button.
 */
function TaskItem({ task, onOpen, showStartDate }) 
{
  // Determine the label to display for the task's date based on whether to show the start date or due date.
  const dateLabel = showStartDate
    ? getStartStatus(task)
    : !task.completed && task.dueDate
      ? getDueStatus(task)
      : null

  return (
    <li>
      <button type="button" className="task-item" onClick={() => onOpen(task.id)}>
        <span className="task-color" style={{ backgroundColor: task.color }} />
        <span className="task-title">{task.title}</span>
        {dateLabel && (
          <span className={isOverdue(task) ? 'task-date due-date' : 'task-date'}>{dateLabel}</span>
        )}
        {task.completed && <span className="task-completed">Completed</span>}
      </button>
    </li>
  )
}

export default TaskItem
