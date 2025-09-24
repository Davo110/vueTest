<script setup lang="ts">
import { ref, computed } from 'vue';

interface Product {
    key: any,
    domain: string,
    date: string,
    user: string,
    comment :string,
}

const getedData = localStorage.getItem("item")
const retrievedObject = JSON.parse(getedData);
const searchQuery = ref<string>('');

const filteredProducts = computed<Product[]>(() => {
    if (!searchQuery.value) {
    return '';
    }
    const query = searchQuery.value.toLowerCase();
    return retrievedObject.filter(product =>
    product.domain.toLowerCase().includes(query) ||
    product.user.toLowerCase().includes(query)
    );
});
</script>

<template>
  <div class="search-container">
    <a-input-search
      type="text"
      v-model:value="searchQuery"
      placeholder="Search for products..."
    />
    <ul v-if="searchQuery.valueOf">
      <li v-for="product in filteredProducts" :key="product.domain">
        {{ product.domain }} ({{ product.key }})
      </li>
    </ul>
  </div>
</template>
