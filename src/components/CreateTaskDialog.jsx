import { useEffect, useRef, useState } from 'react'
import { DEFAULT_COLOR, buildTask, toDateString, validateTask } from '../tasks.js'

const emptyInput = { title: '', description: '', dueDate: '', color: DEFAULT_COLOR }

function CreateTaskDialog({ open, onCreate, onClose }) {
  const dialogRef = useRef(null)
  const [input, setInput] = useState(emptyInput)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleChange(event) {
    const { name, value } = event.target
    setInput({ ...input, [name]: value })
  }

  function handleClose() {
    setInput(emptyInput)
    setErrors({})
    onClose()
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateTask(input, toDateString(new Date()))
    setErrors(found)
    if (Object.keys(found).length > 0) return

    onCreate(buildTask(input, crypto.randomUUID()))
    handleClose()
  }

  return (
    <dialog ref={dialogRef} onClose={handleClose}>
      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <h2>Create new Task</h2>

        <label>
          Title
          <input name="title" value={input.title} onChange={handleChange} />
        </label>
        {errors.title && <p className="error" role="alert">{errors.title}</p>}

        <label>
          Description
          <textarea name="description" rows="3" value={input.description} onChange={handleChange} />
        </label>

        <label>
          Due date
          <input type="date" name="dueDate" value={input.dueDate} onChange={handleChange} />
        </label>
        {errors.dueDate && <p className="error" role="alert">{errors.dueDate}</p>}

        <label>
          Color
          <input type="color" name="color" value={input.color} onChange={handleChange} />
        </label>

        <div className="actions">
          <button type="button" onClick={handleClose}>Cancel</button>
          <button type="submit">Create</button>
        </div>
      </form>
    </dialog>
  )
}

export default CreateTaskDialog
