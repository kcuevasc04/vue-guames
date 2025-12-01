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
              src="https://via.placeholder.com/200/1a1a2e/C752F3?text=Profile" 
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
        <div class="dog-emoji">🐕</div>
        <div class="dog-goggles">🥽</div>
      </div>
    </v-container>
  </div>
</template>

<style scoped>
/* 🎮 Fondo gamer con tus colores */
.profile-bg {
  min-height: 100vh;
  background: linear-gradient(145deg, #070F26, #261E59);
  padding-bottom: 40px;
}

/* 📱 Header */
.header-bar {
  background: rgba(7, 15, 38, 0.9) !important;
  backdrop-filter: blur(6px);
}

.back-btn {
  margin-left: 8px;
}

/* 🎮 Container */
.profile-container {
  max-width: 1200px;
  padding-top: 30px;
}

/* 👤 Profile Section */
.profile-section {
  display: flex;
  gap: 30px;
  margin-bottom: 50px;
  flex-wrap: wrap;
  align-items: flex-start;
}

.profile-picture-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.profile-picture {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  border: 3px solid #30F2F2;
  box-shadow: 0 0 20px #30F2F2AA;
  overflow: hidden;
  background: rgba(7, 15, 38, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.edit-photo-btn {
  background: #30F2F2 !important;
  color: white !important;
  font-weight: 500;
  border-radius: 20px;
  padding: 10px 24px;
  text-transform: none;
  box-shadow: 0 0 15px #30F2F2AA;
  transition: all 0.3s;
}

.edit-photo-btn:hover {
  box-shadow: 0 0 25px #30F2F2;
  transform: scale(1.05);
}

/* 📦 User Info Boxes */
.user-info-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
  flex: 1;
  min-width: 250px;
}

.info-box {
  background: rgba(199, 82, 243, 0.3);
  border: 2px solid #C752F3;
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 0 15px #C752F3AA;
}

.info-text {
  color: white;
  font-size: 1rem;
  font-weight: 500;
}

/* ✏️ Update Section */
.update-section {
  max-width: 600px;
  margin: 0 auto 40px;
}

.input-label {
  display: block;
  color: white;
  font-size: 0.95rem;
  margin-bottom: 8px;
  font-weight: 400;
}

/* ✨ Inputs neon cyan */
.neon-input-cyan :deep(.v-field__outline) {
  border-color: #30F2F2 !important;
  border-width: 2px !important;
}

.neon-input-cyan :deep(.v-field__input) {
  color: #30F2F2 !important;
}

.neon-input-cyan :deep(.v-field--focused .v-field__outline) {
  border-color: #30F2F2 !important;
  box-shadow: 0 0 12px #30F2F2;
}

/* ✨ Inputs neon purple */
.neon-input-purple :deep(.v-field__outline) {
  border-color: #C752F3 !important;
  border-width: 2px !important;
}

.neon-input-purple :deep(.v-field__input) {
  color: #C752F3 !important;
}

.neon-input-purple :deep(.v-field--focused .v-field__outline) {
  border-color: #C752F3 !important;
  box-shadow: 0 0 12px #C752F3;
}

/* ⚡ Confirm Button */
.confirm-btn {
  background: #30F2F2 !important;
  color: white !important;
  font-weight: bold;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-radius: 25px;
  box-shadow: 0 0 20px #30F2F2AA;
  transition: all 0.3s;
  margin-top: 10px;
}

.confirm-btn:hover {
  box-shadow: 0 0 30px #30F2F2;
  transform: scale(1.02);
}

/* ℹ️ Info Message */
.info-message {
  color: white;
  font-size: 0.85rem;
  text-align: center;
  margin-top: 20px;
  opacity: 0.8;
}

/* 🐕 Decorative Dog */
.dog-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 40px;
  position: relative;
}

.dog-emoji {
  font-size: 3rem;
  filter: drop-shadow(0 0 10px #C752F3);
}

.dog-goggles {
  font-size: 1.5rem;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 0 8px #30F2F2);
}

/* 📱 Responsive */
@media (max-width: 768px) {
  .profile-section {
    flex-direction: column;
    align-items: center;
  }

  .user-info-section {
    width: 100%;
    max-width: 400px;
  }

  .profile-picture {
    width: 150px;
    height: 150px;
  }
}

</style>