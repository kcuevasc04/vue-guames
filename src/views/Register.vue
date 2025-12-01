<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const email = ref("")
const password = ref("")
const confirmPassword = ref("")
const username = ref("")

function register() {
  // TODO: Implementar lógica de registro
  router.push("/games")
}

function goToLogin() {
  router.push("/login")
}
</script>

<template>
  <div class="register-bg">
    <v-container class="fill-height d-flex justify-center align-center flex-column">
      <img src="/logo2.png" alt="Logo" class="logo mb-2" />
      <h2 class="text-h4 text-center mb-2 title">ThunderGames</h2>
      <p class="welcome-text mb-6">BIENVENIDO</p>
      <v-card class="register-card pa-6" elevation="12">
        <v-text-field
          v-model="username"
          label="Nombre de usuario"
          variant="outlined"
          class="neon-input mb-4"
        />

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
          class="neon-input mb-4"
        />

        <v-text-field
          v-model="confirmPassword"
          label="Confirmar contraseña"
          type="password"
          variant="outlined"
          class="neon-input mb-6"
        />

        <v-btn class="neon-btn" block size="large" @click="register">
          Registrarse
        </v-btn>
      </v-card>
      
      <!-- Links debajo del card -->
      <div class="bottom-links mt-4">
        <a href="#" @click.prevent="goToLogin" class="link-text">Iniciar sesión</a>
      </div>
    </v-container>
  </div>
</template>

<style scoped>
/* 🎮 Fondo gamer con tus colores */
.register-bg {
  min-height: 100vh;
  background: linear-gradient(145deg, #070F26, #261E59);
  display: flex;
}

/* 🖼️ Logo con efecto neon sutil */
.logo {
  max-width: 200px;
  height: auto;
  filter: drop-shadow(0 0 8px #C752F3);
  margin-bottom: 10px;
}

/* 💜 Card con borde y glow */
.register-card {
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
  text-shadow: 
    0 0 10px #C752F3,
    0 0 20px #C752F3,
    0 0 30px #C752F3;
  letter-spacing: 2px;
}

/* 👋 Welcome Text */
.welcome-text {
  color: white;
  font-size: 1rem;
  font-weight: 400;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.9;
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

/* 🔗 Bottom Links */
.bottom-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: white;
}

.link-text {
  color: white;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s;
  cursor: pointer;
}

.link-text:hover {
  color: #30F2F2;
  text-shadow: 0 0 8px #30F2F2;
}

</style>
