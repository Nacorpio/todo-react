import TaskItem from './TaskItem.jsx'

/**
 * Represents a group of tasks, displaying a title and a list of tasks. If the group is collapsible, it can be expanded or collapsed.
 * @param {*} props The properties for the TaskGroup component.
 * @param {string} props.title The title of the task group.
 * @param {Array} props.tasks The array of tasks to display in the group.
 * @param {function} props.onOpen The callback function to call when a task is opened.
 * @param {function} props.onComplete The callback function to call when a task is completed from the list.
 * @param {function} props.onReopen The callback function to call when a completed task is reopened.
 * @param {function} props.onDelete The callback function to call when a task is deleted from the list.
 * @param {boolean} [props.showStartDate=false] Whether to show the start date for tasks in the group.
 * @param {boolean} [props.collapsible=false] Whether the task group is collapsible or not.
 * @param {string} props.today Today's date in "YYYY-MM-DD" format.
 * @returns 
 */
function TaskGroup({ title, tasks, onOpen, onComplete, onReopen, onDelete, showStartDate = false, collapsible = false, today }) 
{
  // Empty groups are not shown.
  if (tasks.length === 0) return null

  const content = (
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
  )

  /*
    * If the task group is collapsible, render it as a <details> element 
    * with a <summary> that can be clicked to expand or collapse the group.
  */
  if (collapsible) {
    return (
      <details className="task-group">
        <summary>
          {title} <span className="count">{tasks.length}</span>
        </summary>
        {content}
      </details>
    )
  }

  /*
    * If the task group is not collapsible, render it as a <section> element
    * with a <h2> title and the list of tasks.
  */
 
  return (
    <section className="task-group">
      <h2>
        {title} <span className="count">{tasks.length}</span>
      </h2>
      {content}
    </section>
  )
}

export default TaskGroup
