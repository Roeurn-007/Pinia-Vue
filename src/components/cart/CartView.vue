<template>
  <div class="exercise cart-view">
    <h2>Shopping Cart</h2>
    
    <div class="cart-section">
      <h3>Products</h3>
      <div class="product-list">
        <div v-for="product in cart.products" :key="product.id" class="product-item">
          <div class="product-info">
            <span class="product-name">{{ product.name }}</span>
            <span class="product-price">${{ product.price.toFixed(2) }}</span>
          </div>
          <button @click="cart.addToCart(product.id)" class="btn btn-add">Add to Cart</button>
        </div>
      </div>
    </div>
    
    <div class="cart-section cart-summary-section" v-if="cart.cart.length > 0">
      <h3>Shopping Cart ({{ cart.totalItems }} items)</h3>
      <ul class="cart-list">
        <li v-for="item in cart.cart" :key="item.id" class="cart-item">
          <div class="cart-item-info">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-qty">Qty: {{ item.quantity }}</span>
            <span class="item-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>
          <button @click="cart.removeFromCart(item.id)" class="btn btn-remove">Remove</button>
        </li>
      </ul>
      
      <div class="cart-total">
        <div class="total-row">
          <span>Total Price:</span>
          <span class="total-price">${{ cart.totalPrice.toFixed(2) }}</span>
        </div>
        <button class="btn btn-clear" @click="cart.clearCart">Clear Cart</button>
      </div>
    </div>
    
    <div v-else class="empty-cart">
      <p>Your cart is empty</p>
      <p class="empty-hint">Add some products from above!</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore.ts'

const cart = useCartStore()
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

.cart-section {
  background: var(--card-bg);
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: var(--shadow);
  border: 2px solid var(--border-color);
}

.cart-section h3 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
  font-size: 1.3rem;
  border-bottom: 2px solid var(--border-color);
  padding-bottom: 0.75rem;
}

.product-list {
  display: grid;
  gap: 1rem;
}

.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  background: var(--card-bg);
  border-radius: 8px;
  border: 1px solid var(--border-color);
}

.product-info {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.product-name {
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--text-primary);
}

.product-price {
  color: #42b883;
  font-weight: bold;
  font-size: 1.1rem;
}

.btn {
  padding: 0.75rem 1.25rem;
  font-size: 0.95rem;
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

.cart-list {
  list-style: none;
  padding: 0;
  margin-bottom: 2rem;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  background: var(--card-bg);
  border-radius: 8px;
  margin-bottom: 0.75rem;
  border: 1px solid var(--border-color);
}

.cart-item-info {
  display: flex;
  gap: 2rem;
  align-items: center;
  flex: 1;
}

.item-name {
  font-weight: 600;
  color: var(--text-primary);
}

.item-qty {
  color: #666;
  min-width: 80px;
}

.item-price {
  color: #42b883;
  font-weight: bold;
  font-size: 1.1rem;
}

.btn-remove {
  background: #e74c3c;
  color: white;
}

.btn-remove:hover {
  background: #c0392b;
  transform: scale(1.05);
}

.cart-total {
  background: var(--card-bg);
  padding: 1.5rem;
  border-radius: 8px;
  border: 2px solid var(--border-color);
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
}

.total-price {
  color: #42b883;
  font-size: 1.5rem;
  font-weight: bold;
}

.btn-clear {
  width: 100%;
  padding: 0.875rem;
  background: #f39c12;
  color: white;
  font-size: 1rem;
}

.btn-clear:hover {
  background: #d68910;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(243, 156, 18, 0.3);
}

.cart-summary-section {
  border: 2px solid #42b883;
}

.empty-cart {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--card-bg);
  border-radius: 12px;
  box-shadow: var(--shadow);
  border: 2px solid var(--border-color);
}

.empty-cart p {
  margin: 0.5rem 0;
  color: var(--text-primary);
}

.empty-hint {
  color: #888;
  font-size: 0.95rem;
}
</style>