<template>
  <header class="header">
    <h1>Livraria</h1>
    <nav>
      <router-link to="/">Home</router-link> | 
      <router-link to="/carrinho">
        Carrinho ({{ totalItems }})
      </router-link>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps(['cart']);

const totalItems = computed(() => {
  return props.cart.reduce((total, item) => total + item.quantity, 0);
});
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #9903f0;
  padding: 10px 20px;
}
nav a {
  text-decoration: none;
  color: #333;
  margin: 0 5px;
}
</style>