import { useState } from 'react'
import { groupTasks, toDateString } from '../tasks.js'
import TaskGroup from './TaskGroup.jsx'

function TaskList({ tasks, onOpen }) {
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
