/**
 * The key used to store the tasks in localStorage.
 */
export const STORAGE_KEY = 'todo-react.tasks'

/**
 * Checks if a value is a valid task object. A valid task object must have an `id` and a `title`, both of which should be strings.
 * @param {*} value The value to check.
 * @returns {boolean} True if the value is a valid task object, false otherwise.
 */
function isTask(value) {
  return typeof value?.id === 'string' && typeof value.title === 'string'
}

/**
 * Reads the saved tasks.
 * @param {*} fallback The tasks to return when nothing has been saved yet.
 * @param {*} store The storage to read from. localStorage unless a test passes another.
 * @returns The saved tasks, or an empty array when the saved data cannot be read.
 */
export function loadTasks(fallback = [], store) {
  try {
    const saved = (store ?? localStorage).getItem(STORAGE_KEY)
    if (saved === null) return fallback

    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed.filter(isTask) : []
  } catch {
    return []
  }
}

/**
 * Saves the tasks. A storage that is full or blocked does not crash the app.
 * @param {*} tasks The tasks to save.
 * @param {*} store The storage to write to. localStorage unless a test passes another.
 */
export function saveTasks(tasks, store) {
  try {
    const target = store ?? localStorage
    target.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.warn('Could not save tasks.', error)
  }
}
