<template>
  <div id="app">
    <AppHeader :cart="cart" />
    <main class="content">
      <router-view 
        :products="products" 
        :cart="cart" 
        @add-to-cart="handleAddToCart"
        @update-quantity="handleUpdateQuantity"
      />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import AppHeader from './components/layout/AppHeader.vue';
import AppFooter from './components/layout/AppFooter.vue';
import { products } from './data/products';
import { addToCart, updateQuantity } from './utils/cartUtils';

const cart = reactive([]);

function handleAddToCart(product) {
  addToCart(cart, product);
}

function handleUpdateQuantity(productId, amount) {
  updateQuantity(cart, productId, amount);
}
</script>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
}
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.content {
  flex: 1;
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
  width: 100%;
}
</style>