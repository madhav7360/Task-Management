export const STATUSES = ['pending', 'in-progress', 'completed']

const STATUS_LABELS = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
}

export function getStatusLabel(status) {
  return STATUS_LABELS[status] ?? 'Unknown'
}

export function getStatusOptions({ includeAll = false } = {}) {
  const options = STATUSES.map((value) => ({
    value,
    label: getStatusLabel(value),
  }))
  if (includeAll) {
    return [{ value: 'all', label: 'All' }, ...options]
  }
  return options
}

export function normalizeStatus(status, fallback = 'pending') {
  return STATUSES.includes(status) ? status : fallback
}

export function parseDueDateMs(value) {
  const ms = new Date(value).getTime()
  return Number.isNaN(ms) ? null : ms
}
