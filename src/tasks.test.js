import { describe, expect, it } from 'vitest'
import { buildTask, groupTasks, toDateString, validateTask } from './tasks.js'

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

const input = { title: 'Buy milk', description: '', dueDate: '', color: '#3d7be8' }

describe('validateTask', () => {
  it('accepts a title with no description or due date', () => {
    expect(validateTask(input, today)).toEqual({})
  })

  it.each(['', '   '])('rejects the title %j', (title) => {
    expect(validateTask({ ...input, title }, today)).toHaveProperty('title')
  })

  it.each(['2026-12-03', '2026-12-04'])('accepts the due date %s', (dueDate) => {
    expect(validateTask({ ...input, dueDate }, today)).toEqual({})
  })

  it('rejects a due date in the past', () => {
    expect(validateTask({ ...input, dueDate: '2026-12-02' }, today)).toHaveProperty('dueDate')
  })
})

describe('buildTask', () => {
  it('trims text and starts as not completed', () => {
    const built = buildTask({ ...input, title: '  Buy milk  ', description: ' two litres ' }, 'id-1')

    expect(built).toEqual({
      id: 'id-1',
      title: 'Buy milk',
      description: 'two litres',
      dueDate: '',
      color: '#3d7be8',
      completed: false,
    })
  })
})
