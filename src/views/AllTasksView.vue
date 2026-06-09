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
  openAdd,
  openEdit,
  closeModal,
  handleSubmit,
  handleDelete,
} = useTaskModal({ allowAdd: true })
</script>

<template>
  <div class="view">
    <div class="view-toolbar">
      <h2 class="view-title">All Tasks</h2>
      <button type="button" class="btn btn-primary" @click="openAdd">+ Add Task</button>
    </div>

    <StatusSummary :counts="store.statusCounts" />

    <TaskFilters
      :status-filter="store.statusFilter"
      :sort-direction="store.sortDirection"
      @update:status-filter="store.setStatusFilter"
      @update:sort-direction="store.setSortDirection"
    />

    <div v-if="store.filteredTasks.length" class="task-grid">
      <TaskCard
        v-for="task in store.filteredTasks"
        :key="task.id"
        :task="task"
        @edit="openEdit"
        @delete="handleDelete"
      />
    </div>
    <p v-else class="empty">No tasks match your filters.</p>

    <AppModal
      :open="modalOpen"
      :title="editingTask ? 'Edit Task' : 'Add Task'"
      @close="closeModal"
    >
      <TaskForm
        :initial="editingTask"
        :submit-label="editingTask ? 'Update Task' : 'Add Task'"
        @submit="handleSubmit"
        @cancel="closeModal"
      />
    </AppModal>
  </div>
</template>

<style scoped>
.view-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.view-title {
  margin: 0;
  font-size: 1.375rem;
}
</style>
