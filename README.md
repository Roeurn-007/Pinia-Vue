# ⚡ Pinia-Vue - State Management Exercises

A comprehensive Vue 3 + Pinia project showcasing different state management patterns and best practices. This project demonstrates how to manage application state using Pinia, the official state management library for Vue.js.

## ✨ Features

This project includes **6 interactive exercises** that demonstrate different Pinia state management patterns:

| Exercise | Store | Description |
|----------|-------|-------------|
| 🔢 **Counter** | `counterStore` | Basic counter with increment, decrement, and reset. Demonstrates `ref` state and `computed` getters. |
| 👤 **User** | `userStore` | User profile management with reactive form updates. Shows how to manage object-like state. |
| ✅ **Todo** | `todoStore` | Full CRUD todo list with filtering and statistics. Features computed getters for filtered data. |
| 🛒 **Cart** | `cartStore` | Shopping cart with products, quantity management, and price calculations. Complex state relationships. |
| 🎨 **Theme** | `themeStore` | Light/dark mode toggle with global CSS variable management. Cross-component state sharing. |
| 💰 **Expense** | `expenseStore` | Income/expense tracker with balance calculations and transaction management. |

## 🚀 Tech Stack

- **[Vue 3](https://vuejs.org/)** - Progressive JavaScript framework with Composition API and `<script setup>`
- **[Pinia](https://pinia.vuejs.org/)** - Intuitive, type-safe state management for Vue
- **[Vue Router](https://router.vuejs.org/)** - Official routing library for Vue.js
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Vite](https://vitejs.dev/)** - Next-generation build tool

## 🏗️ Project Structure

```
pinia-vue/
├── public/                    # Static assets
├── src/
│   ├── assets/               # Images and other assets
│   ├── components/           # Vue components organized by feature
│   │   ├── cart/            # Shopping cart component
│   │   ├── counter/         # Counter component
│   │   ├── expense/         # Expense tracker component
│   │   ├── theme/           # Theme toggle component
│   │   ├── todo/            # Todo list component
│   │   └── user/            # User profile component
│   ├── router/              # Vue Router configuration
│   │   ├── index.ts         # Router setup
│   │   └── routes.ts        # Route definitions
│   ├── stores/              # Pinia stores
│   │   ├── cartStore.ts     # Shopping cart state
│   │   ├── counterStore.ts  # Counter state
│   │   ├── expenseStore.ts  # Expense tracker state
│   │   ├── themeStore.ts    # Theme state
│   │   ├── todoStore.ts     # Todo list state
│   │   └── userStore.ts     # User profile state
│   ├── App.vue              # Root component with navigation
│   ├── main.ts              # Application entry point
│   └── style.css            # Global styles with CSS custom properties
├── index.html               # HTML entry point
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/Roeurn-007/Pinia-Vue.git

# Navigate to the project directory
cd Pinia-Vue

# Install dependencies
npm install
```

## 🛠️ Development

```bash
# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🧠 Key Concepts Demonstrated

### 1. **Store Definition** (`defineStore`)
Each feature has its own Pinia store using the Composition API style:
```typescript
export const useCounterStore = defineStore('counter', () => {
  // State
  const count = ref(0)
  
  // Actions
  function increment() { count.value++ }
  
  // Getters (computed)
  const doubleCount = computed(() => count.value * 2)
  
  return { count, increment, doubleCount }
})
```

### 2. **State Management Patterns**
- **Reactive State**: Using `ref()` for reactive data
- **Computed Getters**: Derived state with `computed()`
- **Actions**: Methods that modify state
- **TypeScript Integration**: Fully typed stores

### 3. **Cross-component State Sharing**
The Theme store demonstrates how multiple components can share and react to the same state:
- Theme toggle changes are reflected globally
- CSS custom properties update in real-time

## 🎨 Design System

The project uses a custom design system built with CSS custom properties:

- **Colors**: Indigo-based primary palette with semantic colors (success, warning, error)
- **Typography**: Inter font family with a consistent type scale
- **Spacing**: 4px base unit system (1-24 spacing scale)
- **Components**: Reusable card, button, badge, and form styles
- **Animations**: Fade, slide, and scale transitions with page-level transitions
- **Responsive**: Fully responsive design for mobile, tablet, and desktop

## 🌙 Dark Mode

Toggle between light and dark mode using the Theme exercise or the theme button in the navigation bar. Dark mode persists across all pages and exercises.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using [Vue 3](https://vuejs.org/) + [Pinia](https://pinia.vuejs.org/) + [Vue Router](https://router.vuejs.org/)