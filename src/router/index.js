import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue')
  },
  // {
  //   path: '/servers',
  //   name: 'servers',
  //   component: () => import('@/views/ServersView.vue')
  // },
  // Добавь остальные роуты по аналогии
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router