import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

type Transaction = {
  id: number
  description: string
  amount: number
  type: 'income' | 'expense'  
  category: string
  date: string
}

export const useExpenseStore = defineStore('expense', () => {
  const transactions = ref<Transaction[]>([
    { id: 1, description: 'Salary', amount: 5000, type: 'income', category: 'Work', date: '2024-01-01' },
    { id: 2, description: 'Rent', amount: 1200, type: 'expense', category: 'Housing', date: '2024-01-02' },
    { id: 3, description: 'Groceries', amount: 300, type: 'expense', category: 'Food', date: '2024-01-03' }
  ])
  let nextId = 4  

  function addTransaction(description: string, amount: number, type: 'income' | 'expense', category: string) {
    transactions.value.push({
      id: nextId++,
      description,
      amount,
      type,
      category,
      date: new Date().toISOString().split('T')[0] 
    })
  }

  function deleteTransaction(id: number) {
    const index = transactions.value.findIndex(t => t.id === id)
    if (index !== -1) {
      transactions.value.splice(index, 1)
    }
  }

  function editTransaction(id: number, description: string, amount: number, type: 'income' | 'expense', category: string) {
    const transaction = transactions.value.find(t => t.id === id)
    if (transaction) {
      transaction.description = description
      transaction.amount = amount
      transaction.type = type
      transaction.category = category
    }
  }

  function getTransactionsByType(type: 'income' | 'expense') {
    return transactions.value.filter(t => t.type === type)
  }

  const totalIncome = computed(() => 
    transactions.value
      .filter(t => t.type === 'income')
      .reduce((total, t) => total + t.amount, 0)
  )

  const totalExpense = computed(() => 
    transactions.value
      .filter(t => t.type === 'expense')
      .reduce((total, t) => total + t.amount, 0)
  )

  const balance = computed(() => totalIncome.value - totalExpense.value)

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    editTransaction,
    getTransactionsByType,
    totalIncome,
    totalExpense,
    balance
  }
})