<template>
  <div id="app">
    <header>
      <h1>Vue.js + Pinia Exercises</h1>
      <nav>
        <router-link to="/counter">Counter</router-link>
        <router-link to="/user">User</router-link>
        <router-link to="/todo">Todo</router-link>
        <router-link to="/cart">Cart</router-link>
        <router-link to="/theme">Theme</router-link>
        <router-link to="/expense">Expense</router-link>
      </nav>
    </header>
    
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/stores/themeStore.ts'
import { watch, onMounted } from 'vue'

const theme = useThemeStore()

watch(
  () => theme.darkMode,
  (isDark) => {
    if (isDark) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (theme.darkMode) {
    document.body.classList.add('dark-mode')
  }
})
</script>

<style>
#app {
  min-height: 100vh;
}

header {
  background: #42b883;
  color: white;
  padding: 1.5rem;
  text-align: center;
  box-shadow: var(--shadow);
}

h1 {
  margin: 0 0 1rem 0;
  font-size: 2rem;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
}

nav a {
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 4px;
  transition: all 0.3s;
  font-weight: bold;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

nav a.router-link-active {
  background: white;
  color: #42b883;
}

main {
  padding: 2rem;
}
</style>