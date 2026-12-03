
/**
 * Represents a single task item in the task list. It displays the task's color, title, and due date (if available). 
 * When clicked, it triggers the `onOpen` callback with the task's ID.
 * @param {*} props The properties for the TaskItem component.
 * @param {Object} props.task The task object containing id, title, color, and dueDate.
 * @param {function} props.onOpen The callback function to call when the task item is clicked.
 * @returns The task item element as a list item containing a button.
 */
function TaskItem({ task, onOpen }) {
  return (
    <li>
      <button type="button" className="task-item" onClick={() => onOpen(task.id)}>
        <span className="task-color" style={{ backgroundColor: task.color }} />
        <span className="task-title">{task.title}</span>
        {task.dueDate && <span className="task-date">{task.dueDate}</span>}
      </button>
    </li>
  )
}

export default TaskItem
