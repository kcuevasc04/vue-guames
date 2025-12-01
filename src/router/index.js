import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/Login.vue'
import Games from '../views/Games.vue'
import Profile from '../views/Profile.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: Login },
  { path: '/games', name: 'games', component: Games },
  { path: '/profile', name: 'profile', component: Profile },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
