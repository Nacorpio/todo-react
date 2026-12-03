# To-Do List: design

Status: approved 2026-12-03, including the proposed additions. Due 2026-12-04.

## Intent

A To-Do List for people who want to keep track of a set of tasks. This is the Module 2 Selected Frontend Project (Project 4).

## Version 1

- One main view: the task list, with a "Create new Task" button under it.
- "Create new Task" opens a dialog with title, description, start date (optional), due date and color.
- The list has five groups:
  - **Overdue**: not completed, due date is earlier than today.
  - **Due today**: not completed, due date is today.
  - **Pending**: not completed, due date is later or missing.
  - **Upcoming**: not completed, start date is later than today, with or without a due date. Sorted by start date.
  - **Completed**: collapsed by default.
- Opening a task shows its details and a "Mark as complete" button. Every task is completed by hand.
- Tasks are saved in `localStorage` and are still there after the browser is closed.

### Additions (confirmed)

- Delete a task, with a confirmation.
- Title is required. Whitespace alone does not count. Everything else is optional.
- An empty group shows a short message.
- If the saved data is missing or unreadable, the app starts with an empty list and does not crash.

## Not in version 1

Editing a task, reopening a completed task, more task fields, search and filtering, dark mode, accounts, sync between devices.

## Approaches to saving

| Option | Trade-off |
|---|---|
| **`localStorage` (chosen)** | No server or accounts. Tasks stay in one browser on one device. |
| Hosted database (Firebase, Supabase) | Syncs between devices. Needs sign-in, access rules and async error handling. |
| Own ASP.NET Core API and database | Syncs between devices. Needs a backend to build and host. Later modules. |

`localStorage` was chosen because the project is due on 2026-12-04.

## How it is built (proposed)

- React with JavaScript on Vite. Plain CSS with Flexbox. No router and no UI library.
- The dialog uses the HTML `<dialog>` element.
- `App` holds one array of tasks in state.
- Task: `id`, `title`, `description`, `startDate` (`"YYYY-MM-DD"` or empty), `dueDate` (`"YYYY-MM-DD"` or empty), `color`, `completed`.
- The group of a task is calculated while rendering. It is never stored.
- Components: `App`, `TaskList`, `TaskGroup` (used four times), `TaskItem`, `CreateTaskDialog`, `TaskDetailsDialog`.
- All reading and writing of `localStorage` is in one file.
- Layout works on desktop, tablet and mobile.

## Build order

Each step ends with a working app and a commit.

1. Show hard-coded tasks in the four groups.
2. Create a task with the dialog.
3. Open a task and mark it complete.
4. Save and load with `localStorage`.
5. Delete a task.
6. Styling and responsive layout.
7. README, public GitHub repository, deployment, test of the live URL.
8. Presentation preparation.

## Spec requirements to meet

From "Project 4 – Selected Frontend Project": a defined idea and plan or wireframe; user interaction and meaningful functionality; components, props, state, events, conditional rendering and reusable components; desktop, tablet and mobile; public GitHub repository with README (description, technologies, setup); a deployed, publicly accessible app. Deliverables: repository URL, live URL and a short project description.

## Wireframe

```
To-Do List
├─ Overdue
│    [color] Title                 due date
├─ Due today
│    [color] Title
├─ Pending
│    [color] Title                 due date or none
├─ ▸ Completed (collapsed)
└─ [ Create new Task ]
```

## Left to the builder

Color choices, spacing, wording of empty-group messages, and the deployment platform (GitHub Pages, Netlify or Vercel).
