/**
 * Pinia Store para Categorías
 * Combina datos locales (SEO) con productos dinámicos de Shopify
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { getShopifyService } from 'src/services/shopify';
import {
  getCategoryBySlug,
  getCategoryByShopifyHandle,
  getAllCategories,
} from 'src/data/categories';
import type { CategoryMetadata } from 'src/data/categories';
import type { ShopifyProduct } from 'src/types/shopify';

export interface CategoryWithProducts extends CategoryMetadata {
  products: ShopifyProduct[];
  productsLoading: boolean;
  productsError: string | null;
  // Metadatos de Shopify
  shopifyImage?: {
    url: string;
    altText?: string;
    width?: number;
    height?: number;
  } | null;
  shopifyDescription?: string;
  shopifyDescriptionHtml?: string;
  shopifyBannerText?: string | null;
  sellosConfianza?: string[]; // Sellos de confianza desde Shopify
}

export const useCategoriesStore = defineStore('categories', () => {
  const categories = ref<Map<string, CategoryWithProducts>>(new Map());
  const allCategoriesMetadata = ref<CategoryMetadata[]>(getAllCategories());

  /**
   * Obtener categoría por slug (con o sin productos)
   */
  const getCategoryBySlugWithProducts = computed(() => {
    return (slug: string) => categories.value.get(slug);
  });

  /**
   * Obtener metadata de categoría (solo datos locales)
   */
  const getCategoryMetadata = computed(() => {
    return (slug: string) => getCategoryBySlug(slug);
  });

  /**
   * Obtener todas las categorías (metadata)
   */
  const getAllCategoriesMetadata = computed(() => {
    return () => allCategoriesMetadata.value;
  });

  /**
   * Cargar categoría con productos desde Shopify
   */
  const loadCategoryProducts = async (slug: string, productsLimit = 24, forceReload = false) => {
    try {
      // Obtener metadata local
      const metadata = getCategoryBySlug(slug);
      if (!metadata) {
        throw new Error(`Categoría no encontrada: ${slug}`);
      }

      // Verificar si ya está cargada y no forzar recarga
      const existingCategory = categories.value.get(slug);
      if (!forceReload && existingCategory) {
        // Si ya tiene productos, no recargar
        if (existingCategory.products.length > 0 && !existingCategory.productsLoading) {
          return;
        }
        // Si ya está cargando, no iniciar otra carga
        if (existingCategory.productsLoading) {
          return;
        }
      }

      // Inicializar entrada en map si no existe
      if (!categories.value.has(slug)) {
        categories.value.set(slug, {
          ...metadata,
          products: [],
          productsLoading: true,
          productsError: null,
        });
      }

      // Marcar como cargando
      const category = categories.value.get(slug)!;
      category.productsLoading = true;
      category.productsError = null;

      // Cargar productos de Shopify
      const shopify = getShopifyService();
      console.log(`[CategoriesStore] fetching collection ${metadata.shopifyHandle}`);
      const response = await shopify.getCollectionByHandle(metadata.shopifyHandle, productsLimit);

      // Actualizar con productos
      const collectionData = response?.data?.collection;

      if (!collectionData) {
        console.warn(`No collection data found for handle: ${metadata.shopifyHandle}`);
        category.products = [];
        category.productsLoading = false;
        category.productsError = 'No se encontraron productos para esta categoría';
        return;
      }

      // Guardar metadatos de Shopify (imagen, descripción)
      if (collectionData.image) {
        category.shopifyImage = {
          url: collectionData.image.url,
          altText: collectionData.image.altText,
          width: collectionData.image.width,
          height: collectionData.image.height,
        };
      } else {
        category.shopifyImage = null;
      }

      if (collectionData.descriptionHtml) {
        category.shopifyDescriptionHtml = collectionData.descriptionHtml;
      }

      if (collectionData.description) {
        category.shopifyDescription = collectionData.description;
      }

      // Texto del banner (metafield Texto_Baner)
      category.shopifyBannerText = collectionData.texto_baner?.value || null;

      // Sellos de confianza desde metafield de Shopify
      if (collectionData.sellos_confianza?.value) {
        try {
          category.sellosConfianza = JSON.parse(collectionData.sellos_confianza.value);
        } catch {
          category.sellosConfianza = [];
        }
      } else {
        category.sellosConfianza = [];
      }

      const edges = collectionData?.products?.edges as Array<{ node: ShopifyProduct }> | undefined;
      category.products = edges ? edges.map((e) => e.node) : [];
      category.productsLoading = false;
      console.log(`[CategoriesStore] loadCategoryProducts done`, {
        slug,
        productsCount: category.products.length,
      });
    } catch (error) {
      const category = categories.value.get(slug);
      if (category) {
        category.productsLoading = false;
        category.productsError =
          error instanceof Error ? error.message : 'Error cargando productos';
      }
      console.error(`Error loading category ${slug}:`, error);
    }
  };

  /**
   * Precargar múltiples categorías (útil para SEO/SSR)
   */
  const preloadCategories = async (slugs: string[]) => {
    try {
      await Promise.all(slugs.map((slug) => loadCategoryProducts(slug)));
    } catch (error) {
      console.error('Error preloading categories:', error);
    }
  };

  /**
   * Obtener categoría por handle de Shopify (con productos)
   */
  const loadCategoryByShopifyHandle = async (handle: string, productsLimit = 24) => {
    const metadata = getCategoryByShopifyHandle(handle);
    if (!metadata) {
      throw new Error(`Categoría no encontrada para handle: ${handle}`);
    }
    await loadCategoryProducts(metadata.slug, productsLimit);
    return categories.value.get(metadata.slug);
  };

  /**
   * Limpiar cache de una categoría
   */
  const clearCategory = (slug: string) => {
    categories.value.delete(slug);
  };

  /**
   * Limpiar todo el cache
   */
  const clearAll = () => {
    categories.value.clear();
  };

  return {
    // State
    categories: computed(() => Array.from(categories.value.values())),

    // Getters
    getCategoryBySlugWithProducts,
    getCategoryMetadata,
    getAllCategoriesMetadata,

    // Actions
    loadCategoryProducts,
    preloadCategories,
    loadCategoryByShopifyHandle,
    clearCategory,
    clearAll,
  };
});
