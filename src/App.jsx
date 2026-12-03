import { useEffect, useState } from 'react'
import CreateTaskDialog from './components/CreateTaskDialog.jsx'
import InfoStrip from './components/InfoStrip.jsx'
import TaskDetailsDialog from './components/TaskDetailsDialog.jsx'
import TaskList from './components/TaskList.jsx'
import { createSampleTasks } from './sampleTasks.js'
import { loadTasks, saveTasks } from './storage.js'
import { completeTask, describeProgress, removeTask, reopenTask } from './tasks.js'
import { useToday } from './useToday.js'

/**
 * Functional component representing the main application. 
 * It manages the state of tasks and the task creation dialog, and renders the task list and the dialogs.
 * @returns 
 */
function App() {
  // Saved tasks are read once, before the first render. Sample tasks appear only on the
  // development server when nothing has been saved yet.
  const [tasks, setTasks] = useState(() =>
    loadTasks(import.meta.env.DEV ? createSampleTasks() : []),
  )
  const [isCreating, setIsCreating] = useState(false)
  const [openId, setOpenId] = useState(null)
  // The selected tab: 'active' or 'completed'.
  const [view, setView] = useState('active')
  // Sample tasks are only placeholders, so nothing is saved until the user changes something.
  const [isDirty, setIsDirty] = useState(false)
  const openTask = tasks.find((task) => task.id === openId) ?? null
  const today = useToday()
  const completedCount = tasks.filter((task) => task.completed).length

  // Save after every change to the tasks.
  useEffect(() => {
    if (isDirty) saveTasks(tasks)
  }, [tasks, isDirty])

  // Every change by the user goes through here, so that it also gets saved.
  function updateTasks(change) {
    setIsDirty(true)
    setTasks(change)
  }

  /*
    * Handles the creation of a new task by adding it to the current list of tasks.
    * @param {Object} task The new task object to add to the list.
  */
  function handleCreate(task) {
    updateTasks((current) => [...current, task])
    setView('active') // Show the new task.
  }

  function handleComplete(id) {
    updateTasks((current) => completeTask(current, id))
    setView('completed')
  }

  function handleReopen(id) {
    updateTasks((current) => reopenTask(current, id))
  }

  function handleDelete(id) {
    updateTasks((current) => removeTask(current, id))
  }

  return (
    <main>
      <header className="card page-header">
        <div className="site-header">
          <h1>
            {/* Decorative, so the alt text is empty. The same file is the tab icon. */}
            <img className="logo" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
            To-Do List
          </h1>
          {tasks.length > 0 && (
            <div className="progress">
              <p>{describeProgress(tasks)}</p>
              <progress value={completedCount} max={tasks.length} aria-label="Completed tasks" />
            </div>
          )}
        </div>
        <InfoStrip tasks={tasks} today={today} onOpen={setOpenId} />
      </header>
      <div className="card content">
        <TaskList
          tasks={tasks}
          view={view}
          onViewChange={setView}
          onCreate={() => setIsCreating(true)}
          onOpen={setOpenId}
          onComplete={handleComplete}
          onReopen={handleReopen}
          onDelete={handleDelete}
        />
      </div>
      <footer className="footer">
        <span className="built-with">
          <svg
            className="react-logo"
            viewBox="-11.5 -10.23 23 20.46"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle r="2.05" fill="currentColor" stroke="none" />
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </svg>
          Built with React
        </span>
        {/* The icon has no text, so the label names the link. */}
        <a
          href="https://github.com/Nacorpio"
          target="_blank"
          rel="noreferrer"
          aria-label="Nacorpio on GitHub"
          title="Nacorpio on GitHub"
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
          </svg>
        </a>
      </footer>
      <CreateTaskDialog
        open={isCreating}
        onCreate={handleCreate}
        onClose={() => setIsCreating(false)}
      />
      <TaskDetailsDialog
        task={openTask}
        onComplete={handleComplete}
        onReopen={handleReopen}
        onDelete={handleDelete}
        onClose={() => setOpenId(null)}
      />
    </main>
  )
}

export default App
