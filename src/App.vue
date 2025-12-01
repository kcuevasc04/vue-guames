<script setup>
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'

import Navbar from './layout/Navbar.vue'
import Sidebar from './layout/Sidebar.vue'

const route = useRoute()
const sidebarOpen = ref(false)

// Ocultar navbar y sidebar en login
const showLayout = computed(() => route.path !== '/login')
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

    <v-main>
      <router-view />
    </v-main>

  </v-app>
</template>
