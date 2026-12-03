import TaskItem from './TaskItem.jsx'

/**
 * Represents a group of tasks, displaying a title and a list of tasks. If the group is collapsible, it can be expanded or collapsed.
 * @param {*} props The properties for the TaskGroup component.
 * @param {string} props.title The title of the task group.
 * @param {Array} props.tasks The array of tasks to display in the group.
 * @param {string} props.emptyMessage The message to display when there are no tasks in the group.
 * @param {function} props.onOpen The callback function to call when a task is opened.
 * @param {boolean} [props.showStartDate=false] Whether to show the start date for tasks in the group.
 * @param {boolean} [props.collapsible=false] Whether the task group is collapsible or not.
 * @returns 
 */
function TaskGroup({ title, tasks, emptyMessage, onOpen, showStartDate = false, collapsible = false }) 
{
  /*
    * If there are no tasks in the group, display the empty message.
    * Otherwise, display the list of tasks using the TaskItem component.
  */
  const content =
    tasks.length === 0 ? (
      <p className="empty">{emptyMessage}</p>
    ) : (
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onOpen={onOpen} showStartDate={showStartDate} />
        ))}
      </ul>
    )

  /*
    * If the task group is collapsible, render it as a <details> element 
    * with a <summary> that can be clicked to expand or collapse the group.
  */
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

  /*
    * If the task group is not collapsible, render it as a <section> element
    * with a <h2> title and the list of tasks or empty message.
  */
 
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
