import { useState } from 'react'
import CreateTaskDialog from './components/CreateTaskDialog.jsx'
import TaskList from './components/TaskList.jsx'

function App() {
  const [tasks, setTasks] = useState([])
  const [isCreating, setIsCreating] = useState(false)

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
