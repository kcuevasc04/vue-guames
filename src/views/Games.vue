<script setup>
import { ref, computed } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const drawer = ref(false)
const username = ref("HikalomOma")
const searchQuery = ref("")
const selectedCategory = ref("all")
const sortBy = ref("name")
const favorites = ref(new Set())
const showGameDetails = ref(false)
const selectedGame = ref(null)

const games = [
  { id: 1, title: "cyber - ninja", image: "https://i.pinimg.com/1200x/56/70/fe/5670fe04f9d28d7bb0a6654228c8f971.jpg", category: "action", rating: 4.8, players: 1250, description: "Stealth action game in a cyberpunk world" },
  { id: 2, title: "oblivion", image: "https://r2.starryai.com/results/574168084/2eb2fa6a-4c00-4b58-a880-506726153b3d.webp", category: "rpg", rating: 4.9, players: 2100, description: "Epic RPG adventure in a futuristic realm" },
  { id: 3, title: "drive in the dark", image: "https://static-cdn.jtvnw.net/cf_vods/d2nvs31859zcd8/b7c0e3e57dbd93a7029c_lohrandorda_39871875596_9683662344/thumb/custom-240ab841-bc8d-4216-9755-95e087ee11ed-320x180.jpeg", category: "racing", rating: 4.7, players: 890, description: "High-speed racing through neon-lit streets" },
  { id: 4, title: "battle arena", image: "https://imgcdn.stablediffusionweb.com/2024/10/18/7705f2a0-3e08-4ae5-bcac-ed5f9a274bb9.jpg", category: "action", rating: 4.6, players: 3200, description: "Intense mech battles in cyberpunk arenas" },
  { id: 5, title: "tetris", image: "https://i.pinimg.com/1200x/e4/e9/da/e4e9da58c977b319999452d0f5e46757.jpg", category: "puzzle", rating: 4.9, players: 5600, description: "Classic puzzle game with neon aesthetics" },
]

const categories = [
  { value: "all", label: "All Games" },
  { value: "action", label: "Action" },
  { value: "rpg", label: "RPG" },
  { value: "racing", label: "Racing" },
  { value: "puzzle", label: "Puzzle" },
]

const sortOptions = [
  { value: "name", label: "Name (A-Z)" },
  { value: "name-desc", label: "Name (Z-A)" },
  { value: "rating", label: "Rating" },
  { value: "players", label: "Players" },
]

const filteredGames = computed(() => {
  let result = games.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = selectedCategory.value === "all" || game.category === selectedCategory.value
    return matchesSearch && matchesCategory
  })

  // Ordenamiento
  result = [...result].sort((a, b) => {
    switch(sortBy.value) {
      case "name":
        return a.title.localeCompare(b.title)
      case "name-desc":
        return b.title.localeCompare(a.title)
      case "rating":
        return b.rating - a.rating
      case "players":
        return b.players - a.players
      default:
        return 0
    }
  })

  return result
})

const favoriteGames = computed(() => {
  return games.filter(game => favorites.value.has(game.id))
})

function toggleFavorite(gameId) {
  if (favorites.value.has(gameId)) {
    favorites.value.delete(gameId)
  } else {
    favorites.value.add(gameId)
  }
}

function openGameDetails(game) {
  selectedGame.value = game
  showGameDetails.value = true
}

function closeGameDetails() {
  showGameDetails.value = false
  selectedGame.value = null
}

function goToProfile() {
  router.push("/profile")
}

function goToStore() {
  router.push("/store")
}

function goToTerms() {
  router.push("/terms")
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
          <div class="games-count">{{ filteredGames.length }} games</div>
        </div>
      </div>

      <!-- Search and Filters -->
      <div class="filters-section">
        <div class="search-box">
          <v-icon color="#30F2F2" class="search-icon">mdi-magnify</v-icon>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search games..." 
            class="search-input"
          />
        </div>
        
        <div class="filters-row">
          <select v-model="selectedCategory" class="filter-select">
            <option v-for="cat in categories" :key="cat.value" :value="cat.value">
              {{ cat.label }}
            </option>
          </select>
          
          <select v-model="sortBy" class="filter-select">
            <option v-for="option in sortOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </div>
      </div>

      <!-- Favorites Section -->
      <div v-if="favoriteGames.length > 0" class="favorites-section">
        <h3 class="section-title">
          <v-icon color="#C752F3" size="20">mdi-heart</v-icon>
          Favorites ({{ favoriteGames.length }})
        </h3>
      </div>

      <!-- Games Grid -->
      <v-row class="games-grid">
        <v-col
          v-for="game in filteredGames"
          :key="game.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <v-card class="game-card" elevation="0" @click="openGameDetails(game)">
            <div class="game-image-container" :class="{ 'robot-face': game.id === 1 || game.id === 4 }">
              <img :src="game.image" :alt="game.title" class="game-image" />
              <div class="game-overlay">
                <div class="game-stats">
                  <span class="stat-item">
                    <v-icon size="14" color="#FFD700">mdi-star</v-icon>
                    {{ game.rating }}
                  </span>
                  <span class="stat-item">
                    <v-icon size="14" color="#30F2F2">mdi-account-group</v-icon>
                    {{ game.players.toLocaleString() }}
                  </span>
                </div>
              </div>
              <button 
                class="favorite-btn" 
                @click.stop="toggleFavorite(game.id)"
                :class="{ active: favorites.has(game.id) }"
              >
                <v-icon :color="favorites.has(game.id) ? '#C752F3' : 'white'" size="20">
                  {{ favorites.has(game.id) ? 'mdi-heart' : 'mdi-heart-outline' }}
                </v-icon>
              </button>
            </div>
            <v-card-title class="game-title">{{ game.title }}</v-card-title>
          </v-card>
        </v-col>
      </v-row>

      <!-- No Results -->
      <div v-if="filteredGames.length === 0" class="no-results">
        <v-icon color="#C752F3" size="48">mdi-gamepad-variant-outline</v-icon>
        <p>No games found</p>
      </div>
    </v-container>

    <!-- Game Details Modal -->
    <v-dialog v-model="showGameDetails" max-width="600" class="game-dialog">
      <v-card class="game-details-card" v-if="selectedGame">
        <div class="details-header">
          <img :src="selectedGame.image" :alt="selectedGame.title" class="details-image" />
          <button class="close-btn" @click="closeGameDetails">
            <v-icon color="white">mdi-close</v-icon>
          </button>
        </div>
        <v-card-text class="details-content">
          <h2 class="details-title">{{ selectedGame.title }}</h2>
          <p class="details-description">{{ selectedGame.description }}</p>
          <div class="details-stats">
            <div class="stat-box">
              <v-icon color="#FFD700">mdi-star</v-icon>
              <span>Rating: {{ selectedGame.rating }}</span>
            </div>
            <div class="stat-box">
              <v-icon color="#30F2F2">mdi-account-group</v-icon>
              <span>{{ selectedGame.players.toLocaleString() }} players</span>
            </div>
            <div class="stat-box">
              <v-icon color="#C752F3">mdi-tag</v-icon>
              <span>{{ selectedGame.category }}</span>
            </div>
          </div>
          <v-btn class="play-btn" block size="large" @click="closeGameDetails">
            Play Now
          </v-btn>
        </v-card-text>
      </v-card>
    </v-dialog>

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

.games-count {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.85rem;
  margin-top: 8px;
  font-weight: 400;
}

/* 🔍 Search and Filters */
.filters-section {
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  max-width: 500px;
  margin: 0 auto;
}

.search-icon {
  position: absolute;
  left: 16px;
  z-index: 1;
}

.search-input {
  width: 100%;
  padding: 12px 16px 12px 48px;
  background: rgba(7, 15, 38, 0.6);
  border: 2px solid rgba(48, 242, 242, 0.3);
  border-radius: 25px;
  color: #30F2F2;
  font-size: 0.95rem;
  transition: all 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #30F2F2;
  box-shadow: 0 0 15px rgba(48, 242, 242, 0.4);
  background: rgba(7, 15, 38, 0.8);
}

.search-input::placeholder {
  color: rgba(48, 242, 242, 0.5);
}

.filters-row {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.filter-select {
  padding: 10px 20px;
  background: rgba(199, 82, 243, 0.2);
  border: 2px solid rgba(199, 82, 243, 0.4);
  border-radius: 20px;
  color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-select:hover {
  background: rgba(199, 82, 243, 0.3);
  border-color: #C752F3;
  box-shadow: 0 0 12px rgba(199, 82, 243, 0.4);
}

.filter-select:focus {
  outline: none;
  border-color: #C752F3;
  box-shadow: 0 0 15px rgba(199, 82, 243, 0.5);
}

/* ⭐ Favorites Section */
.favorites-section {
  margin-bottom: 20px;
}

.section-title {
  color: white;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

/* 🎮 Game Card Enhancements */
.game-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent 40%, rgba(7, 15, 38, 0.8));
  opacity: 0;
  transition: opacity 0.3s;
  display: flex;
  align-items: flex-end;
  padding: 12px;
  z-index: 2;
}

.game-stats {
  display: flex;
  gap: 12px;
  width: 100%;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  background: rgba(0, 0, 0, 0.6);
  padding: 4px 8px;
  border-radius: 12px;
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  backdrop-filter: blur(4px);
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid rgba(199, 82, 243, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 3;
  backdrop-filter: blur(4px);
}

.favorite-btn:hover {
  background: rgba(199, 82, 243, 0.3);
  border-color: #C752F3;
  transform: scale(1.1);
  box-shadow: 0 0 15px rgba(199, 82, 243, 0.6);
}

.favorite-btn.active {
  background: rgba(199, 82, 243, 0.4);
  border-color: #C752F3;
  box-shadow: 0 0 15px rgba(199, 82, 243, 0.8);
}

/* 📭 No Results */
.no-results {
  text-align: center;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.6);
}

.no-results p {
  margin-top: 16px;
  font-size: 1.1rem;
}

/* 🎯 Game Details Modal */
.game-dialog :deep(.v-overlay__content) {
  background: transparent;
}

.game-details-card {
  background: rgba(7, 15, 38, 0.95) !important;
  border: 2px solid #C752F3;
  border-radius: 20px;
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.details-header {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
}

.details-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.7);
  border: 2px solid rgba(199, 82, 243, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(4px);
}

.close-btn:hover {
  background: rgba(199, 82, 243, 0.3);
  border-color: #C752F3;
  transform: rotate(90deg);
}

.details-content {
  padding: 24px !important;
  background: rgba(7, 15, 38, 0.9);
}

.details-title {
  color: white;
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 12px;
  text-transform: capitalize;
}

.details-description {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 20px;
}

.details-stats {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.stat-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(199, 82, 243, 0.2);
  border: 1px solid rgba(199, 82, 243, 0.4);
  padding: 10px 16px;
  border-radius: 12px;
  color: white;
  font-size: 0.9rem;
  flex: 1;
  min-width: 120px;
}

.play-btn {
  background: linear-gradient(90deg, #C752F3, #30F2F2) !important;
  color: white !important;
  font-weight: bold;
  letter-spacing: 1px;
  box-shadow: 0 0 20px rgba(199, 82, 243, 0.6);
  transition: all 0.3s;
}

.play-btn:hover {
  box-shadow: 0 0 30px rgba(199, 82, 243, 0.8);
  transform: scale(1.02);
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
  object-position: center center;
  transition: transform 0.3s;
}

/* Ajuste para mostrar las caras de los robots */
.game-image-container.robot-face .game-image {
  object-position: center 20%;
}

.game-image-container.robot-face {
  overflow: visible;
}

.game-card:hover .game-image {
  transform: scale(1.1);
}

.game-card:hover .robot-face .game-image {
  transform: scale(1.15);
  object-position: center 15%;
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