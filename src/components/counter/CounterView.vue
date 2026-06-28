<template>
  <div class="exercise">
    <h2>Counter Store</h2>
    
    <div class="counter-display">
      <p>Current count: <strong class="count-value">{{ counter.count }}</strong></p>
      <p>Double count: <strong class="count-value">{{ counter.doubleCount }}</strong></p>
    </div>
    
    <div class="counter-buttons">
      <button @click="counter.decrement" class="btn btn-decrement">- Decrement</button>
      <button @click="counter.reset" class="btn btn-reset">Reset</button>
      <button @click="counter.increment" class="btn btn-increment">+ Increment</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores/counterStore.ts'

const counter = useCounterStore()
</script>

<style scoped>
.exercise {
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;
  text-align: center;
}

h2 {
  color: var(--text-primary);
  margin-bottom: 2rem;
  font-size: 2rem;
}

.counter-display {
  background: var(--card-bg);
  padding: 2.5rem;
  border-radius: 16px;
  margin-bottom: 2rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  border: 2px solid var(--border-color);
}

.counter-display p {
  color: var(--text-primary);
  margin: 1rem 0;
  font-size: 1.1rem;
}

.count-value {
  color: #42b883;
  font-size: 2.5rem;
  font-weight: bold;
  display: inline-block;
  margin-left: 0.5rem;
}

.counter-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2rem;
  font-size: 1.05rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 600;
  min-width: 140px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.btn-increment {
  background: linear-gradient(135deg, #42b883 0%, #33a06f 100%);
  color: white;
}

.btn-increment:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(66, 184, 131, 0.4);
}

.btn-decrement {
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
  color: white;
}

.btn-decrement:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(231, 76, 60, 0.4);
}

.btn-reset {
  background: linear-gradient(135deg, #f39c12 0%, #d68910 100%);
  color: white;
}

.btn-reset:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(243, 156, 18, 0.4);
}
</style>