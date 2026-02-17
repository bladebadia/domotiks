<template>
  <q-page class="q-pa-md">
    <q-btn label="Cargar productos" @click="loadProducts" color="primary" />
    <q-spinner v-if="loading" color="primary" size="2em" class="q-mt-md" />
    <q-banner v-if="error" class="q-mt-md" color="negative">{{ error }}</q-banner>
    <q-list v-if="products.length" class="q-mt-md">
      <q-item v-for="product in products" :key="product.id">
        <q-item-section>
          <div class="text-h6">{{ product.title }}</div>
          <div class="text-caption">{{ product.body_html }}</div>
        </q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>

<script setup lang="ts">
import { useProductStore } from 'src/stores/product-store';
import { storeToRefs } from 'pinia';

const productStore = useProductStore();
const { products, loading, error } = storeToRefs(productStore);
const loadProducts = () => productStore.loadProducts();
</script>
