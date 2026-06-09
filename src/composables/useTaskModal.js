import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTasksStore } from '../stores/tasks'

/**
 * Shared modal + CRUD handlers for task list views.
 */
export function useTaskModal({ allowAdd = true, redirectOnUncomplete = false } = {}) {
  const store = useTasksStore()
  const router = useRouter()
  const modalOpen = ref(false)
  const editingTask = ref(null)

  function openAdd() {
    if (!allowAdd) return
    editingTask.value = null
    modalOpen.value = true
  }

  function openEdit(task) {
    editingTask.value = task
    modalOpen.value = true
  }

  function closeModal() {
    modalOpen.value = false
    editingTask.value = null
  }

  function handleSubmit(payload) {
    const wasCompleted = editingTask.value?.status === 'completed'

    if (editingTask.value) {
      store.updateTask(editingTask.value.id, payload)
      if (redirectOnUncomplete && wasCompleted && payload.status !== 'completed') {
        router.push('/')
      }
    } else if (allowAdd) {
      store.addTask(payload)
    }

    closeModal()
  }

  function handleDelete(task) {
    if (confirm(`Delete "${task.title}"?`)) {
      store.deleteTask(task.id)
    }
  }

  return {
    modalOpen,
    editingTask,
    openAdd,
    openEdit,
    closeModal,
    handleSubmit,
    handleDelete,
  }
}
