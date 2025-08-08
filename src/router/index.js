import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/servers',
    name: 'servers',
    component: () => import('@/views/ServersView.vue')
  },
  {
    path: '/servers/:id',
    name: 'server-detail',
    component: () => import('@/views/ServerDetailView.vue'),
    props: true
  },
  {
    path: '/data-centers',
    name: 'data-centers',
    component: () => import('@/views/DataCentersView.vue')
  },
  {
    path: '/news',
    name: 'news',
    component: () => import('@/views/NewsView.vue')
  },
  {
    path: '/news/:id',
    name: 'news-detail',
    component: () => import('@/views/NewsDetailView.vue'),
    props: true
  },
  {
    path: '/dedicates',
    name: 'dedicates',
    component: () => import('@/views/DedicatesView.vue')
  },
  {
    path: '/about-us',
    name: 'about-us',
    component: () => import('@/views/AboutUsView.vue')
  },
  {
    path: '/web-hosting',
    name: 'web-hosting',
    component: () => import('@/views/WebHostingView.vue')
  },
  {
    path: '/vpn',
    name: 'vpn',
    component: () => import('@/views/VpnView.vue')
  },
  {
    path: '/vps',
    name: 'vps',
    component: () => import('@/views/VpsView.vue')
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: () => import('@/views/ContactsView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router