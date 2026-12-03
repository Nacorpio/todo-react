import { useEffect, useRef } from 'react'
import { confirmDelete } from '../tasks.js'
import { useToday } from '../useToday.js'
import { getTaskDuration, getDueStatus } from '../utils/taskDates'

/**
 * Shows the details of one task, with actions to complete or delete it.
 * The dialog is open when `task` is set.
 * @param {*} props The props: task, onComplete, onReopen, onDelete and onClose.
 */
function TaskDetailsDialog({ task, onComplete, onReopen, onDelete, onClose }) {
  const dialogRef = useRef(null)
  const today = useToday()

  useEffect(() => 
  {
    const dialog = dialogRef.current

    if (task && !dialog.open) dialog.showModal()
    if (!task && dialog.open) dialog.close()
  }, 
  [task])

  function handleComplete() {
    onComplete(task.id)
    onClose()
  }

  function handleReopen() {
    onReopen(task.id)
    onClose()
  }

  function handleDelete() {
    if (!confirmDelete(task)) return

    onDelete(task.id)
    onClose()
  }

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      {task && (
        <div className="task-form">
          <h2 className="details-title">
            <span className="task-color" style={{ backgroundColor: task.color }} />
            <span className="task-title">{task.title}</span>
          </h2>
          <p className="details-description">{task.description || 'No description.'}</p>
          <dl>
            {task.createdDate && (
              <>
                <dt>Created date</dt>
                <dd>{task.createdDate}</dd>
              </>
            )}

            {task.startDate && (
              <>
                <dt>Start date</dt>
                <dd>{task.startDate}</dd>
              </>
            )}

            {task.dueDate && !task.completed && (
              <>
                <dt>Due date</dt>
                <dd>{task.dueDate}</dd>
              </>
            )}

            {task.completedDate && (
              <>
                <dt>Completed date</dt>
                <dd>{task.completedDate}</dd>
              </>
            )}

            <dt>Status</dt>
            <dd>{task.completed ? 'Completed' : 'Not completed'}</dd>

            {task.startDate && task.dueDate && (
              <>
                <dt>Duration</dt>
                <dd>{getTaskDuration(task)}</dd>
              </>
            )}
            {task.dueDate && !task.completed && (
              <>
                <dt>Time left</dt>
                <dd>{getDueStatus(task, today)}</dd>
              </>
            )}
          </dl>

          <div className="actions">
            <button type="button" className="danger" onClick={handleDelete}>Delete</button>
            <button type="button" onClick={onClose}>Close</button>
            {task.completed ? (
              <button type="button" className="accent" onClick={handleReopen}>Undo completion</button>
            ) : (
              <button type="button" className="accent" onClick={handleComplete}>Mark as complete</button>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

export default TaskDetailsDialog
