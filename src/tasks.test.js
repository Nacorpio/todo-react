import { describe, expect, it } from 'vitest'
import { groupTasks, toDateString } from './tasks.js'

const today = '2026-12-03'

function task(dueDate, completed = false) {
  return { id: `${dueDate}-${completed}`, dueDate, completed }
}

function groupOf(oneTask) {
  const groups = groupTasks([oneTask], today)
  return Object.keys(groups).filter((name) => groups[name].length === 1)
}

describe('groupTasks', () => {
  it.each([
    ['2026-12-02', 'overdue'],
    ['2026-12-03', 'dueToday'],
    ['2026-12-04', 'pending'],
    ['', 'pending'],
    ['not a date', 'pending'],
    [undefined, 'pending'],
  ])('puts an open task due %j in %s', (dueDate, expected) => {
    expect(groupOf(task(dueDate))).toEqual([expected])
  })

  it.each(['2026-12-02', '2026-12-03', '2026-12-04', ''])(
    'puts a completed task due %j in completed',
    (dueDate) => {
      expect(groupOf(task(dueDate, true))).toEqual(['completed'])
    },
  )

  it('returns four empty groups for no tasks', () => {
    expect(groupTasks([], today)).toEqual({
      overdue: [],
      dueToday: [],
      pending: [],
      completed: [],
    })
  })
})

describe('toDateString', () => {
  it('uses the local date just after midnight', () => {
    expect(toDateString(new Date(2026, 11, 3, 0, 30))).toBe('2026-12-03')
  })

  it('pads single digits', () => {
    expect(toDateString(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})
