import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/work',
    name: 'work',
    component: () => import('@/views/WorkView.vue')
  },
  {
    path: '/playground',
    name: 'playground',
    component: () => import('@/views/PlaygroundView.vue')
  },
  {
    path: '/atelier',
    name: 'atelier',
    component: () => import('@/views/AtelierView.vue')
  },
  {
    path: '/connect',
    name: 'connect',
    component: () => import('@/views/ConnectView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
