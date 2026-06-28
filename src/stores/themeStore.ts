import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  // State: is dark mode enabled?
  const darkMode = ref(false)

  function toggleTheme() {
    darkMode.value = !darkMode.value
  }

  return {
    darkMode,
    toggleTheme
  }
})