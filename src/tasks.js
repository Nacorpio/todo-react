const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export const DEFAULT_COLOR = '#3d7be8'

/**
 * Checks the values entered for a new task.
 * @param {*} input The entered values: title, description, dueDate and color.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns An object with one error message per invalid field. Empty when all values are valid.
 */
export function validateTask(input, today)
{
  const errors = {}

  if (input.title.trim() === '') errors.title = 'Enter a title.'

  if (input.dueDate !== '' && input.dueDate < today) {
    errors.dueDate = 'Choose today or a later date, or leave it empty.'
  }

  return errors
}

/**
 * Creates a task object from validated values.
 * @param {*} input The entered values: title, description, dueDate and color.
 * @param {*} id The unique id of the new task.
 * @returns The new task, not completed.
 */
export function buildTask(input, id)
{
  return {
    id,
    title: input.title.trim(),
    description: input.description.trim(),
    dueDate: input.dueDate,
    color: input.color,
    completed: false,
  }
}

/**
 * Returns a date string in "YYYY-MM-DD" format from a Date object.
 * @param {*} date The Date object to convert to a string.
 * @returns The date string in "YYYY-MM-DD" format.
 */
export function toDateString(date) 
{
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

/**
 * Determines if a task has a valid due date.
 * @param {*} task The task object to check.
 * @returns True if the task has a valid due date, false otherwise.
 */
function hasDueDate(task) 
{
  return DATE_PATTERN.test(task.dueDate)
}

/**
 * Returns the group name for a task based on its status and due date.
 * @param {*} task The task object to evaluate.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns The group name for the task: 'completed', 'overdue', 'dueToday', or 'pending'.
 */
function groupNameFor(task, today) 
{
  if (task.completed) return 'completed'
  
  if (!hasDueDate(task)) return 'pending'

  if (task.dueDate < today) return 'overdue'
  if (task.dueDate === today) return 'dueToday'

  return 'pending'
}

/**
 * Returns an object with the tasks grouped by their status.
 * @param {*} tasks The array of task objects to group.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns The grouped tasks object with keys: 'overdue', 'dueToday', 'pending', and 'completed'.
 */
export function groupTasks(tasks, today) 
{
  const groups = { overdue: [], dueToday: [], pending: [], completed: [] }

  for (const task of tasks) {
    groups[groupNameFor(task, today)].push(task)
  }

  return groups
}
