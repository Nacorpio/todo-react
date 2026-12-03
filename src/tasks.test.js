import { describe, expect, it } from 'vitest'
import { buildTask, completeTask, groupTasks, removeTask, toDateString, validateTask } from './tasks.js'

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

  it('puts an open task with a future start date in upcoming', () => {
    const later = { ...task('2026-12-10'), startDate: '2026-12-05' }

    expect(groupOf(later)).toEqual(['upcoming'])
  })

  it('puts a task with a future start date and no due date in upcoming', () => {
    const later = { ...task(''), startDate: '2026-12-05' }

    expect(groupOf(later)).toEqual(['upcoming'])
  })

  it('sorts upcoming tasks by start date', () => {
    const tasks = [
      { ...task(''), id: 'later', startDate: '2026-12-20' },
      { ...task(''), id: 'sooner', startDate: '2026-12-05' },
    ]

    expect(groupTasks(tasks, today).upcoming.map((t) => t.id)).toEqual(['sooner', 'later'])
  })

  it('returns five empty groups for no tasks', () => {
    expect(groupTasks([], today)).toEqual({
      overdue: [],
      dueToday: [],
      pending: [],
      completed: [],
      upcoming: [],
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

const input = { title: 'Buy milk', description: '', startDate: '', dueDate: '', color: '#3d7be8' }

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

describe('validateTask start date', () => {
  it.each([
    ['2026-12-04', '2026-12-10'],
    ['2026-12-10', '2026-12-10'],
    ['2026-12-04', ''],
    ['', '2026-12-10'],
  ])('accepts start %j with due %j', (startDate, dueDate) => {
    expect(validateTask({ ...input, startDate, dueDate }, today)).toEqual({})
  })

  it('rejects a start date after the due date', () => {
    const errors = validateTask({ ...input, startDate: '2026-12-11', dueDate: '2026-12-10' }, today)

    expect(errors).toHaveProperty('dueDate')
  })
})

describe('buildTask', () => {
  it('trims text and starts as not completed', () => {
    const built = buildTask({ ...input, title: '  Buy milk  ', description: ' two litres ' }, 'id-1')

    expect(built).toEqual({
      id: 'id-1',
      title: 'Buy milk',
      description: 'two litres',
      startDate: '',
      dueDate: '',
      color: '#3d7be8',
      completed: false,
    })
  })
})

const twoTasks = [
  { id: 'a', completed: false },
  { id: 'b', completed: false },
]

describe('completeTask', () => {
  it('completes only the task with the id', () => {
    expect(completeTask(twoTasks, 'b')).toEqual([
      { id: 'a', completed: false },
      { id: 'b', completed: true },
    ])
  })

  it('does not change the original array or tasks', () => {
    completeTask(twoTasks, 'b')

    expect(twoTasks[1].completed).toBe(false)
  })
})

describe('removeTask', () => {
  it('removes only the task with the id', () => {
    expect(removeTask(twoTasks, 'a')).toEqual([{ id: 'b', completed: false }])
    expect(twoTasks).toHaveLength(2)
  })
})
