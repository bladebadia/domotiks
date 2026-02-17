// src/stores/cart.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { getShopifyService } from 'src/services/shopify';
import type {
  ShopifyCart,
  CartCreateResponse,
  CartLinesAddResponse,
  CartResponse,
  CartLinesUpdateResponse,
  CartLinesRemoveResponse,
} from 'src/types/shopify';

export const useCartStore = defineStore('cart', () => {
  const cart = ref<ShopifyCart | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const items = computed(() => {
    if (!cart.value) return [];
    return cart.value.lines.edges.map((edge) => edge.node);
  });

  const itemCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  const totalPrice = computed(() => {
    if (!cart.value) return '0.00';
    return cart.value.cost.totalAmount.amount;
  });

  const subtotalPrice = computed(() => {
    if (!cart.value) return '0.00';
    return cart.value.cost.subtotalAmount.amount;
  });

  const currencyCode = computed(() => {
    if (!cart.value) return 'USD';
    return cart.value.cost.totalAmount.currencyCode;
  });

  const checkoutUrl = computed(() => {
    if (!cart.value) return null;
    return cart.value.checkoutUrl;
  });

  const createCart = async (lines: Array<{ merchandiseId: string; quantity: number }>) => {
    loading.value = true;
    error.value = null;
    try {
      const client = getShopifyService();
      const response = await client.createCart(lines);
      const data = response as CartCreateResponse;

      if (data.cartCreate.userErrors?.length > 0) {
        throw new Error(data.cartCreate.userErrors[0]?.message || 'Error creating cart');
      }

      cart.value = data.cartCreate.cart;
      return cart.value;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error creating cart';
      console.error('Error creating cart:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const addToCart = async (merchandiseId: string, quantity = 1) => {
    if (!cart.value) {
      // Create new cart if it doesn't exist
      return createCart([{ merchandiseId, quantity }]);
    }

    loading.value = true;
    error.value = null;
    try {
      const client = getShopifyService();
      const response = await client.addCartLines(cart.value.id, [{ merchandiseId, quantity }]);
      const data = response as CartLinesAddResponse;

      if (data.cartLinesAdd.userErrors?.length > 0) {
        throw new Error(data.cartLinesAdd.userErrors[0]?.message || 'Error adding to cart');
      }

      cart.value = data.cartLinesAdd.cart;
      return cart.value;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error adding to cart';
      console.error('Error adding to cart:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateCartLine = async (lineId: string, quantity: number) => {
    if (!cart.value) return null;

    loading.value = true;
    error.value = null;
    try {
      const client = getShopifyService();
      const response = await client.updateCartLines(cart.value.id, [{ id: lineId, quantity }]);
      const data = response as CartLinesUpdateResponse;

      cart.value = data.cartLinesUpdate.cart;
      return cart.value;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error updating cart line';
      console.error('Error updating cart line:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const removeFromCart = async (lineIds: string[]) => {
    if (!cart.value) return null;

    loading.value = true;
    error.value = null;
    try {
      const client = getShopifyService();
      const response = await client.removeCartLines(cart.value.id, lineIds);
      const data = response as CartLinesRemoveResponse;

      cart.value = data.cartLinesRemove.cart;
      return cart.value;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error removing from cart';
      console.error('Error removing from cart:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const fetchCart = async (cartId: string) => {
    loading.value = true;
    error.value = null;
    try {
      const client = getShopifyService();
      const response = await client.getCart(cartId);
      const data = response as CartResponse;

      cart.value = data.cart;
      return cart.value;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error fetching cart';
      console.error('Error fetching cart:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const clearCart = () => {
    cart.value = null;
    error.value = null;
  };

  return {
    cart,
    items,
    itemCount,
    totalPrice,
    subtotalPrice,
    currencyCode,
    checkoutUrl,
    loading,
    error,
    createCart,
    addToCart,
    updateCartLine,
    removeFromCart,
    fetchCart,
    clearCart,
  };
});
