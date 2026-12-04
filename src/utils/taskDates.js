// src/utils/taskDates.js
const MS_PER_DAY = 1000 * 60 * 60 * 24

function startOfDay(date) 
{
  // A "YYYY-MM-DD" string alone is read as UTC. Adding a time makes it local.
  const d = new Date(typeof date === 'string' ? `${date}T00:00` : date)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Formats a saved date for display, for example "2026-12-01" as "1 Dec 2026".
 * @param {string} dateString A date in "YYYY-MM-DD" format.
 * @returns The formatted date.
 */
export function formatDate(dateString) {
  // TODO(human): return the date as "1 Dec 2026" instead of the saved text.
  return dateString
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

/**
 * Returns a string representing the due status of a task based on its due date.
 * @param {*} task The task object containing the dueDate property.
 * @param {Date|string} [today] The current date. Defaults to now.
 * @returns A string indicating whether the task is overdue, due today, or due in a certain number of days.
 */
export function getDueStatus(task, today = new Date()) 
{
  if (!task.dueDate) 
    return ''

  const days = getDaysDifference(today, task.dueDate)

  return describeDayOffset(days, 
  {
      past: (time) => `Overdue by ${time}`, 
      today: 'Due today', 
      future: 'Due' 
  });
}

/**
 * Checks if an open task's due date is before the given day.
 * @param {*} task The task to check.
 * @param {Date|string} [today] The current date. Defaults to now.
 * @returns True if the task is overdue.
 */
export function isOverdue(task, today = new Date()) 
{
  if (task.completed || !task.dueDate) 
    return false

  return getDaysDifference(today, task.dueDate) < 0
}

/**
 * Checks if an open task's due date is the given day.
 * @param {*} task The task to check.
 * @param {Date|string} [today] The current date. Defaults to now.
 * @returns True if the task is due today.
 */
export function isDueToday(task, today = new Date()) 
{
  if (task.completed || !task.dueDate) 
    return false

  return getDaysDifference(today, task.dueDate) === 0
}

/**
 * Returns a string representing the start status of a task based on its start date.
 * @param {*} task The task object containing the startDate property.
 * @param {Date|string} [today] The current date. Defaults to now.
 * @returns A string indicating whether the task has started, will start today, or will start in a certain number of days.
 */
export function getStartStatus(task, today = new Date()) 
{
  if (!task.startDate) 
    return 'No start date'

  const days = getDaysDifference(today, task.startDate)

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