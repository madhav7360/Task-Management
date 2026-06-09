<script setup>
import { getStatusOptions } from '../utils/taskStatus'

defineProps({
  statusFilter: { type: String, default: 'all' },
  sortDirection: { type: String, required: true },
  sortOnly: { type: Boolean, default: false },
})

const emit = defineEmits(['update:statusFilter', 'update:sortDirection'])

const statusOptions = getStatusOptions({ includeAll: true })
</script>

<template>
  <div class="filters">
    <label v-if="!sortOnly" class="filter-field">
      <span>Filter by status</span>
      <select
        :value="statusFilter"
        @change="emit('update:statusFilter', $event.target.value)"
      >
        <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
    </label>

    <label class="filter-field">
      <span>Sort by due date</span>
      <select
        :value="sortDirection"
        @change="emit('update:sortDirection', $event.target.value)"
      >
        <option value="asc">Earliest first</option>
        <option value="desc">Latest first</option>
      </select>
    </label>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.filter-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.875rem;
  color: var(--text-muted);
  min-width: 180px;
}

.filter-field select {
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  font-size: 0.9375rem;
}
</style>
