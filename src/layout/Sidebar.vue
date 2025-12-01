<template>
  <v-navigation-drawer
    app
    v-model="open"
    color="deep-purple-darken-3"
    dark
  >
    <v-list>
      <v-list-item to="/games" title="Juegos" prepend-icon="mdi-gamepad-variant" />
      <v-list-item to="/store" title="Tienda" prepend-icon="mdi-store" />
      <v-list-item to="/terms" title="Términos" prepend-icon="mdi-file-document" />
      <v-divider class="my-4" />
      <!-- Logout removed from sidebar to avoid duplication with profile actions -->
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
const open = defineModel()
</script>

