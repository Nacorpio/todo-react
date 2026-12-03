import { toDateString } from './tasks.js'

function daysFrom(today, days) {
  const date = new Date(today)
  date.setDate(date.getDate() + days)
  return toDateString(date)
}

/**
 * Creates sample tasks for development, with dates relative to today so every group has content.
 * @param {*} today The current Date.
 * @returns An array of tasks.
 */
export function createSampleTasks(today = new Date()) {
  const sample = (id, title, color, extra) => ({
    id,
    title,
    color,
    description: '',
    startDate: '',
    dueDate: '',
    completed: false,
    ...extra,
  })

  return [
    sample('sample-1', 'Hand in the CV website', '#d64545', {
      description: 'Check the live link before submitting.',
      dueDate: daysFrom(today, -2),
    }),
    sample('sample-2', 'Prepare the presentation', '#e8a33d', {
      description: 'Demo, code walkthrough and lessons learned.',
      dueDate: daysFrom(today, 0),
    }),
    sample('sample-3', 'Write the README', '#3d7be8', { dueDate: daysFrom(today, 3) }),
    sample('sample-4', 'Buy coffee', '#8a5cd1', {}),
    sample('sample-5', 'Start the group project', '#3da66b', {
      startDate: daysFrom(today, 4),
      dueDate: daysFrom(today, 18),
    }),
    sample('sample-6', 'Read about SQL', '#3d7be8', { startDate: daysFrom(today, 11) }),
    sample('sample-7', 'Scaffold the React project', '#3da66b', { completed: true }),
  ]
}
