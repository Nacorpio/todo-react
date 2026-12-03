/**
 * The key used to store the tasks in localStorage.
 */
export const STORAGE_KEY = 'todo-react.tasks'

/**
 * Where saved data that cannot be fully read is copied, so that saving does not erase it.
 */
export const BACKUP_KEY = `${STORAGE_KEY}.backup`

/**
 * Checks if a value is a valid task object. A valid task object must have an `id` and a `title`, both of which should be strings.
 * @param {*} value The value to check.
 * @returns {boolean} True if the value is a valid task object, false otherwise.
 */
function isTask(value) {
  return typeof value?.id === 'string' && typeof value.title === 'string'
}

/**
 * Parses JSON text.
 * @param {string} text The text to parse.
 * @returns The parsed value, or undefined when the text is not valid JSON.
 */
function parseJson(text) {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

/**
 * Copies saved data to the backup key.
 * @param {string} saved The saved text.
 * @param {*} store The storage to write to.
 */
function backUp(saved, store) {
  try {
    store.setItem(BACKUP_KEY, saved)
    console.warn(`Some saved tasks could not be read. A copy is stored under "${BACKUP_KEY}".`)
  } catch (error) {
    console.warn('Could not back up unreadable tasks.', error)
  }
}

/**
 * Reads the saved tasks.
 * @param {*} fallback The tasks to return when nothing has been saved yet.
 * @param {*} store The storage to read from. localStorage unless a test passes another.
 * @returns The saved tasks that can be read. Unreadable data is backed up first.
 * The fallback is returned when nothing is saved or the storage cannot be read.
 */
export function loadTasks(fallback = [], store) {
  let target
  let saved

  try {
    target = store ?? localStorage
    saved = target.getItem(STORAGE_KEY)
  } catch {
    return fallback
  }

  if (saved === null) return fallback

  const parsed = parseJson(saved)
  const tasks = Array.isArray(parsed) ? parsed.filter(isTask) : []

  // The next save replaces the saved data, so keep a copy if anything was left out.
  if (!Array.isArray(parsed) || tasks.length < parsed.length) backUp(saved, target)

  return tasks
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
