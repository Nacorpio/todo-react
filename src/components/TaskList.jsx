import { useState } from 'react'
import { filterByTitle, groupTasks } from '../tasks.js'
import { useToday } from '../useToday.js'
import TaskGroup from './TaskGroup.jsx'

/**
 * Represents a list of tasks, grouped by their status (overdue, due today, pending, completed).
 * It uses the `groupTasks` function to categorize the tasks and renders each group using the `TaskGroup` component.
 * @param {*} props The properties for the TaskList component.
 * @param {Array} props.tasks The array of task objects to display in the list.
 * @param {function} props.onOpen The callback function to call when a task is opened.
 * @param {function} props.onComplete The callback function to call when a task is completed from the list.
 * @param {function} props.onReopen The callback function to call when a completed task is reopened.
 * @param {function} props.onDelete The callback function to call when a task is deleted from the list.
 * @returns The task list element containing grouped tasks.
 */
function TaskList({ tasks, onOpen, onComplete, onReopen, onDelete }) 
{
  const today = useToday()
  const [query, setQuery] = useState('')

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h2>No tasks yet</h2>
        <p>Create your first task, and it will show up here.</p>
      </div>
    )
  }

  const matches = filterByTitle(tasks, query)
  const groups = groupTasks(matches, today)
  const actions = { onOpen, onComplete, onReopen, onDelete }

  return (
    <>
      <input
        type="search"
        className="search"
        aria-label="Search tasks by title"
        placeholder="Search by title"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {matches.length === 0 && <p className="empty-state">No tasks match your search.</p>}
      <TaskGroup title="Overdue" tasks={groups.overdue} today={today} {...actions} />
      <TaskGroup title="Due today" tasks={groups.dueToday} today={today} {...actions} />
      <TaskGroup title="Pending" tasks={groups.pending} today={today} {...actions} />
      <TaskGroup title="Upcoming" tasks={groups.upcoming} today={today} {...actions} showStartDate />
      <TaskGroup title="Completed" tasks={groups.completed} today={today} {...actions} collapsible />
    </>
  )
}

export default TaskList
