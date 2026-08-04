<template>
  <div class="cart-panel">
    <h2>Carrinho</h2>
    <div v-if="cart.length === 0">
      <p>O seu carrinho está vazio.</p>
    </div>
    <div v-else class="cart-content">
      <div class="cart-items">
        <CartItem 
          v-for="item in cart" 
          :key="item.id" 
          :item="item" 
          @update-quantity="(id, amount) => $emit('update-quantity', id, amount)"
        />
      </div>
      <CartSummary :cart="cart" />
    </div>
  </div>
</template>

<script setup>
import CartItem from './CartItem.vue';
import CartSummary from './CartSummary.vue';

defineProps(['cart']);
defineEmits(['update-quantity']);
</script>

<style scoped>
.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}
</style>