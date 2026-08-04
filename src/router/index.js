import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../components/layout/HomeView.vue';
import CartPanel from '../components/cart/CartPanel.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/carrinho', component: CartPanel }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;