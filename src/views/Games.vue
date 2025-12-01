<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const drawer = ref(false)
const username = ref("HikalomOma")

const games = [
  { id: 1, title: "cyber - ninja", image: "https://via.placeholder.com/300x200/1a1a2e/C752F3?text=Cyber+Ninja" },
  { id: 2, title: "oblivion", image: "https://via.placeholder.com/300x200/1a1a2e/30F2F2?text=Oblivion" },
  { id: 3, title: "drive in the dark", image: "https://via.placeholder.com/300x200/1a1a2e/C752F3?text=Drive+in+the+Dark" },
  { id: 4, title: "battle arena", image: "https://via.placeholder.com/300x200/1a1a2e/30F2F2?text=Battle+Arena" },
  { id: 5, title: "tetris", image: "https://via.placeholder.com/300x200/1a1a2e/C752F3?text=Tetris" },
]

function goToProfile() {
  router.push("/profile")
}

function goToStore() {
  // TODO: Implementar store
}

function goToTerms() {
  // TODO: Implementar terms
}
</script>

<template>
  <div class="games-bg">
    <!-- Header -->
    <v-app-bar class="header-bar" elevation="0" height="70">
      <div class="username-box">{{ username }}</div>
      <v-spacer></v-spacer>
      <v-app-bar-nav-icon 
        class="menu-icon" 
        @click="drawer = !drawer"
        icon="mdi-menu"
      />
    </v-app-bar>
    
    <!-- Separator Line -->
    <div class="separator-line"></div>

    <!-- Sidebar -->
    <v-navigation-drawer v-model="drawer" temporary class="sidebar">
      <v-list class="sidebar-list">
        <v-list-item @click="goToProfile" class="sidebar-item">
          <template v-slot:prepend>
            <v-icon color="#30F2F2">mdi-account</v-icon>
          </template>
          <v-list-item-title>My Profile</v-list-item-title>
        </v-list-item>
        <v-list-item @click="goToStore" class="sidebar-item">
          <template v-slot:prepend>
            <v-icon color="#30F2F2">mdi-store</v-icon>
          </template>
          <v-list-item-title>Store</v-list-item-title>
        </v-list-item>
        <v-list-item @click="goToTerms" class="sidebar-item">
          <template v-slot:prepend>
            <v-icon color="#30F2F2">mdi-file-document</v-icon>
          </template>
          <v-list-item-title>Terms</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-container class="games-container">
      <!-- Games Title Box -->
      <div class="games-title-box-wrapper">
        <div class="games-title-box">
          <h1 class="games-title">GAMES</h1>
        </div>
      </div>

      <!-- Games Grid -->
      <v-row class="games-grid">
        <v-col
          v-for="game in games"
          :key="game.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <v-card class="game-card" elevation="0">
            <div class="game-image-container">
              <img :src="game.image" :alt="game.title" class="game-image" />
              <div class="game-overlay">
              </div>
            </div>
            <v-card-title class="game-title">{{ game.title }}</v-card-title>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Separator Line Bottom -->
    <div class="separator-line-bottom"></div>
    
    <!-- Bottom Navigation -->
    <v-bottom-navigation class="bottom-nav" height="80">
      <v-btn value="terms" @click="goToTerms" class="nav-btn">
        <v-icon size="28" class="nav-icon">mdi-file-document-outline</v-icon>
        <span class="nav-label">Terms</span>
      </v-btn>
      <v-btn value="store" @click="goToStore" class="nav-btn">
        <v-icon size="28" class="nav-icon">mdi-cart-outline</v-icon>
        <span class="nav-label">Store</span>
      </v-btn>
      <v-btn value="profile" @click="goToProfile" class="nav-btn active">
        <v-icon size="28" class="nav-icon">mdi-account-circle-outline</v-icon>
        <span class="nav-label">My Profile</span>
      </v-btn>
    </v-bottom-navigation>
  </div>
</template>

<style scoped>
/* 🎮 Fondo gamer con tus colores */
.games-bg {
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

.username-box {
  background: rgba(7, 15, 38, 0.8);
  border: 1px solid rgba(48, 242, 242, 0.5);
  border-radius: 8px;
  padding: 8px 16px;
  color: white;
  font-weight: 500;
  font-size: 0.95rem;
}

.menu-icon {
  color: #30F2F2 !important;
}

/* 🎯 Sidebar */
.sidebar {
  background: rgba(7, 15, 38, 0.95) !important;
  border-right: 2px solid #C752F3;
}

.sidebar-list {
  background: transparent;
  padding: 16px;
}

.sidebar-item {
  color: #30F2F2 !important;
  margin: 8px 0;
  border-radius: 8px;
  transition: all 0.3s;
  padding: 12px 16px !important;
}

.sidebar-item:hover {
  background: rgba(199, 82, 243, 0.2);
  box-shadow: 0 0 10px #C752F3;
}

/* 🎮 Container */
.games-container {
  max-width: 1400px;
  padding-top: 30px;
  padding-bottom: 100px;
}

/* Separator Line */
.separator-line {
  height: 1px;
  background: repeating-linear-gradient(
    to right,
    rgba(48, 242, 242, 0.4) 0px,
    rgba(48, 242, 242, 0.4) 8px,
    transparent 8px,
    transparent 16px
  );
  margin: 0;
}

.separator-line-bottom {
  height: 1px;
  background: repeating-linear-gradient(
    to right,
    rgba(48, 242, 242, 0.4) 0px,
    rgba(48, 242, 242, 0.4) 8px,
    transparent 8px,
    transparent 16px
  );
  margin: 0;
  position: fixed;
  bottom: 80px;
  left: 0;
  right: 0;
  z-index: 999;
  pointer-events: none;
}

/* 💜 Games Title Box */
.games-title-box-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
}

.games-title-box {
  background: rgba(199, 82, 243, 0.3);
  border: 2px solid #C752F3;
  border-radius: 16px;
  padding: 16px 40px;
  box-shadow: 0 0 20px #C752F3AA;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.games-title-box:hover {
  background: rgba(199, 82, 243, 0.4);
  box-shadow: 0 0 30px #C752F3;
  transform: scale(1.02);
}

.games-title {
  color: white;
  font-weight: bold;
  font-size: 2rem;
  letter-spacing: 2px;
  margin: 0;
}

/* 🎴 Games Grid */
.games-grid {
  margin-top: 20px;
}

/* 🎮 Game Card */
.game-card {
  background: transparent !important;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;
  backdrop-filter: blur(6px);
}

.game-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 0 25px rgba(199, 82, 243, 0.6);
  border-color: rgba(255, 255, 255, 0.6);
}

.game-image-container {
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 aspect ratio */
  overflow: hidden;
  background: #1a1a2e;
}

.game-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.game-card:hover .game-image {
  transform: scale(1.1);
}

.game-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent, rgba(7, 15, 38, 0.6));
  opacity: 0;
  transition: opacity 0.3s;
}

.game-card:hover .game-overlay {
  opacity: 1;
}

.game-title {
  color: white !important;
  font-weight: 500;
  text-align: center;
  padding: 12px !important;
  font-size: 0.95rem !important;
  text-transform: lowercase;
  letter-spacing: 0.5px;
}

/* 📍 Bottom Navigation */
.bottom-nav {
  position: fixed !important;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(7, 15, 38, 0.95) !important;
  backdrop-filter: blur(6px);
  z-index: 1000;
  flex-direction: column;
  padding: 8px 0;
}

.nav-btn {
  color: white !important;
  font-weight: 400;
  transition: all 0.3s;
  flex-direction: column;
  min-width: auto;
  padding: 4px 16px;
  height: auto;
}

.nav-btn:hover {
  color: #C752F3 !important;
}

.nav-btn.active {
  color: #C752F3 !important;
}

.nav-icon {
  margin-bottom: 4px;
  filter: drop-shadow(0 0 4px currentColor);
}

.nav-btn.active .nav-icon {
  filter: drop-shadow(0 0 8px #C752F3);
}

.nav-label {
  font-size: 0.75rem;
  margin-top: 2px;
}

.nav-btn :deep(.v-btn__content) {
  flex-direction: column;
  gap: 4px;
}

/* 📱 Responsive */
@media (max-width: 600px) {
  .games-title {
    font-size: 2rem;
  }
  
  .games-title-box {
    padding: 15px 20px;
  }
}

</style>