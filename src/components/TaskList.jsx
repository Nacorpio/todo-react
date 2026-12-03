import { useState } from 'react'
import { filterByTitle, groupTasks } from '../tasks.js'
import { useToday } from '../useToday.js'
import TaskGroup from './TaskGroup.jsx'
import TaskTabs from './TaskTabs.jsx'

/**
 * Returns the text to show when the selected tab has no tasks.
 * @param {boolean} showCompleted Whether the completed tab is selected.
 * @param {string} query The search text.
 * @returns The message.
 */
function emptyMessage(showCompleted, query) {
  if (query.trim() !== '') {
    return `No ${showCompleted ? 'completed' : 'active'} tasks match your search.`
  }

  return showCompleted ? 'No completed tasks yet.' : 'Nothing left to do.'
}

/**
 * Represents the tasks in two tabs: the active tasks, grouped by status, and the completed ones.
 * It uses the `groupTasks` function to categorize the tasks and renders each group using the `TaskGroup` component.
 * @param {*} props The properties for the TaskList component.
 * @param {Array} props.tasks The array of task objects to display in the list.
 * @param {string} props.view The selected tab: 'active' or 'completed'.
 * @param {function} props.onViewChange The callback function to call when a tab is pressed.
 * @param {function} props.onCreate The callback function to call when the create button is pressed.
 * @param {function} props.onOpen The callback function to call when a task is opened.
 * @param {function} props.onComplete The callback function to call when a task is completed from the list.
 * @param {function} props.onReopen The callback function to call when a completed task is reopened.
 * @param {function} props.onDelete The callback function to call when a task is deleted from the list.
 * @returns The task list element containing grouped tasks.
 */
function TaskList({ tasks, view, onViewChange, onCreate, onOpen, onComplete, onReopen, onDelete }) 
{
  const today = useToday()
  const [query, setQuery] = useState('')

  const createButton = (
    <button type="button" className="primary" onClick={onCreate}>
      Create new Task
    </button>
  )

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h2>No tasks yet</h2>
        <p>Create your first task, and it will show up here.</p>
        {createButton}
      </div>
    )
  }

  const matches = filterByTitle(tasks, query)
  const groups = groupTasks(matches, today)
  const shared = { today, onOpen, onComplete, onReopen, onDelete }
  const completedCount = groups.completed.length
  const activeCount = matches.length - completedCount
  const showCompleted = view === 'completed'
  const isEmpty = (showCompleted ? completedCount : activeCount) === 0

  return (
    <>
      <div className="toolbar">
        <input
          type="search"
          className="search"
          aria-label="Search tasks by title"
          placeholder="Search by title"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {createButton}
      </div>
      <section className="task-panel">
        <TaskTabs
          selected={view}
          onSelect={onViewChange}
          tabs={[
            { id: 'active', label: 'Active', count: activeCount },
            { id: 'completed', label: 'Completed', count: completedCount },
          ]}
        />
        {isEmpty && <p className="empty-state">{emptyMessage(showCompleted, query)}</p>}
        {showCompleted ? (
          <TaskGroup tasks={groups.completed} {...shared} />
        ) : (
          <>
            <TaskGroup title="Overdue" tone="overdue" tasks={groups.overdue} {...shared} />
            <TaskGroup title="Due today" tone="today" tasks={groups.dueToday} {...shared} />
            <TaskGroup title="Pending" tasks={groups.pending} {...shared} />
            <TaskGroup title="Upcoming" tasks={groups.upcoming} {...shared} showStartDate />
          </>
        )}
      </section>
    </>
  )
}

export default TaskList
