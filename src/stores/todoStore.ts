import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

type Todo = {
  id: number
  title: string
  completed: boolean
}

export const useTodoStore = defineStore('todo', () => {
  // State: list of todos
  const todos = ref<Todo[]>([
    { id: 1, title: 'Learn Vue.js', completed: true },
    { id: 2, title: 'Learn Pinia', completed: false },
    { id: 3, title: 'Build a project', completed: false }
  ])
  let nextId = 4  // Keep track of next ID

  // Actions: methods to manage todos
  function addTodo(title: string) {
    todos.value.push({
      id: nextId++,
      title: title,
      completed: false
    })
  }

  function deleteTodo(id: number) {
    const index = todos.value.findIndex(todo => todo.id === id)
    if (index !== -1) {
      todos.value.splice(index, 1)
    }
  }

  function toggleTodo(id: number) {
    const todo = todos.value.find(todo => todo.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  // Getters: computed values
  const completedTodos = computed(() => todos.value.filter(todo => todo.completed))
  const pendingTodos = computed(() => todos.value.filter(todo => !todo.completed))
  const totalTodos = computed(() => todos.value.length)

  return {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    completedTodos,
    pendingTodos,
    totalTodos
  }
})