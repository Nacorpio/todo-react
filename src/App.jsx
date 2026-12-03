import { useState } from 'react'
import CreateTaskDialog from './components/CreateTaskDialog.jsx'
import TaskDetailsDialog from './components/TaskDetailsDialog.jsx'
import TaskList from './components/TaskList.jsx'
import { completeTask, removeTask } from './tasks.js'

/**
 * Functional component representing the main application. 
 * It manages the state of tasks and the task creation dialog, and renders the task list and the create task button.
 * @returns 
 */
function App() {
  const [tasks, setTasks] = useState([])
  const [isCreating, setIsCreating] = useState(false)
  const [openId, setOpenId] = useState(null)
  const openTask = tasks.find((task) => task.id === openId) ?? null

  /*
    * Handles the creation of a new task by adding it to the current list of tasks.
    * @param {Object} task The new task object to add to the list.
  */
  function handleCreate(task) {
    setTasks((current) => [...current, task])
  }

  function handleComplete(id) {
    setTasks((current) => completeTask(current, id))
  }

  function handleDelete(id) {
    setTasks((current) => removeTask(current, id))
  }

  return (
    <main>
      <h1>To-Do List</h1>
      <TaskList tasks={tasks} onOpen={setOpenId} />
      <button type="button" className="primary" onClick={() => setIsCreating(true)}>
        Create new Task
      </button>
      <CreateTaskDialog
        open={isCreating}
        onCreate={handleCreate}
        onClose={() => setIsCreating(false)}
      />
      <TaskDetailsDialog
        task={openTask}
        onComplete={handleComplete}
        onDelete={handleDelete}
        onClose={() => setOpenId(null)}
      />
    </main>
  )
}

export default App
