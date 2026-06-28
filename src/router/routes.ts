import { type RouteRecordRaw } from 'vue-router'
import CounterView from '@/components/counter/CounterView.vue'
import UserView from '@/components/user/UserView.vue'
import TodoView from '@/components/todo/TodoView.vue'
import CartView from '@/components/cart/CartView.vue'
import ThemeView from '@/components/theme/ThemeView.vue'
import ExpenseView from '@/components/expense/ExpenseView.vue'

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/counter' },
  { path: '/counter', component: CounterView },
  { path: '/user', component: UserView },
  { path: '/todo', component: TodoView },
  { path: '/cart', component: CartView },
  { path: '/theme', component: ThemeView },
  { path: '/expense', component: ExpenseView }
]