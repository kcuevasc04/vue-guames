<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

function goBack() {
  router.push("/games")
}
</script>

<template>
  <div class="store-bg">
    <v-container class="store-container">
      <v-btn icon @click="goBack" class="back-btn">
        <v-icon color="#30F2F2">mdi-arrow-left</v-icon>
      </v-btn>
      <h1 class="store-title">Store</h1>
      <p class="store-subtitle">Coming soon...</p>
    </v-container>
  </div>
</template>

<style scoped>
.store-bg {
  min-height: 100vh;
  background: linear-gradient(145deg, #070F26, #261E59);
  padding: 40px 0;
}

.store-container {
  max-width: 1200px;
}

.back-btn {
  margin-bottom: 30px;
}

.store-title {
  color: #C752F3;
  font-size: 2.5rem;
  font-weight: bold;
  text-shadow: 0 0 15px #C752F3;
  margin-bottom: 20px;
}

.store-subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.2rem;
}
</style>