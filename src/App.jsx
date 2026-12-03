import TaskList from './components/TaskList.jsx'
import { toDateString } from './tasks.js'

function daysFromToday(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toDateString(date)
}

// Temporary sample data. Replaced by state when tasks can be created.
const sampleTasks = [
  { id: '1', title: 'Hand in report', description: '', dueDate: daysFromToday(-2), color: '#d64545', completed: false },
  { id: '2', title: 'Prepare presentation', description: '', dueDate: daysFromToday(0), color: '#e8a33d', completed: false },
  { id: '3', title: 'Buy milk', description: '', dueDate: '', color: '#3d7be8', completed: false },
  { id: '4', title: 'Plan the project', description: '', dueDate: daysFromToday(-1), color: '#3da66b', completed: true },
]

function App() {
  return (
    <main>
      <h1>To-Do List</h1>
      <TaskList tasks={sampleTasks} onOpen={() => {}} />
    </main>
  )
}

export default App
