<template>
  <div class="exercise">
    <h2>Expense Tracker</h2>
    
    <div class="stats">
      <div class="stat-card">
        <h3>Balance</h3>
        <p class="balance">${{ expense.balance.toFixed(2) }}</p>
      </div>
      <div class="stat-card income">
        <h3>Income</h3>
        <p class="amount positive">+${{ expense.totalIncome.toFixed(2) }}</p>
      </div>
      <div class="stat-card expense-card">
        <h3>Expenses</h3>
        <p class="amount negative">-${{ expense.totalExpense.toFixed(2) }}</p>
      </div>
    </div>
    
    <div class="transaction-form">
      <h3>Add New Transaction</h3>
      <div class="form-row">
        <input 
          v-model="description" 
          placeholder="Description"
          class="form-input"
        />
        <input 
          v-model.number="amount"
          type="number"
          placeholder="Amount"
          class="form-input"
        />
      </div>
      <div class="form-row">
        <select v-model="type" class="form-input">
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <input 
          v-model="category" 
          placeholder="Category"
          class="form-input"
        />
      </div>
      <button @click="addTransaction" class="btn btn-submit">Add Transaction</button>
    </div>
    
    <div class="transactions">
      <h3>Recent Transactions</h3>
      <div v-if="expense.transactions.length === 0" class="empty-state">
        <p>No transactions yet!</p>
      </div>
      <ul v-else>
        <li v-for="transaction in expense.transactions" :key="transaction.id" class="transaction-item">
          <div class="transaction-info">
            <span class="description">{{ transaction.description }}</span>
            <span class="meta">
              <span class="category">{{ transaction.category }}</span>
              <span class="date">{{ transaction.date }}</span>
            </span>
          </div>
          <span :class="['amount', transaction.type]">
            {{ transaction.type === 'income' ? '+' : '-' }}${{ transaction.amount.toFixed(2) }}
          </span>
          <button @click="deleteTransaction(transaction.id)" class="btn btn-delete">Delete</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useExpenseStore } from '@/stores/expenseStore.ts'
import { useThemeStore } from '@/stores/themeStore.ts'

const theme = useThemeStore()
const expense = useExpenseStore()

const description = ref<string>('')
const amount = ref<number | string>('')
const type = ref<'income' | 'expense'>('income')
const category = ref<string>('')

function addTransaction() {
  if (description.value.trim() && amount.value) {
    expense.addTransaction(description.value, Number(amount.value), type.value, category.value)
    description.value = ''
    amount.value = ''
    type.value = 'income'
    category.value = ''
  }
}

function deleteTransaction(id: number) {
  expense.deleteTransaction(id)
}
</script>

<style scoped>
.exercise {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h2 {
  text-align: center;
  color: var(--text-primary);
  margin-bottom: 2rem;
  font-size: 2rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: var(--card-bg);
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  border: 2px solid var(--border-color);
  box-shadow: var(--shadow);
}

.stat-card h3 {
  margin: 0 0 0.75rem 0;
  font-size: 0.95rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.balance {
  margin: 0;
  font-size: 1.8rem;
  font-weight: bold;
  color: #42b883;
}

.amount {
  margin: 0;
  font-size: 1.5rem;
  font-weight: bold;
}

.amount.positive {
  color: #27ae60;
}

.amount.negative {
  color: #e74c3c;
}

.transaction-form {
  background: var(--card-bg);
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: var(--shadow);
  border: 2px solid var(--border-color);
}

.transaction-form h3 {
  margin: 0 0 1.5rem 0;
  color: var(--text-primary);
  font-size: 1.3rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-input {
  padding: 0.875rem 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 1rem;
  background: var(--card-bg);
  color: var(--text-primary);
  transition: all 0.3s;
}

.form-input:focus {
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

.btn-submit {
  width: 100%;
  background: #42b883;
  color: white;
  margin-top: 0.5rem;
}

.btn-submit:hover {
  background: #33a06f;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.3);
}

.transactions {
  background: var(--card-bg);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--shadow);
  border: 2px solid var(--border-color);
}

.transactions h3 {
  margin: 0 0 1.5rem 0;
  color: var(--text-primary);
  font-size: 1.3rem;
}

.transactions ul {
  list-style: none;
  padding: 0;
}

.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  border-bottom: 1px solid var(--border-color);
  transition: all 0.3s;
}

.transaction-item:hover {
  background: var(--bg-primary);
  border-radius: 8px;
}

.transaction-item:last-child {
  border-bottom: none;
}

.transaction-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.description {
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--text-primary);
}

.meta {
  display: flex;
  gap: 1rem;
  font-size: 0.85rem;
}

.category {
  color: #42b883;
  font-weight: 500;
}

.date {
  color: #888;
}

.transaction-item .amount {
  font-size: 1.2rem;
  margin: 0 1rem;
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