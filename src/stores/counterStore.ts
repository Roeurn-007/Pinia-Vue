import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  // State: current count value
  const count = ref(0)

  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  function reset() {
    count.value = 0
  }

  const doubleCount = computed(() => count.value * 2)

  // Return everything we want to use in components
  return {
    count,
    increment,
    decrement,
    reset,
    doubleCount
  }
})