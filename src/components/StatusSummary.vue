<script setup>
defineProps({
  counts: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="summary" aria-label="Task status summary">
    <div class="summary-card pending">
      <span class="summary-value">{{ counts.pending }}</span>
      <span class="summary-label">Pending</span>
    </div>
    <div class="summary-card in-progress">
      <span class="summary-value">{{ counts.inProgress }}</span>
      <span class="summary-label">In Progress</span>
    </div>
    <div class="summary-card completed">
      <span class="summary-value">{{ counts.completed }}</span>
      <span class="summary-label">Completed</span>
    </div>
  </section>
</template>

<style scoped>
.summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.summary-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.summary-card.pending {
  border-left: 4px solid #f59e0b;
}

.summary-card.in-progress {
  border-left: 4px solid #3b82f6;
}

.summary-card.completed {
  border-left: 4px solid #22c55e;
}

.summary-value {
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
}

.summary-label {
  font-size: 0.875rem;
  color: var(--text-muted);
}

@media (max-width: 600px) {
  .summary {
    grid-template-columns: 1fr;
  }
}
</style>
