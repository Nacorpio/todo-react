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
