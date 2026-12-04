import { useEffect, useRef, useState } from 'react'
import {
  DEFAULT_COLOR,
  DESCRIPTION_MAX_LENGTH,
  TITLE_MAX_LENGTH,
  buildTask,
  toDateString,
  validateTask,
} from '../tasks.js'
import { useToday } from '../useToday.js'

// Represents an empty input state for the task creation form.
const emptyInput = { title: '', description: '', startDate: '', dueDate: '', color: DEFAULT_COLOR }

function inputFromTask(task) {
  return task
    ? {
        title: task.title,
        description: task.description,
        startDate: task.startDate,
        dueDate: task.dueDate,
        color: task.color,
      }
    : emptyInput
}

/**
 * Creates a dialog for creating a new task. 
 * The dialog is controlled by the `open` prop, and it calls `onCreate` with the new task when the form is submitted. 
 * It also calls `onClose` when the dialog is closed.
 * @param {*} param0 The props: open, task, onCreate, onUpdate and onClose.
 * @returns The dialog element with the form for creating a new task.
 */
function CreateTaskDialog({ open, task = null, onCreate, onUpdate, onClose }) {
  // Reference to the dialog element, used to open and close it programmatically.
  const dialogRef = useRef(null)

  // State for the input values and validation errors.
  const [input, setInput] = useState(() => inputFromTask(task))
  const [errors, setErrors] = useState({})

  // The earliest dates the date pickers offer.
  const today = useToday()
  const earliestDueDate = task ? input.startDate || undefined : input.startDate > today ? input.startDate : today

  // Effect to open or close the dialog based on the `open` prop.
  useEffect(() => 
  {
    const dialog = dialogRef.current

    /*
    * If the `open` prop is true and the dialog is not already open, show the dialog.
    */
    if (open && !dialog.open)
      dialog.showModal()

    /*
    * If the `open` prop is false and the dialog is currently open, close the dialog.
    */
    if (!open && dialog.open)
      dialog.close()
  },
  [open])


  /**
   * Handles changes to the input fields by updating the corresponding state.
   * @param {*} event 
   */
  function handleChange(event) {
    const { name, value } = event.target

    setInput({ ...input, [name]: value })
  }

  /**
   * Handles closing the dialog by resetting the input and errors, and calling the `onClose` callback.
   */
  function handleClose() {
    setInput(emptyInput)
    setErrors({})

    onClose()
  }


  /**
   * Handles form submission by validating the input, creating a new task if valid, and closing the dialog.
   * @param {*} event 
   * @returns 
   */
  function handleSubmit(event) {
    // Prevent the default form submission behavior to avoid page reload.
    event.preventDefault()

    // Validate the input and set any found errors.
    const found = validateTask(input, toDateString(new Date()), Boolean(task))

    // Update the errors state with any validation errors found.
    setErrors(found)

    // If there are no validation errors, create a new task and call the `onCreate` callback, then close the dialog.
    if (Object.keys(found).length > 0)
      return

    if (task) onUpdate(task.id, input)
    else onCreate(buildTask(input, crypto.randomUUID()))

    handleClose()
  }


  return (
    <dialog ref={dialogRef} onClose={handleClose}>
      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <h2>{task ? 'Edit Task' : 'Create new Task'}</h2>

        <label>
          Title
          <input
            name="title"
            maxLength={TITLE_MAX_LENGTH}
            value={input.title}
            onChange={handleChange}
          />
        </label>
        {errors.title && <p className="error" role="alert">{errors.title}</p>}

        <label>
          Description
          <textarea
            name="description"
            rows="3"
            maxLength={DESCRIPTION_MAX_LENGTH}
            value={input.description}
            onChange={handleChange}
          />
        </label>

        <label>
          Start date
          <input
            type="date"
            name="startDate"
            min={task ? undefined : today}
            value={input.startDate}
            onChange={handleChange}
          />
        </label>
        {errors.startDate && <p className="error" role="alert">{errors.startDate}</p>}

        <label>
          Due date
          <input
            type="date"
            name="dueDate"
            min={earliestDueDate}
            value={input.dueDate}
            onChange={handleChange}
          />
        </label>
        {errors.dueDate && <p className="error" role="alert">{errors.dueDate}</p>}

        <label>
          Color
          <input type="color" name="color" value={input.color} onChange={handleChange} />
        </label>

        <div className="actions">
          <button type="button" onClick={handleClose}>Cancel</button>
          <button type="submit" className="accent">{task ? 'Save changes' : 'Create'}</button>
        </div>
      </form>
    </dialog>
  )
}

export default CreateTaskDialog
