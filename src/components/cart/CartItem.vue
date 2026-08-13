<template>
  <div class="cart-item">
    <img :src="item.images" :alt="item.title" />
    <div class="info">
      <h4>{{ item.title }}</h4>
      <p>{{ formatCurrency(item.price) }}</p>
    </div>
    <div class="controls">
      <button @click="$emit('update-quantity', item.id, -1)">-</button>
      <span>{{ item.quantity }}</span>
      <button @click="$emit('update-quantity', item.id, 1)">+</button>
    </div>
    <div class="subtotal">
      {{ formatCurrency(item.price * item.quantity) }}
    </div>
  </div>
</template>

<script setup>
import { formatCurrency } from '../../utils/currencyUtils';

defineProps(['item']);
defineEmits(['update-quantity']);
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
  padding: 10px 0;
}
.cart-item img {
  width: 50px;
  height: 70px;
}
.controls button {
  padding: 2px 8px;
  margin: 0 5px;
}
</style>