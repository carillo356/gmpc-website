/* src/router/index.js */
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Statement from '../views/Statement.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/statement', name: 'Statement', component: Statement },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router