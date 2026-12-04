import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getDueStatus, getStartStatus } from './utils/taskDates.js'
import { buildTask, completeTask, describeProgress, filterByTitle, findNextDeadline, reopenTask, groupTasks, removeTask, toDateString, updateTask, validateTask } from './tasks.js'

const today = '2026-12-03'

// Just after local midnight, when the UTC date can still be yesterday.
function freezeJustAfterMidnight() {
  beforeEach(() => vi.useFakeTimers({ now: new Date(2026, 11, 3, 0, 30) }))
  afterEach(() => vi.useRealTimers())
}

function task(dueDate, completed = false) {
  return { id: `${dueDate}-${completed}`, dueDate, completed }
}

function groupOf(oneTask) {
  const groups = groupTasks([oneTask], today)
  return Object.keys(groups).filter((name) => groups[name].length === 1)
}

describe('findNextDeadline', () => {
  it('picks the open task due soonest, counting today', () => {
    const tasks = [task('2026-12-09'), task('2026-12-03'), task('2026-12-05')]

    expect(findNextDeadline(tasks, today).dueDate).toBe('2026-12-03')
  })

  it('skips overdue, completed, and undated tasks', () => {
    const tasks = [task('2026-12-01'), task('2026-12-04', true), task(''), task('2026-12-08')]

    expect(findNextDeadline(tasks, today).dueDate).toBe('2026-12-08')
  })

  it('returns null when nothing is coming up', () => {
    expect(findNextDeadline([task('2026-12-01'), task('')], today)).toBeNull()
  })
})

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

describe('sorting by due date', () => {
  const dueDates = (list) => list.map((t) => t.dueDate)

  it('puts the oldest overdue task first', () => {
    const groups = groupTasks([task('2026-12-02'), task('2026-11-20')], today)

    expect(dueDates(groups.overdue)).toEqual(['2026-11-20', '2026-12-02'])
  })

  it('puts pending tasks without a due date last', () => {
    const groups = groupTasks([task(''), task('2026-12-10'), task('2026-12-05')], today)

    expect(dueDates(groups.pending)).toEqual(['2026-12-05', '2026-12-10', ''])
  })
})

describe('filterByTitle', () => {
  const list = [{ title: 'Buy milk' }, { title: 'Write the README' }]
  const titles = (query) => filterByTitle(list, query).map((t) => t.title)

  it.each(['', '   '])('keeps every task for the blank search %j', (query) => {
    expect(titles(query)).toEqual(['Buy milk', 'Write the README'])
  })

  it.each(['milk', 'MILK', '  Milk ', 'uy m'])('finds a task by %j', (query) => {
    expect(titles(query)).toEqual(['Buy milk'])
  })

  it('finds nothing for text that no title contains', () => {
    expect(titles('coffee')).toEqual([])
  })
})

describe('describeProgress', () => {
  const done = { completed: true }
  const open = { completed: false }

  it.each([
    [[], ''],
    [[open], '0 of 1 task completed'],
    [[done, open, open], '1 of 3 tasks completed'],
    [[done, done], 'All tasks completed'],
  ])('describes %j', (list, text) => {
    expect(describeProgress(list)).toBe(text)
  })
})

describe('reopenTask', () => {
  const list = [
    { id: 'a', completed: true, completedDate: '2026-12-01' },
    { id: 'b', completed: true, completedDate: '2026-12-02' },
  ]

  it('opens only the chosen task and clears its completed date', () => {
    expect(reopenTask(list, 'a')).toEqual([{ id: 'a', completed: false, completedDate: '' }, list[1]])
  })

  it('does not change the original tasks', () => {
    reopenTask(list, 'a')

    expect(list[0].completed).toBe(true)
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
  freezeJustAfterMidnight()

  it('trims text and starts as not completed', () => {
    const built = buildTask({ ...input, title: '  Buy milk  ', description: ' two litres ' }, 'id-1')

    expect(built).toEqual({
      id: 'id-1',
      title: 'Buy milk',
      description: 'two litres',
      createdDate: '2026-12-03',
      startDate: '',
      dueDate: '',
      color: '#3d7be8',
      completed: false,
    })
  })
})

describe('updateTask', () => {
  it('edits fields while preserving task identity and status metadata', () => {
    const task = {
      id: 'task-1',
      title: 'Old title',
      description: 'Old description',
      createdDate: '2026-12-01',
      startDate: '',
      dueDate: '',
      color: '#3d7be8',
      completed: true,
      completedDate: '2026-12-03',
    }

    expect(updateTask([task], task.id, {
      title: '  New title  ',
      description: ' New description ',
      startDate: '2026-12-05',
      dueDate: '2026-12-06',
      color: '#d64545',
    })).toEqual([{
      ...task,
      title: 'New title',
      description: 'New description',
      startDate: '2026-12-05',
      dueDate: '2026-12-06',
      color: '#d64545',
    }])
  })
})

const twoTasks = [
  { id: 'a', completed: false },
  { id: 'b', completed: false },
]

describe('completeTask', () => {
  freezeJustAfterMidnight()

  it('completes only the task with the id', () => {
    expect(completeTask(twoTasks, 'b')).toEqual([
      { id: 'a', completed: false },
      { id: 'b', completed: true, completedDate: '2026-12-03' },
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

describe('date status texts', () => {
  beforeEach(() => vi.useFakeTimers({ now: new Date(2026, 11, 3, 0, 30) }))
  afterEach(() => vi.useRealTimers())

  it.each([
    ['2026-12-01', 'Overdue by 2 days'],
    ['2026-12-02', 'Overdue by 1 day'],
    ['2026-12-03', 'Due today'],
    ['2026-12-04', 'Due tomorrow'],
    ['2026-12-06', 'Due in 3 days'],
  ])('describes the due date %s', (dueDate, text) => {
    expect(getDueStatus({ dueDate })).toBe(text)
  })

  it('says how long ago a task started', () => {
    expect(getStartStatus({ startDate: '2026-12-01' })).toBe('Started 2 days ago')
  })
})
