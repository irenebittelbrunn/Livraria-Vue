<template>
  <div class="home-view">
    <ProductList 
      :products="products" 
      @add-to-cart="$emit('add-to-cart', $event)" 
    />
  </div>
</template>

<script setup>
import ProductList from '../products/ProductList.vue';

defineProps(['products']);
defineEmits(['add-to-cart']);
</script>