<script setup>
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from './components/weather/UnitToggler.vue'
</script>

<template>
  <header class="app-header">
    <nav class="navigation" aria-label="주요 메뉴">
      <RouterLink class="brand" to="/">Weather Activity</RouterLink>
      <div class="navigation-tools">
        <div class="navigation-links">
          <RouterLink to="/">날씨</RouterLink>
          <RouterLink to="/activities">활동 가이드</RouterLink>
          <RouterLink to="/about">소개</RouterLink>
        </div>
        <UnitToggler />
      </div>
    </nav>
  </header>

  <main class="route-content">
    <RouterView />
  </main>
</template>

<style scoped>
.app-header {
  position: sticky;
  z-index: 10;
  top: 0;
  background: rgb(244 248 247 / 88%);
  border-bottom: 1px solid rgb(19 42 46 / 8%);
  backdrop-filter: blur(14px);
}

.navigation {
  display: flex;
  width: min(1120px, calc(100% - 2rem));
  min-height: 4.25rem;
  margin: 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.navigation a {
  color: #526568;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
}

.navigation .brand {
  color: #132a2e;
  font-size: 1rem;
  font-weight: 850;
  letter-spacing: -0.025em;
}

.navigation-links {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.navigation-tools {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.navigation-links a {
  padding: 0.55rem 0.8rem;
  border-radius: 999px;
}

.navigation-links a:hover {
  color: #176b5b;
  background: #e7f4f0;
}

.navigation-links a.router-link-exact-active {
  color: #ffffff;
  background: #176b5b;
}

@media (max-width: 560px) {
  .navigation {
    min-height: auto;
    padding: 0.8rem 0;
    align-items: flex-start;
    flex-direction: column;
  }

  .navigation-links {
    width: 100%;
  }

  .navigation-tools {
    width: 100%;
    align-items: stretch;
    flex-direction: column;
  }

  .navigation-links a {
    flex: 1;
    padding-inline: 0.5rem;
    text-align: center;
  }
}
</style>
