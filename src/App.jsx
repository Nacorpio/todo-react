import { useEffect, useState } from 'react'
import CreateTaskDialog from './components/CreateTaskDialog.jsx'
import TaskDetailsDialog from './components/TaskDetailsDialog.jsx'
import TaskList from './components/TaskList.jsx'
import { createSampleTasks } from './sampleTasks.js'
import { loadTasks, saveTasks } from './storage.js'
import { completeTask, describeProgress, removeTask, reopenTask } from './tasks.js'

/**
 * Functional component representing the main application. 
 * It manages the state of tasks and the task creation dialog, and renders the task list and the create task button.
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
      <h1>
        {/* Decorative, so the alt text is empty. The same file is the tab icon. */}
        <img className="logo" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
        To-Do List
      </h1>
      {tasks.length > 0 && <p className="progress">{describeProgress(tasks)}</p>}
      <TaskList
        tasks={tasks}
        view={view}
        onViewChange={setView}
        onOpen={setOpenId}
        onComplete={handleComplete}
        onReopen={handleReopen}
        onDelete={handleDelete}
      />
      <div className="create-bar">
        <button type="button" className="primary" onClick={() => setIsCreating(true)}>
          Create new Task
        </button>
      </div>
      <footer className="footer">
        <span>Built with React</span>
        <a href="https://github.com/Nacorpio" target="_blank" rel="noreferrer">
          Nacorpio on GitHub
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
