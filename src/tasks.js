const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

// "YYYY-MM-DD" in local time. toISOString() would give the UTC date.
export function toDateString(date) 
{
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function hasDueDate(task) 
{
  return DATE_PATTERN.test(task.dueDate)
}

function groupNameFor(task, today) 
{
  if (task.completed) return 'completed'
  if (!hasDueDate(task)) return 'pending'
  if (task.dueDate < today) return 'overdue'
  if (task.dueDate === today) return 'dueToday'

  return 'pending'
}

export function groupTasks(tasks, today) 
{
  const groups = { overdue: [], dueToday: [], pending: [], completed: [] }
  
  for (const task of tasks) {
    groups[groupNameFor(task, today)].push(task)
  }

  return groups
}
