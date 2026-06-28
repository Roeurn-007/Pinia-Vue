<template>
  <div class="exercise user-view">
    <h2>User Store</h2>
    
    <div class="user-info">
      <div class="info-card">
        <h3>User Information</h3>
        <div class="info-row">
          <span class="info-label">Name:</span>
          <span class="info-value">{{ user.name }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Age:</span>
          <span class="info-value">{{ user.age }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Email:</span>
          <span class="info-value">{{ user.email }}</span>
        </div>
      </div>
    </div>
    
    <div class="update-form">
      <h3>Update User Information</h3>
      
      <div class="form-group">
        <label>Name:</label>
        <input 
          v-model="newName" 
          @blur="updateName" 
          placeholder="Enter new name"
        />
      </div>
      
      <div class="form-group">
        <label>Age:</label>
        <input 
          v-model.number="newAge" 
          @blur="updateAge" 
          type="number" 
          placeholder="Enter new age"
        />
      </div>
      
      <div class="form-group">
        <label>Email:</label>
        <input 
          v-model="newEmail" 
          @blur="updateEmail" 
          type="email" 
          placeholder="Enter new email"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/userStore.ts'

const user = useUserStore()

const newName = ref(user.name)
const newAge = ref(user.age)
const newEmail = ref(user.email)

function updateName() {
  user.updateName(newName.value)
}

function updateAge() {
  user.updateAge(newAge.value)
}

function updateEmail() {
  user.updateEmail(newEmail.value)
}
</script>

<style scoped>
.exercise {
  max-width: 700px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h2 {
  text-align: center;
  color: var(--text-primary);
  margin-bottom: 2rem;
  font-size: 2rem;
}

.user-info {
  margin-bottom: 2rem;
}

.info-card {
  background: var(--card-bg);
  padding: 2rem;
  border-radius: 16px;
  border: 2px solid #42b883;
  box-shadow: 0 4px 16px rgba(66, 184, 131, 0.2);
}

.info-card h3 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  color: #42b883;
  font-size: 1.3rem;
  border-bottom: 2px solid var(--border-color);
  padding-bottom: 0.75rem;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  font-weight: 600;
  color: #666;
  font-size: 1rem;
}

.info-value {
  color: var(--text-primary);
  font-size: 1.1rem;
  font-weight: 500;
}

.update-form {
  background: var(--card-bg);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(66, 184, 131, 0.2);
  border: 2px solid #42b883;
}

.update-form h3 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  color: #42b883;
  font-size: 1.3rem;
  border-bottom: 2px solid var(--border-color);
  padding-bottom: 0.75rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--text-primary);
  font-size: 1rem;
}

.form-group input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 1rem;
  box-sizing: border-box;
  background: var(--card-bg);
  color: var(--text-primary);
  transition: all 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}
</style>