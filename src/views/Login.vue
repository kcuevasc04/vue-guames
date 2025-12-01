<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const email = ref("")
const password = ref("")

function login() {
  router.push("/games")
}
</script>

<template>
  <div class="login-bg">
    <v-container class="fill-height d-flex justify-center align-center flex-column">
      <img src="/logo.png" alt="Logo" class="logo mb-4" />
      <v-card class="login-card pa-6" elevation="12">
        <h2 class="text-h5 text-center mb-6 title">ThunderGames</h2>

        <v-text-field
          v-model="email"
          label="Correo electrónico"
          type="email"
          variant="outlined"
          class="neon-input mb-4"
        />

        <v-text-field
          v-model="password"
          label="Contraseña"
          type="password"
          variant="outlined"
          class="neon-input mb-6"
        />

        <v-btn class="neon-btn" block size="large" @click="login">
          Entrar
        </v-btn>
      </v-card>
    </v-container>
  </div>
</template>

<style scoped>

/* 🎮 Fondo gamer con tus colores */
.login-bg {
  min-height: 100vh;
  background: linear-gradient(145deg, #070F26, #261E59);
  display: flex;
}

/* 🖼️ Logo */
.logo {
  max-width: 200px;
  height: auto;
  filter: drop-shadow(0 0 15px #C752F3);
  margin-bottom: 20px;
}

/* 💜 Card con borde y glow */
.login-card {
  width: 100%;
  max-width: 420px;
  background: rgba(7, 15, 38, 0.8);
  border: 2px solid #C752F3;
  box-shadow: 0 0 25px #C752F3AA;
  backdrop-filter: blur(6px);
  border-radius: 18px;
}

/* 🔥 Título con glow */
.title {
  color: #C752F3;
  font-weight: bold;
  text-shadow: 0 0 12px #C752F3;
}

/* ✨ Inputs neon al enfocar */
.neon-input :deep(.v-field__outline) {
  border-color: #30F2F2 !important;
}

.neon-input :deep(.v-field__input) {
  color: #30F2F2 !important;
}

.neon-input :deep(.v-label) {
  color: #C752F3 !important;
}

/* Glow al hacer focus */
.neon-input :deep(.v-field--focused .v-field__outline) {
  border-color: #30F2F2 !important;
  box-shadow: 0 0 12px #30F2F2;
}

/* ⚡ Botón neon */
.neon-btn {
  background: linear-gradient(90deg, #C752F3, #30F2F2);
  color: white;
  font-weight: bold;
  letter-spacing: 1px;
  box-shadow: 0 0 14px #C752F3;
  transition: 0.2s;
}

.neon-btn:hover {
  box-shadow: 0 0 22px #C752F3;
  transform: scale(1.03);
}

</style>
