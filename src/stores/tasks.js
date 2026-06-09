import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  STATUSES,
  normalizeStatus,
  parseDueDateMs,
} from '../utils/taskStatus'

const STORAGE_KEY = 'task-dashboard-tasks'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }
  return [
    {
      id: crypto.randomUUID(),
      title: 'Review project requirements',
      description: 'Read the hiring exercise spec and note acceptance criteria.',
      status: 'pending',
      dueDate: '2026-06-15',
    },
    {
      id: crypto.randomUUID(),
      title: 'Implement Pinia store',
      description: 'CRUD, filters, and localStorage persistence.',
      status: 'in-progress',
      dueDate: '2026-06-10',
    },
    {
      id: crypto.randomUUID(),
      title: 'Polish responsive UI',
      description: 'Verify layout on mobile and desktop.',
      status: 'completed',
      dueDate: '2026-06-08',
    },
  ]
}

function persist(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export { STATUSES }

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref(loadTasks())
  const statusFilter = ref('all')
  const sortDirection = ref('asc')

  const statusCounts = computed(() => ({
    pending: tasks.value.filter((t) => t.status === 'pending').length,
    inProgress: tasks.value.filter((t) => t.status === 'in-progress').length,
    completed: tasks.value.filter((t) => t.status === 'completed').length,
  }))

  function applyFilters(list, { statusOnly } = {}) {
    let result = [...list]

    if (statusOnly) {
      result = result.filter((t) => t.status === 'completed')
    } else if (statusFilter.value !== 'all') {
      result = result.filter((t) => t.status === statusFilter.value)
    }

    result.sort((a, b) => {
      const da = parseDueDateMs(a.dueDate)
      const db = parseDueDateMs(b.dueDate)
      const aMs = da ?? Number.MAX_SAFE_INTEGER
      const bMs = db ?? Number.MAX_SAFE_INTEGER
      return sortDirection.value === 'asc' ? aMs - bMs : bMs - aMs
    })

    return result
  }

  const filteredTasks = computed(() => applyFilters(tasks.value))

  const completedTasks = computed(() =>
    applyFilters(tasks.value, { statusOnly: true })
  )

  function addTask(payload) {
    const task = {
      id: crypto.randomUUID(),
      title: payload.title.trim(),
      description: (payload.description || '').trim(),
      status: normalizeStatus(payload.status),
      dueDate: payload.dueDate,
    }
    tasks.value.push(task)
    persist(tasks.value)
    return task
  }

  function updateTask(id, payload) {
    const index = tasks.value.findIndex((t) => t.id === id)
    if (index === -1) return
    tasks.value[index] = {
      ...tasks.value[index],
      title: payload.title.trim(),
      description: (payload.description || '').trim(),
      status: normalizeStatus(payload.status, tasks.value[index].status),
      dueDate: payload.dueDate,
    }
    persist(tasks.value)
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
    persist(tasks.value)
  }

  function setStatusFilter(value) {
    statusFilter.value = value
  }

  function setSortDirection(value) {
    sortDirection.value = value
  }

  return {
    tasks,
    statusFilter,
    sortDirection,
    statusCounts,
    filteredTasks,
    completedTasks,
    addTask,
    updateTask,
    deleteTask,
    setStatusFilter,
    setSortDirection,
  }
})
