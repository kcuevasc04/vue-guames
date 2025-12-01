<template>
  <v-app-bar app color="deep-purple-darken-4" dark>
    <v-app-bar-nav-icon @click="$emit('toggle-sidebar')" />

    <v-toolbar-title>ThunderGames</v-toolbar-title>

    <v-spacer />

    <v-btn icon to="/profile">
      <v-icon>mdi-account-circle</v-icon>
    </v-btn>
  </v-app-bar>
</template>
