import { isDueToday, isOverdue } from './utils/taskDates.js'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/**
 * The default color for a new task, used when no color is specified.
 */
export const DEFAULT_COLOR = '#3d7be8'

/**
 * The longest title and description that can be typed.
 */
export const TITLE_MAX_LENGTH = 100
export const DESCRIPTION_MAX_LENGTH = 500

/**
 * Checks the values entered for a new task.
 * @param {*} input The entered values: title, description, dueDate and color.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @param {boolean} allowPastDates Whether existing past dates may be edited.
 * @returns An object with one error message per invalid field. Empty when all values are valid.
 */
export function validateTask(input, today, allowPastDates = false) {
  const errors = {};

  if (input.title.trim() === '')
    errors.title = 'Enter a title.';

  if (!allowPastDates && input.startDate !== '' && input.startDate < today) {
    errors.startDate = 'Choose today or a later date, or leave it empty.';
  }

  if (input.dueDate !== '' && input.startDate !== '' && input.dueDate < input.startDate) {
    errors.dueDate = 'Choose a due date that is the same or later than the start date.';
  } else if (!allowPastDates && input.dueDate !== '' && input.dueDate < today) {
    errors.dueDate = 'Choose today or a later date, or leave it empty.';
  }

  return errors;
}

/**
 * Creates a task object from validated values.
 * @param {*} input The entered values: title, description, dueDate and color.
 * @param {*} id The unique id of the new task.
 * @returns The new task, not completed, with a created date.
 */
export function buildTask(input, id) {
  return {
    id,
    title: input.title.trim(),
    description: input.description.trim(),
    createdDate: toDateString(new Date()),
    startDate: input.startDate,
    dueDate: input.dueDate,
    color: input.color,
    completed: false,
  };
}

/**
 * Updates the editable fields of one task while preserving its identity and status metadata.
 * @param {Array} tasks The current tasks.
 * @param {string} id The task id to update.
 * @param {*} input The edited task values.
 * @returns The updated task collection.
 */
export function updateTask(tasks, id, input) {
  return tasks.map((task) =>
    task.id === id
      ? {
          ...task,
          title: input.title.trim(),
          description: input.description.trim(),
          startDate: input.startDate,
          dueDate: input.dueDate,
          color: input.color,
        }
      : task,
  )
}

/**
 * Returns a date string in "YYYY-MM-DD" format from a Date object.
 * @param {*} date The Date object to convert to a string.
 * @returns The date string in "YYYY-MM-DD" format.
 */
export function toDateString(date) {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * Determines if a task has a valid due date.
 * @param {*} task The task object to check.
 * @returns True if the task has a valid due date, false otherwise.
 */
function hasDueDate(task) {
  return DATE_PATTERN.test(task.dueDate)
}

/**
 * Returns the start date of a task as a string in "YYYY-MM-DD" format. 
 * If the task has no valid start date, it returns today's date.
 * @param {*} task The task object to get the start date from.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns The start date string in "YYYY-MM-DD" format, or today's date if the task has no valid start date.
 */
function getStartDate(task, today) {
  return DATE_PATTERN.test(task.startDate)
    ? task.startDate
    : today;
}

/**
 * Compares two tasks by start date, earliest first.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns A compare function for Array.sort.
 */
function byStartDate(today) {
  return (a, b) => getStartDate(a, today).localeCompare(getStartDate(b, today));
}

/**
 * Creates a comparer that sorts tasks by due date, earliest first. Tasks without a due date go last.
 * @returns A compare function for Array.sort.
 */
function byDueDate() {
  return (a, b) => 
  {
    if (hasDueDate(a) && hasDueDate(b)) 
      return a.dueDate.localeCompare(b.dueDate)

    if (hasDueDate(a)) return -1
    if (hasDueDate(b)) return 1

    return 0
  }
}

/**
 * Returns the group name for a task based on its status and due date.
 * @param {*} task The task object to evaluate.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns The group name for the task: 'completed', 'upcoming', 'overdue', 'dueToday', or 'pending'.
 */
function groupNameFor(task, today) 
{
  // If the task is completed, it belongs to the 'completed' group.
  if (task.completed) return 'completed';

  // If the task has a start date that is later than today, it belongs to the 'upcoming' group.
  if (getStartDate(task, today) > today)
    return 'upcoming';

  // If the task has no due date, it belongs to the 'pending' group.
  if (!hasDueDate(task))
    return 'pending';

  // The date helpers decide overdue versus due today, so grouping and the
  // date pills shown in the list always agree.
  if (isOverdue(task, today)) return 'overdue';

  if (isDueToday(task, today)) return 'dueToday';

  // If the task is not completed, has a due date that is later than today, 
  // and has a start date that is today or earlier, it belongs to the 'pending' group.
  return 'pending';
}

/**
 * Returns an object with the tasks grouped by their status.
 * @param {*} tasks The array of task objects to group.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns The grouped tasks object with keys: 'overdue', 'dueToday', 'pending', 'upcoming', and 'completed'.
 */
export function groupTasks(tasks, today) 
{
  // Initialize the groups object with empty arrays for each group.
  const groups =
  {
    overdue: [],
    dueToday: [],
    pending: [],
    completed: [],
    upcoming: []
  };

  // Loop through the tasks and add each task to the appropriate group based on its status and due date.
  for (const task of tasks) {
    groups[groupNameFor(task, today)].push(task)
  }

  // Sort the overdue and pending tasks by due date, earliest first.
  groups.overdue.sort(byDueDate());
  groups.pending.sort(byDueDate());

  // Sort the upcoming tasks by start date, earliest first.
  groups.upcoming.sort(byStartDate(today));

  return groups;
}


/**
 * Returns the tasks whose title matches the search text.
 * @param {*} tasks The tasks to search.
 * @param {string} query The search text.
 * @returns The matching tasks. All tasks when the search text is blank.
 */
export function filterByTitle(tasks, query)
{
  if (!query) return tasks

  return tasks
    .filter(task => task.title.trim().toLowerCase()
      .includes(query.trim().toLowerCase()))
}

/**
 * Returns a new array where the task with the id is completed.
 * @param {*} tasks The current array of tasks.
 * @param {*} id The id of the task to complete.
 * @returns The new array of tasks with the specified task marked as complete.
 */
export function completeTask(tasks, id) 
{
  return tasks.map((task) => (task.id === id ? 
    {
      ...task, 
      completedDate: toDateString(new Date()), 
      completed: true 
    } 
    : task));
}

/**
 * Describes how many of the tasks are completed.
 * @param {*} tasks All tasks.
 * @returns The progress text, or an empty string when there are no tasks.
 */
export function describeProgress(tasks) {
  if (tasks.length === 0) return ''

  const done = tasks.filter((task) => task.completed).length
  if (done === tasks.length) return 'All tasks completed'

  return `${done} of ${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} completed`
}

/**
 * Asks the user to confirm that a task should be deleted.
 * @param {*} task The task about to be deleted.
 * @returns True if the user confirms.
 */
export function confirmDelete(task) {
  return window.confirm(`Delete "${task.title}"?`)
}

/**
 * Returns a new array where the task with the id is no longer completed.
 * @param {*} tasks The current array of tasks.
 * @param {*} id The id of the task to reopen.
 * @returns The new array of tasks.
 */
export function reopenTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: false, completedDate: '' } : task,
  )
}

/**
 * Returns a new array without the task with the id.
 * @param {*} tasks The current array of tasks.
 * @param {*} id The id of the task to remove.
 * @returns The new array of tasks without the specified task.
 */
export function removeTask(tasks, id) 
{
  return tasks.filter((task) => task.id !== id);
}

/**
 * Finds the open task with the nearest due date, today or later.
 * @param {Array} tasks The tasks to search.
 * @param {string} today The current date in "YYYY-MM-DD" format.
 * @returns The task, or null when no deadline is coming up.
 */
export function findNextDeadline(tasks, today) {
  const comingUp = tasks.filter(
    (task) => !task.completed && hasDueDate(task) && task.dueDate >= today,
  )

  return comingUp.sort(byDueDate())[0] ?? null
}
