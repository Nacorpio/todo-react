import { useState } from 'react'
import CreateTaskDialog from './components/CreateTaskDialog.jsx'
import TaskList from './components/TaskList.jsx'

/**
 * Functional component representing the main application. 
 * It manages the state of tasks and the task creation dialog, and renders the task list and the create task button.
 * @returns 
 */
function App() {
  const [tasks, setTasks] = useState([])
  const [isCreating, setIsCreating] = useState(false)

  /*
    * Handles the creation of a new task by adding it to the current list of tasks.
    * @param {Object} task The new task object to add to the list.
  */
  function handleCreate(task) {
    setTasks((current) => [...current, task])
  }

  return (
    <main>
      <h1>To-Do List</h1>
      <TaskList tasks={tasks} onOpen={() => {}} />
      <button type="button" className="primary" onClick={() => setIsCreating(true)}>
        Create new Task
      </button>
      <CreateTaskDialog
        open={isCreating}
        onCreate={handleCreate}
        onClose={() => setIsCreating(false)}
      />
    </main>
  )
}

export default App
