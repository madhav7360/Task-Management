import { createRouter, createWebHistory } from 'vue-router'
import AllTasksView from '../views/AllTasksView.vue'
import CompletedTasksView from '../views/CompletedTasksView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'all-tasks', component: AllTasksView },
    { path: '/completed', name: 'completed-tasks', component: CompletedTasksView },
  ],
})

export default router
