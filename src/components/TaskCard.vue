<script setup>
import { getStatusLabel } from '../utils/taskStatus'

defineProps({
  task: { type: Object, required: true },
})

const emit = defineEmits(['edit', 'delete'])

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function statusClass(status) {
  const known = ['pending', 'in-progress', 'completed']
  return known.includes(status) ? `status-${status}` : 'status-unknown'
}
</script>

<template>
  <article class="task-card" :class="statusClass(task.status)">
    <header class="task-header">
      <h3 class="task-title">{{ task.title }}</h3>
      <span class="task-status">{{ getStatusLabel(task.status) }}</span>
    </header>

    <p v-if="task.description" class="task-description">{{ task.description }}</p>

    <footer class="task-footer">
      <time :datetime="task.dueDate">Due {{ formatDate(task.dueDate) }}</time>
      <div class="task-actions">
        <button type="button" class="btn btn-ghost" @click="emit('edit', task)">
          Edit
        </button>
        <button type="button" class="btn btn-danger" @click="emit('delete', task)">
          Delete
        </button>
      </div>
    </footer>
  </article>
</template>

<style scoped>
.task-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: box-shadow 0.15s ease;
}

.task-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;
}

.task-title {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
}

.task-status {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  white-space: nowrap;
}

.status-pending .task-status {
  background: #fef3c7;
  color: #b45309;
}

.status-in-progress .task-status {
  background: #dbeafe;
  color: #1d4ed8;
}

.status-completed .task-status {
  background: #dcfce7;
  color: #15803d;
}

.status-unknown .task-status {
  background: #f1f5f9;
  color: #64748b;
}

.task-description {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9375rem;
  line-height: 1.5;
}

.task-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: auto;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border);
  font-size: 0.875rem;
  color: var(--text-muted);
}

.task-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
