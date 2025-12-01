<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

function goBack() {
  router.push("/games")
}
</script>

<template>
  <div class="terms-bg">
    <v-container class="terms-container">
      <v-btn icon @click="goBack" class="back-btn">
        <v-icon color="#30F2F2">mdi-arrow-left</v-icon>
      </v-btn>
      <h1 class="terms-title">Terms & Conditions</h1>
      <div class="terms-content">
        <p>Coming soon...</p>
      </div>
    </v-container>
  </div>
</template>

<style scoped>
.terms-bg {
  min-height: 100vh;
  background: linear-gradient(145deg, #070F26, #261E59);
  padding: 40px 0;
}

.terms-container {
  max-width: 1200px;
}

.back-btn {
  margin-bottom: 30px;
}

.terms-title {
  color: #C752F3;
  font-size: 2.5rem;
  font-weight: bold;
  text-shadow: 0 0 15px #C752F3;
  margin-bottom: 30px;
}

.terms-content {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
}
</style>