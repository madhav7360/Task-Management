# Task Management Dashboard

Vue 3 + JavaScript task management dashboard with CRUD, filtering, and local persistence.

**Live demo:** https://task-management-lac-eta.vercel.app/

## Stack

- Vue 3 (Composition API, `<script setup>`)
- Vite
- Pinia (state + localStorage)
- Vue Router (`/` and `/completed`)

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Features

- View, add, edit, delete tasks (title, description, status, dueDate)
- Validation: title and dueDate required
- Filter by status, sort by dueDate
- Status summary counts (Pending / In Progress / Completed)
- Routes: All Tasks, Completed Tasks
- Tasks persist in `localStorage` (`task-dashboard-tasks`)

## Project structure

```
src/
  components/   TaskCard, TaskForm, TaskFilters, StatusSummary, AppModal
  composables/  useTaskModal.js
  stores/       tasks.js (Pinia)
  utils/        taskStatus.js
  views/        AllTasksView, CompletedTasksView
  router/       index.js
```
