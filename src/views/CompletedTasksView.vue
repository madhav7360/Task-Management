<script setup>
import { useTasksStore } from '../stores/tasks'
import { useTaskModal } from '../composables/useTaskModal'
import StatusSummary from '../components/StatusSummary.vue'
import TaskFilters from '../components/TaskFilters.vue'
import TaskCard from '../components/TaskCard.vue'
import TaskForm from '../components/TaskForm.vue'
import AppModal from '../components/AppModal.vue'

const store = useTasksStore()
const {
  modalOpen,
  editingTask,
  openEdit,
  closeModal,
  handleSubmit,
  handleDelete,
} = useTaskModal({ allowAdd: false, redirectOnUncomplete: true })
</script>

<template>
  <div class="view">
    <div class="view-toolbar">
      <h2 class="view-title">Completed Tasks</h2>
    </div>

    <StatusSummary :counts="store.statusCounts" />

    <TaskFilters
      sort-only
      :sort-direction="store.sortDirection"
      @update:sort-direction="store.setSortDirection"
    />

    <div v-if="store.completedTasks.length" class="task-grid">
      <TaskCard
        v-for="task in store.completedTasks"
        :key="task.id"
        :task="task"
        @edit="openEdit"
        @delete="handleDelete"
      />
    </div>
    <p v-else class="empty">No completed tasks yet.</p>

    <AppModal :open="modalOpen" title="Edit Task" @close="closeModal">
      <TaskForm
        v-if="editingTask"
        :initial="editingTask"
        submit-label="Update Task"
        @submit="handleSubmit"
        @cancel="closeModal"
      />
    </AppModal>
  </div>
</template>

<style scoped>
.view-toolbar {
  margin-bottom: 1.25rem;
}

.view-title {
  margin: 0;
  font-size: 1.375rem;
}
</style>
