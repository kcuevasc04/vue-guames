import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/Login.vue'
import Games from '../views/Games.vue'
import Profile from '../views/Profile.vue'
import Register from '../views/Register.vue'
import ForgotPassword from '../views/ForgotPassword.vue'
import Store from '../views/Store.vue'
import Terms from '../views/Terms.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register },
  { path: '/forgot-password', name: 'forgot-password', component: ForgotPassword },
  { path: '/games', name: 'games', component: Games },
  { path: '/profile', name: 'profile', component: Profile },
  { path: '/store', name: 'store', component: Store },
  { path: '/terms', name: 'terms', component: Terms },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
