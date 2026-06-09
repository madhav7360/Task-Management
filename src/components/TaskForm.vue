<script setup>
import { ref, watch } from 'vue'
import { getStatusOptions } from '../utils/taskStatus'

const props = defineProps({
  initial: {
    type: Object,
    default: null,
  },
  submitLabel: {
    type: String,
    default: 'Save Task',
  },
})

const emit = defineEmits(['submit', 'cancel'])

const title = ref('')
const description = ref('')
const status = ref('pending')
const dueDate = ref('')
const errors = ref({})

const statusOptions = getStatusOptions()

function resetForm(data = null) {
  title.value = data?.title ?? ''
  description.value = data?.description ?? ''
  status.value = data?.status ?? 'pending'
  dueDate.value = data?.dueDate ?? ''
  errors.value = {}
}

watch(
  () => props.initial,
  (val) => resetForm(val),
  { immediate: true }
)

watch(title, (val) => {
  if (errors.value.title && val.trim()) {
    const { title: _, ...rest } = errors.value
    errors.value = rest
  }
})

watch(dueDate, (val) => {
  if (errors.value.dueDate && val) {
    const { dueDate: _, ...rest } = errors.value
    errors.value = rest
  }
})

function validate() {
  const next = {}
  if (!title.value.trim()) next.title = 'Title is required.'
  if (!dueDate.value) next.dueDate = 'Due date is required.'
  errors.value = next
  return Object.keys(next).length === 0
}

function handleSubmit() {
  if (!validate()) return
  emit('submit', {
    title: title.value,
    description: description.value,
    status: status.value,
    dueDate: dueDate.value,
  })
}
</script>

<template>
  <form class="task-form" @submit.prevent="handleSubmit">
    <div class="field">
      <label for="task-title">Title <span class="required">*</span></label>
      <input
        id="task-title"
        v-model="title"
        type="text"
        placeholder="What needs to be done?"
        :aria-invalid="!!errors.title"
      />
      <p v-if="errors.title" class="error">{{ errors.title }}</p>
    </div>

    <div class="field">
      <label for="task-description">Description</label>
      <textarea
        id="task-description"
        v-model="description"
        rows="3"
        placeholder="Optional details..."
      />
    </div>

    <div class="field-row">
      <div class="field">
        <label for="task-status">Status</label>
        <select id="task-status" v-model="status">
          <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </div>

      <div class="field">
        <label for="task-due">Due date <span class="required">*</span></label>
        <input
          id="task-due"
          v-model="dueDate"
          type="date"
          :aria-invalid="!!errors.dueDate"
        />
        <p v-if="errors.dueDate" class="error">{{ errors.dueDate }}</p>
      </div>
    </div>

    <div class="form-actions">
      <button type="button" class="btn btn-ghost" @click="emit('cancel')">Cancel</button>
      <button type="submit" class="btn btn-primary">{{ submitLabel }}</button>
    </div>
  </form>
</template>

<style scoped>
.task-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-muted);
}

.required {
  color: #ef4444;
}

input,
textarea,
select {
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  font-size: 0.9375rem;
  font-family: inherit;
}

input[aria-invalid='true'],
textarea[aria-invalid='true'] {
  border-color: #ef4444;
}

.error {
  margin: 0;
  font-size: 0.8125rem;
  color: #ef4444;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

@media (max-width: 500px) {
  .field-row {
    grid-template-columns: 1fr;
  }
}
</style>
