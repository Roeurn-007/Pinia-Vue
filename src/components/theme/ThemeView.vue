<template>
  <div class="exercise theme-view">
    <h2>Theme Store</h2>
    
    <div class="theme-card">
      <div class="theme-icon">
        <span v-if="theme.darkMode">🌙</span>
        <span v-else>☀️</span>
      </div>
      
      <div class="theme-display">
        <p class="theme-label">Current mode:</p>
        <p class="theme-mode">{{ theme.darkMode ? 'Dark Mode' : 'Light Mode' }}</p>
      </div>
      
      <button class="theme-toggle" @click="theme.toggleTheme">
        <span>{{ theme.darkMode ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode' }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/stores/themeStore.ts'

const theme = useThemeStore()
</script>

<style scoped>
.exercise {
  max-width: 500px;
  margin: 2rem auto;
  padding: 0 1rem;
  text-align: center;
}

h2 {
  color: var(--text-primary);
  margin-bottom: 2rem;
  font-size: 2rem;
}

.theme-card {
  background: var(--card-bg);
  padding: 3rem 2rem;
  border-radius: 16px;
  box-shadow: var(--shadow);
  border: 2px solid var(--border-color);
}

.theme-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.theme-display {
  margin-bottom: 2rem;
}

.theme-label {
  font-size: 1rem;
  color: #666;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.theme-mode {
  font-size: 1.8rem;
  font-weight: bold;
  color: var(--text-primary);
  margin: 0.5rem 0;
}

.theme-toggle {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border: none;
  border-radius: 12px;
  background: #42b883;
  color: white;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.theme-toggle:hover {
  background: #33a06f;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(66, 184, 131, 0.4);
}

.theme-toggle span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
</style>