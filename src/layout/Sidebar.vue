<template>
  <v-navigation-drawer
    app
    v-model="open"
    color="deep-purple-darken-3"
    dark
  >
    <v-list>
      <v-list-item to="/games" title="Juegos" prepend-icon="mdi-gamepad-variant" />
      <v-list-item to="/profile" title="Perfil" prepend-icon="mdi-account" />
      <v-divider class="my-4" />
      <v-list-item to="/login" title="Cerrar sesión" prepend-icon="mdi-logout" />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
const open = defineModel()
</script>

