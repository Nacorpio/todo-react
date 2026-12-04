# To-Do List

Selected Frontend Project (Module 2, Project 4), built with React.

## Purpose

A to-do list for people who want to keep track of a set of tasks, and see at a glance what is urgent and what can wait.

## Features

- Create a task with a title, description, start date, due date and color
- Input validation: a title is required, dates cannot be in the past, and the due date cannot be before the start date
- Tasks grouped as Overdue, Due today, Pending, Upcoming and Completed
- Open a task to see its details, mark it as complete or delete it
- Complete or delete a task with buttons that appear when you hover over it
- Search tasks by title
- Edit an existing task
- Overview counts for active, overdue, due today and completed tasks
- Replace the list with demonstration tasks, after a confirmation
- See how many tasks are completed
- See today's date and the next deadline, and open that task from there
- Undo completing a task
- Separate tabs for active and completed tasks
- Overdue and pending tasks sorted by due date
- Relative dates such as "Due tomorrow", plus duration and time left
- Tasks are still there after a page reload

## Technologies

- React 19
- Vite
- JavaScript, HTML, CSS (Flexbox and Grid)
- Vitest
- Oxlint
- GitHub Actions and GitHub Pages

## How to run

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

Other scripts:

- `npm run build`: create a production build in `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: check the code
- `npm test`: run the unit tests

## How data is saved

Tasks are saved in the browser's `localStorage` under the key `todo-react.tasks`. They stay on that browser and device only.

## Live demo

https://nacorpio.github.io/todo-react/
