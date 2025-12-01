<script setup>
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'

import Navbar from './layout/Navbar.vue'
import Sidebar from './layout/Sidebar.vue'

const route = useRoute()
const sidebarOpen = ref(false)

// Ocultar navbar y sidebar en páginas de autenticación
const showLayout = computed(() => {
  const authPages = ['/login', '/register', '/forgot-password']
  return !authPages.includes(route.path)
})
</script>

<template>
  <v-app>

    <Navbar
      v-if="showLayout"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
    />

    <Sidebar
      v-if="showLayout"
      v-model="sidebarOpen"
    />

    <v-main :style="{ padding: 0 }">
      <router-view />
    </v-main>

  </v-app>
</template>
