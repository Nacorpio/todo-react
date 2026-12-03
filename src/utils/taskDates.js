// src/utils/taskDates.js
const MS_PER_DAY = 1000 * 60 * 60 * 24

function startOfDay(date) 
{
  // A "YYYY-MM-DD" string alone is read as UTC. Adding a time makes it local.
  const d = new Date(typeof date === 'string' ? `${date}T00:00` : date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function getDaysDifference(from, to) {
  return Math.round((startOfDay(to) - startOfDay(from)) / MS_PER_DAY)
}

function describeDayOffset(days, { past, today, future }) 
{
  if (days === 0) return today

  const abs = Math.abs(days)
  const unit = abs === 1 ? 'day' : 'days'

  if (days < 0) return past(`${abs} ${unit}`)

  return days === 1 ? `${future} tomorrow` : `${future} in ${days} days`
}

export function getDueStatus(task) 
{
  if (!task.dueDate) 
    return ''

  const days = getDaysDifference(new Date(), task.dueDate)

  return describeDayOffset(days, 
  {
      past: (time) => `Overdue by ${time}`, 
      today: 'Due today', 
      future: 'Due' 
  });
}

export function isOverdue(task) 
{
  if (task.completed || !task.dueDate) 
    return false

  return getDaysDifference(new Date(), task.dueDate) < 0
}

export function isDueToday(task) 
{
  if (task.completed || !task.dueDate) 
    return false

  return getDaysDifference(new Date(), task.dueDate) === 0
}

export function getStartStatus(task) 
{
  if (!task.startDate) 
    return 'No start date'

  const days = getDaysDifference(new Date(), task.startDate)

  return describeDayOffset(days, 
  { 
    past: (time) => `Started ${time} ago`, 
    today: 'Starts today', 
    future: 'Starts' 
  });
}

export function getTaskDuration(task)
{
  if (!task.startDate || !task.dueDate) return 'N/A'

  const diffDays = getDaysDifference(task.startDate, task.dueDate)

  return `${diffDays} day${diffDays !== 1 ? 's' : ''}`
}