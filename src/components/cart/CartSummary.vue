<template>
  <div class="cart-summary">
    <h3>Resumo da compra</h3>
    <div class="row">
      <span>Subtotal:</span>
      <span>{{ formatCurrency(subtotal) }}</span>
    </div>
    <div class="row">
      <span>Frete:</span>
      <span>Grátis</span>
    </div>
    <hr />
    <div class="row total">
      <strong>Total:</strong>
      <strong>{{ formatCurrency(subtotal) }}</strong>
    </div>
    <button class="checkout-btn">Continuar a compra</button>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { calculateSubtotal } from '../../utils/cartUtils';
import { formatCurrency } from '../../utils/currencyUtils';

const props = defineProps(['cart']);

const subtotal = computed(() => calculateSubtotal(props.cart));
</script>

<style scoped>
.cart-summary {
  border: 1px solid #ccc;
  padding: 15px;
  border-radius: 4px;
}
.row {
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
}
.checkout-btn {
  background-color: #00b050;
  color: white;
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>