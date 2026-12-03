import { describe, expect, it } from 'vitest'
import { STORAGE_KEY, loadTasks, saveTasks } from './storage.js'

function fakeStore(initial) {
  const values = new Map(initial === undefined ? [] : [[STORAGE_KEY, initial]])

  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  }
}

const tasks = [{ id: 'a', title: 'Buy milk', completed: false }]

describe('loadTasks', () => {
  it('returns the fallback when nothing is saved', () => {
    expect(loadTasks([], fakeStore())).toEqual([])
    expect(loadTasks(tasks, fakeStore())).toEqual(tasks)
  })

  it.each(['not json', '{}', '"text"', 'null'])('returns an empty list for %j', (saved) => {
    expect(loadTasks(tasks, fakeStore(saved))).toEqual([])
  })

  it('skips entries that are not tasks', () => {
    const saved = JSON.stringify([null, 5, {}, ...tasks])

    expect(loadTasks([], fakeStore(saved))).toEqual(tasks)
  })

  it('keeps a saved empty list instead of the fallback', () => {
    expect(loadTasks(tasks, fakeStore('[]'))).toEqual([])
  })

  it('returns an empty list when reading throws', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked')
      },
    }

    expect(loadTasks(tasks, blocked)).toEqual([])
  })
})

describe('saveTasks', () => {
  it('saves tasks that load again', () => {
    const store = fakeStore()
    saveTasks(tasks, store)

    expect(loadTasks([], store)).toEqual(tasks)
  })

  it('does not throw when writing fails', () => {
    const full = {
      setItem: () => {
        throw new Error('quota')
      },
    }

    expect(() => saveTasks(tasks, full)).not.toThrow()
  })
})
