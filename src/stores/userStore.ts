import { defineStore } from 'pinia'
import { ref } from 'vue'

// User Store - Manages user information
export const useUserStore = defineStore('user', () => {
  // State: user data
  const name = ref('John Doe')
  const age = ref(25)
  const email = ref('john@example.com')

  // Actions: methods to update user data
  function updateName(newName: string) {
    name.value = newName
  }

  function updateAge(newAge: number) {
    age.value = newAge
  }

  function updateEmail(newEmail: string) {
    email.value = newEmail
  }

  // Return state and actions
  return {
    name,
    age,
    email,
    updateName,
    updateAge,
    updateEmail
  }
})