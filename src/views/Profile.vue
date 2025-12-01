<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const username = ref("HBalamOvna")
const email = ref("haddyb0gmail.com")
const newUsername = ref("")
const newPassword = ref("")
const confirmPassword = ref("")

function goBack() {
  router.push("/games")
}

function editPhoto() {
  // TODO: Implementar edición de foto
  console.log("Edit photo")
}

function confirmChanges() {
  // TODO: Implementar lógica de confirmación
  if (newPassword.value !== confirmPassword.value) {
    alert("Las contraseñas no coinciden")
    return
  }
  // Aquí iría la lógica para actualizar el perfil
  console.log("Confirm changes")
}
</script>

<template>
  <div class="profile-bg">
    <!-- Header -->
    <v-app-bar class="header-bar" elevation="0" height="70">
      <v-btn icon @click="goBack" class="back-btn">
        <v-icon color="#30F2F2" size="28">mdi-arrow-left</v-icon>
      </v-btn>
      <v-spacer></v-spacer>
    </v-app-bar>

    <!-- Main Content -->
    <v-container class="profile-container">
      <!-- Profile Section -->
      <div class="profile-section">
        <!-- Profile Picture -->
        <div class="profile-picture-container">
          <div class="profile-picture">
            <img 
              src="https://imgcdn.stablediffusionweb.com/2024/11/20/96c35388-5804-49af-a744-b0b4d84c6533.jpg" 
              alt="Profile" 
              class="profile-img"
            />
          </div>
          <v-btn class="edit-photo-btn" @click="editPhoto">
            Edit Photo
          </v-btn>
        </div>

        <!-- User Info Boxes -->
        <div class="user-info-section">
          <div class="info-box">
            <span class="info-text">{{ username }}</span>
          </div>
          <div class="info-box">
            <span class="info-text">{{ email }}</span>
          </div>
        </div>
      </div>

      <!-- Update Section -->
      <div class="update-section">
        <label class="input-label">new username:</label>
        <v-text-field
          v-model="newUsername"
          variant="outlined"
          class="neon-input-cyan mb-4"
          hide-details
        />

        <label class="input-label">new password:</label>
        <v-text-field
          v-model="newPassword"
          type="password"
          variant="outlined"
          class="neon-input-purple mb-4"
          hide-details
        />

        <label class="input-label">confirm password:</label>
        <v-text-field
          v-model="confirmPassword"
          type="password"
          variant="outlined"
          class="neon-input-purple mb-6"
          hide-details
        />

        <v-btn class="confirm-btn" block size="large" @click="confirmChanges">
          CONFIRM
        </v-btn>

        <p class="info-message">
          To change your username/password again, please wait 2 weeks
        </p>
      </div>

      <!-- Decorative Dog -->
      <div class="dog-container">
        <img src="/mascota.png" alt="mascota" class="dog-img" />
      </div>
    </v-container>
  </div>
</template>

<style scoped>
/* 🎮 Fondo similar al diseño: morado profundo con viñeta */
.profile-bg {
  min-height: 100vh;
  background: linear-gradient(145deg, #070F26, #261E59);
  padding-bottom: 100px;
}

/* 📱 Header */
.header-bar {
  background: rgba(7, 15, 38, 0.9) !important;
  border-bottom: 1px solid rgba(48, 242, 242, 0.3);
  backdrop-filter: blur(6px);
  padding: 0 20px;
}

.back-btn {
  margin-left: 8px;
}


/* 🎛 Contenedor central estilo móvil */
.profile-container {
  width: 360px;
  max-width: 92vw;
  padding-top: 22px;
}

/* 👤 Sección principal apilada en diseño vertical similar a la imagen */
.profile-section {
  display: flex;
  gap: 18px;
  align-items: center;
  margin-bottom: 26px;
}

.profile-picture-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  flex: 0 0 auto;
}

/* Anillo degradado y sombra neon alrededor de la foto */
.profile-picture {
  width: 170px;
  height: 170px;
  border-radius: 50%;
  position: relative;
  overflow: visible;
  display: inline-block;
  will-change: transform;
}

.profile-picture::before {
  content: '';
  position: absolute;
  inset: -12px;
  border-radius: 50%;
  background: conic-gradient(from 180deg at 50% 50%, #C752F3, #7a3bf8, #30F2F2, #C752F3);
  filter: blur(10px);
  z-index: 1;
  transition: transform 0.6s ease, filter 0.6s ease, opacity 0.3s;
  opacity: 0.98;
  transform: scale(1);
}

.profile-picture::after {
  /* thin inner ring to make the photo edge pop */
  content: '';
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  z-index: 3;
  border: 2px solid rgba(255,255,255,0.06);
}

.profile-picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
  position: relative;
  z-index: 4;
  box-shadow: 0 12px 40px rgba(0,0,0,0.65), 0 0 30px rgba(199,82,243,0.08);
  transition: transform 0.36s ease, box-shadow 0.36s ease;
}

/* Glow background behind avatar container */
.profile-picture-container::before {
  content: '';
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  left: 50%;
  top: 8px;
  transform: translateX(-50%);
  background: radial-gradient(closest-side, rgba(199,82,243,0.12), rgba(48,242,242,0.06) 40%, transparent 60%);
  filter: blur(18px);
  z-index: 0;
  pointer-events: none;
}

/* Interaction: slightly lift and intensify glow on hover/focus */
.profile-picture-container:hover .profile-picture::before,
.profile-picture-container:focus-within .profile-picture::before {
  transform: scale(1.03) rotate(6deg);
  filter: blur(8px);
}

.profile-picture-container:hover .profile-picture img,
.profile-picture-container:focus-within .profile-picture img {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 18px 50px rgba(0,0,0,0.7), 0 0 40px rgba(199,82,243,0.14);
}

.edit-photo-btn {
  background: #30F2F2 !important;
  color: #061024 !important;
  font-weight: 600;
  border-radius: 18px;
  padding: 8px 18px;
  text-transform: none;
  box-shadow: 0 6px 18px rgba(48,242,242,0.18);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.edit-photo-btn:hover { transform: translateY(-2px); }

/* 📦 Info de usuario en forma de 'pills' a la derecha */
.user-info-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-left: auto;
  align-items: flex-end;
}

.info-box {
  background: linear-gradient(180deg, rgba(7,15,38,0.7), rgba(7,15,38,0.55));
  border-radius: 12px;
  padding: 14px 20px;
  min-width: 180px;
  text-align: right;
  border: 1.5px solid rgba(48,242,242,0.28);
  box-shadow: 0 8px 30px rgba(199,82,243,0.12), 0 2px 8px rgba(48,242,242,0.06) inset;
  backdrop-filter: blur(6px);
  transition: all 0.18s ease;
}

.info-box:hover {
  box-shadow: 0 12px 40px rgba(199,82,243,0.18), 0 4px 12px rgba(48,242,242,0.08) inset;
  border-color: rgba(48,242,242,0.55);
  transform: translateY(-3px);
}

.info-text {
  color: #EDECF6;
  font-size: 0.98rem;
  font-weight: 600;
}

/* ✏️ Sección de actualización (formulario) */
.update-section {
  margin-top: 12px;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), transparent 40%);
  padding: 18px 8px 30px;
  border-radius: 12px;
}

.input-label {
  display: block;
  color: #dfe7ff;
  font-size: 0.9rem;
  margin-bottom: 8px;
  margin-left: 6px;
}

/* ✨ Entradas estilo 'pill' con borde neon (aplica a Vuetify v-text-field) */
.neon-input-cyan :deep(.v-field__outline),
.neon-input-purple :deep(.v-field__outline) {
  border-radius: 14px !important;
  border-width: 2.5px !important;
}

/* Fondo y tamaño de control para hacer los inputs más visibles */
.neon-input-cyan :deep(.v-field),
.neon-input-purple :deep(.v-field) {
  min-height: 56px !important;
  background: rgba(255,255,255,0.01) !important;
  border-radius: 14px !important;
}

.neon-input-cyan :deep(.v-field__outline) {
  border-color: rgba(48,242,242,0.9) !important;
  background: rgba(48,242,242,0.02) !important;
}

.neon-input-cyan :deep(.v-field--focused .v-field__outline) {
  box-shadow: 0 0 20px rgba(48,242,242,0.45);
}

.neon-input-purple :deep(.v-field__outline) {
  border-color: rgba(199,82,243,0.9) !important;
  background: rgba(199,82,243,0.02) !important;
}

.neon-input-purple :deep(.v-field--focused .v-field__outline) {
  box-shadow: 0 0 20px rgba(199,82,243,0.45);
}

/* Ajustes de texto dentro de los inputs */
.neon-input-cyan :deep(.v-field__input),
.neon-input-purple :deep(.v-field__input) {
  color: #E8F9F9 !important;
}

/* Placeholder más visible */
.neon-input-cyan :deep(.v-field__input)::placeholder,
.neon-input-purple :deep(.v-field__input)::placeholder {
  color: rgba(232,249,249,0.55) !important;
}

/* ⚡ Botón confirmar centrado tipo 'pill' */
.confirm-btn {
  background: linear-gradient(90deg, #C752F3, #30F2F2) !important;
  color: white !important;
  font-weight: bold;
  border-radius: 25px;
  padding: 10px 28px;
  box-shadow: 0 0 20px #C752F3AA;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: block;
  margin: 16px auto 0;
}

.confirm-btn:hover { transform: translateY(-2px); }

.info-message {
  color: rgba(255,255,255,0.75);
  font-size: 0.78rem;
  text-align: center;
  margin-top: 16px;
  opacity: 0.9;
}

/* 🐕 Decoración al pie */
.dog-container { display:flex; justify-content:center; margin-top:18px }
.dog-img {
  width: 86px;
  height: auto;
  filter: drop-shadow(0 10px 20px rgba(0,0,0,0.6));
  transform: translateY(4px);
}

/* 📱 Responsive pequeño */
@media (max-width: 420px) {
  .profile-section { gap: 12px }
  .profile-picture { width: 128px; height:128px }
  .profile-picture::before { inset: -6px }
  .user-info-section { align-items: flex-end }
  .profile-container { width: 92vw }
}

</style>