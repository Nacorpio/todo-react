const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/**
 * The default color for a new task, used when no color is specified.
 */
export const DEFAULT_COLOR = '#3d7be8'

/**
 * Checks the values entered for a new task.
 * @param {*} input The entered values: title, description, dueDate and color.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns An object with one error message per invalid field. Empty when all values are valid.
 */
export function validateTask(input, today) {
  const errors = {};

  if (input.title.trim() === '')
    errors.title = 'Enter a title.';

  if (input.startDate !== '' && input.startDate < today) {
    errors.startDate = 'Choose today or a later date, or leave it empty.';
  }

  if (input.dueDate !== '' && input.startDate !== '' && input.dueDate < input.startDate) {
    errors.dueDate = 'Choose a due date that is the same or later than the start date.';
  }

  if (input.dueDate !== '' && input.dueDate < today) {
    errors.dueDate = 'Choose today or a later date, or leave it empty.';
  }

  return errors;
}

/**
 * Creates a task object from validated values.
 * @param {*} input The entered values: title, description, dueDate and color.
 * @param {*} id The unique id of the new task.
 * @returns The new task, not completed.
 */
export function buildTask(input, id) {
  return {
    id,
    title: input.title.trim(),
    description: input.description.trim(),
    startDate: input.startDate,
    dueDate: input.dueDate,
    color: input.color,
    completed: false,
  };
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
 * Returns the group name for a task based on its status and due date.
 * @param {*} task The task object to evaluate.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns The group name for the task: 'completed', 'upcoming', 'overdue', 'dueToday', or 'pending'.
 */
function groupNameFor(task, today) {
  if (task.completed) return 'completed';

  if (getStartDate(task, today) > today)
    return 'upcoming';

  if (!hasDueDate(task))
    return 'pending';

  if (task.dueDate < today) return 'overdue';
  if (task.dueDate === today) return 'dueToday';

  return 'pending';
}

/**
 * Returns an object with the tasks grouped by their status.
 * @param {*} tasks The array of task objects to group.
 * @param {*} today The current date in "YYYY-MM-DD" format.
 * @returns The grouped tasks object with keys: 'overdue', 'dueToday', 'pending', 'upcoming', and 'completed'.
 */
export function groupTasks(tasks, today) {
  const groups =
  {
    overdue: [],
    dueToday: [],
    pending: [],
    completed: [],
    upcoming: []
  };

  for (const task of tasks) {
    groups[groupNameFor(task, today)].push(task)
  }

  groups.upcoming.sort(byStartDate(today));

  return groups;
}
