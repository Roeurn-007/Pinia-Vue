import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

type Product = {
  id: number
  name: string
  price: number
}

type CartItem = Product & {
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  const products = ref<Product[]>([
    { id: 1, name: 'Laptop', price: 999.99 },
    { id: 2, name: 'Phone', price: 699.99 },
    { id: 3, name: 'Headphones', price: 149.99 },
    { id: 4, name: 'Keyboard', price: 79.99 },
    { id: 5, name: 'Mouse', price: 49.99 }
  ])

  const cart = ref<CartItem[]>([])

  function addToCart(productId: number) {
    const product = products.value.find(p => p.id === productId)
    if (!product) return

    const existingItem = cart.value.find(item => item.id === productId)
    if (existingItem) {
      existingItem.quantity++ 
    } else {
      cart.value.push({ ...product, quantity: 1 }) 
    }
  }

  function removeFromCart(productId: number) {
    const index = cart.value.findIndex(item => item.id === productId)
    if (index !== -1) {
      cart.value.splice(index, 1)
    }
  }

  function clearCart() {
    cart.value = [] 
  }

  // Getters: calculated values
  const totalItems = computed(() => 
    cart.value.reduce((total, item) => total + item.quantity, 0)
  )

  const totalPrice = computed(() => 
    cart.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  )

  return {
    products,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice
  }
})