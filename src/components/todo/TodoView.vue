<template>
  <div class="exercise todo-view">
    <h2>Todo List</h2>
    
    <div class="todo-input">
      <input 
        v-model="newTodo" 
        @keyup.enter="addNewTodo" 
        placeholder="Add a new todo"
        class="todo-input-field"
      />
      <button @click="addNewTodo" class="btn btn-add">Add Todo</button>
    </div>
    
    <div class="todo-stats">
      <div class="stat-item">
        <span class="stat-label">Total:</span>
        <span class="stat-value">{{ todo.totalTodos }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Completed:</span>
        <span class="stat-value completed">{{ todo.completedTodos.length }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Pending:</span>
        <span class="stat-value pending">{{ todo.pendingTodos.length }}</span>
      </div>
    </div>
    
    <ul class="todo-list">
      <li 
        v-for="item in todo.todos" 
        :key="item.id"
        :class="{ completed: item.completed }"
        class="todo-item"
      >
        <input 
          type="checkbox" 
          :checked="item.completed" 
          @change="todo.toggleTodo(item.id)"
          class="todo-checkbox"
        />
        <span class="todo-title">{{ item.title }}</span>
        <button @click="todo.deleteTodo(item.id)" class="btn btn-delete">Delete</button>
      </li>
    </ul>
    
    <div v-if="todo.todos.length === 0" class="empty-state">
      <p>No todos yet! Add one above.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore.ts'

const todo = useTodoStore()
const newTodo = ref('')

function addNewTodo() {
  if (newTodo.value.trim()) {
    todo.addTodo(newTodo.value)
    newTodo.value = ''
  }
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

.todo-input {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.todo-input-field {
  flex: 1;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  background: var(--card-bg);
  color: var(--text-primary);
  transition: all 0.3s;
}

.todo-input-field:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.btn {
  padding: 0.875rem 1.5rem;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 600;
}

.btn-add {
  background: #42b883;
  color: white;
}

.btn-add:hover {
  background: #33a06f;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.3);
}

.todo-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  background: var(--card-bg);
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  border: 2px solid var(--border-color);
  box-shadow: var(--shadow);
}

.stat-item {
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.stat-value {
  display: block;
  font-size: 1.8rem;
  font-weight: bold;
  color: var(--text-primary);
}

.stat-value.completed {
  color: #27ae60;
}

.stat-value.pending {
  color: #f39c12;
}

.todo-list {
  list-style: none;
  padding: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background: var(--card-bg);
  border: 2px solid var(--border-color);
  border-radius: 12px;
  margin-bottom: 1rem;
  box-shadow: var(--shadow);
  transition: all 0.3s;
}

.todo-item:hover {
  transform: translateX(4px);
  border-color: #42b883;
}

.todo-item.completed {
  opacity: 0.6;
  background: var(--bg-primary);
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: #888;
}

.todo-checkbox {
  width: 22px;
  height: 22px;
  cursor: pointer;
  accent-color: #42b883;
}

.todo-title {
  flex: 1;
  font-size: 1.05rem;
  color: var(--text-primary);
}

.btn-delete {
  padding: 0.5rem 1rem;
  background: #e74c3c;
  color: white;
  font-size: 0.9rem;
}

.btn-delete:hover {
  background: #c0392b;
  transform: scale(1.05);
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #888;
  font-style: italic;
  font-size: 1.1rem;
}
</style>