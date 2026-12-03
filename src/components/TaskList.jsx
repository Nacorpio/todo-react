import { useState } from 'react'
import { groupTasks, toDateString } from '../tasks.js'
import TaskGroup from './TaskGroup.jsx'

/**
 * Represents a list of tasks, grouped by their status (overdue, due today, pending, completed).
 * It uses the `groupTasks` function to categorize the tasks and renders each group using the `TaskGroup` component.
 * @param {*} props The properties for the TaskList component.
 * @param {Array} props.tasks The array of task objects to display in the list.
 * @param {function} props.onOpen The callback function to call when a task is opened.
 * @returns The task list element containing grouped tasks.
 */
function TaskList({ tasks, onOpen }) 
{
  const [today] = useState(() => toDateString(new Date()))
  const groups = groupTasks(tasks, today)

  return (
    <>
      <TaskGroup
        title="Overdue"
        tasks={groups.overdue}
        emptyMessage="Nothing is overdue."
        onOpen={onOpen}
      />
      <TaskGroup
        title="Due today"
        tasks={groups.dueToday}
        emptyMessage="Nothing is due today."
        onOpen={onOpen}
      />
      <TaskGroup
        title="Pending"
        tasks={groups.pending}
        emptyMessage="No pending tasks."
        onOpen={onOpen}
      />
      <TaskGroup
        title="Upcoming"
        tasks={groups.upcoming}
        emptyMessage="No upcoming tasks."
        onOpen={onOpen}
        showStartDate
      />
      <TaskGroup
        title="Completed"
        tasks={groups.completed}
        emptyMessage="No completed tasks yet."
        onOpen={onOpen}
        collapsible
      />
    </>
  )
}

export default TaskList
