import { defineStore } from 'pinia';
import { fetchShopifyProducts } from 'src/boot/shopify';

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async loadProducts() {
      this.loading = true;
      this.error = null;
      try {
        this.products = await fetchShopifyProducts();
      } catch (err: any) {
        this.error = err.message || 'Error al cargar productos';
      } finally {
        this.loading = false;
      }
    },
  },
});
