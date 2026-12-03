import TaskItem from './TaskItem.jsx'

function TaskGroup({ title, tasks, emptyMessage, onOpen, collapsible = false }) {
  const content =
    tasks.length === 0 ? (
      <p className="empty">{emptyMessage}</p>
    ) : (
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onOpen={onOpen} />
        ))}
      </ul>
    )

  if (collapsible) {
    return (
      <details className="task-group">
        <summary>
          {title} ({tasks.length})
        </summary>
        {content}
      </details>
    )
  }

  return (
    <section className="task-group">
      <h2>
        {title} ({tasks.length})
      </h2>
      {content}
    </section>
  )
}

export default TaskGroup
