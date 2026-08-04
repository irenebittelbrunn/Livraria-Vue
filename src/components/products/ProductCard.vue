<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.title" />
    <h3>{{ product.title }}</h3>
    <p>{{ product.author }}</p>
    <strong>{{ formatCurrency(product.price) }}</strong>
    <button @click="$emit('add-to-cart', product)">Comprar</button>
  </div>
</template>

<script setup>
import { formatCurrency } from '../../utils/currencyUtils';

defineProps(['product']);
defineEmits(['add-to-cart']);
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 6px;
  text-align: center;
  background: #fff;
}
.product-card img {
  width: 100px;
  height: 140px;
  object-fit: cover;
}
button {
  background-color: #00b050;
  color: white;
  border: none;
  padding: 8px 16px;
  margin-top: 10px;
  cursor: pointer;
  border-radius: 4px;
  width: 100%;
}
button:hover {
  background-color: #00883e;
}
</style>