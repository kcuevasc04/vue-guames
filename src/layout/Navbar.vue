<template>
  <header class="nav-wrapper">
    <div class="nav-inner">
      <!-- Left: Menu / Sidebar toggle -->
      <button class="icon-button" @click="$emit('toggle-sidebar')">
        <span class="icon-line"></span>
        <span class="icon-line"></span>
        <span class="icon-line"></span>
      </button>

      <!-- Center: Futuristic brand -->
      <div class="brand">
        <span class="brand-pill"></span>
        <span class="brand-text">Thunder<span class="brand-highlight">Games</span></span>
      </div>

      <!-- Right: Profile shortcut -->
      <router-link to="/profile" class="icon-button profile-button">
        <span class="profile-glow"></span>
        <img class="profile-img" src="https://imgcdn.stablediffusionweb.com/2024/11/20/96c35388-5804-49af-a744-b0b4d84c6533.jpg" alt="avatar" />
      </router-link>
    </div>
    <div class="nav-glow"></div>
  </header>
</template>

<style scoped>
.nav-wrapper {
  position: sticky;
  top: 0;
  z-index: 1200;
  background: radial-gradient(circle at top, #3b2aa8 0%, #070f26 65%);
  box-shadow:
    0 2px 18px rgba(0, 0, 0, 0.7),
    0 0 20px rgba(199, 82, 243, 0.4);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
}

.icon-button {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid rgba(48, 242, 242, 0.5);
  background: radial-gradient(circle at 30% 0, rgba(48, 242, 242, 0.25), rgba(7, 15, 38, 0.95));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  padding: 0;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.icon-button:hover {
  transform: translateY(-1px) scale(1.03);
  border-color: rgba(48, 242, 242, 0.9);
  box-shadow:
    0 0 10px rgba(48, 242, 242, 0.7),
    0 0 18px rgba(199, 82, 243, 0.6);
}

.icon-line {
  position: absolute;
  width: 55%;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, #30f2f2, #c752f3);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.icon-line:nth-child(1) {
  transform: translateY(-6px);
}

.icon-line:nth-child(2) {
  transform: translateY(0);
}

.icon-line:nth-child(3) {
  transform: translateY(6px);
}

.icon-button:hover .icon-line:nth-child(1) {
  transform: translateY(-6px) scaleX(1.1);
}

.icon-button:hover .icon-line:nth-child(3) {
  transform: translateY(6px) scaleX(1.1);
}

.brand {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-pill {
  width: 42px;
  height: 18px;
  border-radius: 999px;
  border: 1px solid rgba(199, 82, 243, 0.6);
  box-shadow: 0 0 15px rgba(199, 82, 243, 0.7);
  background: radial-gradient(circle at 30% 0, rgba(199, 82, 243, 0.8), transparent 60%);
}

.brand-text {
  font-size: 1.1rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow:
    0 0 8px rgba(199, 82, 243, 0.8),
    0 0 18px rgba(48, 242, 242, 0.4);
  white-space: nowrap;
}

.brand-highlight {
  color: #30f2f2;
}

.profile-button {
  text-decoration: none;
}

.profile-icon {
  position: relative;
  z-index: 1;
  color: #ffffff;
}

.profile-img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  position: relative;
  z-index: 1;
  border: 2px solid rgba(199,82,243,0.75);
  box-shadow: 0 6px 18px rgba(199,82,243,0.12), 0 0 8px rgba(48,242,242,0.06);
}

.profile-glow {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: radial-gradient(circle, rgba(48, 242, 242, 0.5), transparent 70%);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.profile-button:hover .profile-glow {
  opacity: 1;
}

.nav-glow {
  height: 2px;
  background: linear-gradient(90deg, rgba(48, 242, 242, 0.2), rgba(199, 82, 243, 0.7), rgba(48, 242, 242, 0.2));
  box-shadow: 0 0 16px rgba(199, 82, 243, 0.7);
}

@media (max-width: 600px) {
  .nav-inner {
    padding-inline: 12px;
  }

  .brand-text {
    font-size: 0.95rem;
    letter-spacing: 0.12em;
  }

  .brand-pill {
    width: 34px;
    height: 16px;
  }
}
</style>
