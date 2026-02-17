import { createStorefrontApiClient } from '@shopify/storefront-api-client';
import type { StorefrontApiClient } from '@shopify/storefront-api-client';

export interface ShopifyConfig {
  storeDomain: string;
  storefrontAccessToken: string;
  apiVersion: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  images: Array<{ originalSrc: string }>;
}

interface ImageNode {
  url: string;
}

interface ImageEdge {
  node: ImageNode;
}

interface ProductNode {
  id: string;
  title: string;
  description: string;
  images: ImageNode[];
}

interface ProductEdge {
  node: ProductNode;
}

interface ProductWithImageEdges {
  id: string;
  title: string;
  description: string;
  images: {
    edges: ImageEdge[];
  };
}

class ShopifyService {
  private client: StorefrontApiClient | null = null;
  private config: ShopifyConfig | null = null;

  init(config: ShopifyConfig): StorefrontApiClient {
    this.config = config;
    this.client = createStorefrontApiClient({
      storeDomain: config.storeDomain,
      publicAccessToken: config.storefrontAccessToken,
      apiVersion: config.apiVersion,
    });
    return this.client;
  }

  getClient(): StorefrontApiClient | null {
    return this.client;
  }

  async fetchProducts(): Promise<Product[]> {
    if (!this.client) throw new Error('Client not initialized');
    const query = `{
      products(first: 10) {
        edges {
          node {
            id
            title
            description
            images {
              url
            }
          }
        }
      }
    }`;
    const response = await this.client.request(query);
    return response.data.products.edges.map((edge: ProductEdge) => ({
      ...edge.node,
      images: edge.node.images.map((img: ImageNode) => ({ originalSrc: img.url })),
    }));
  }

  async fetchProductById(id: string): Promise<Product | null> {
    if (!this.client) throw new Error('Client not initialized');
    const query = `
      query GetProduct($id: ID!) {
        product(id: $id) {
          id
          title
          description
          images(first: 10) {
            edges {
              node {
                url
              }
            }
          }
        }
      }
    `;
    const response = await this.client.request(query, {
      variables: { id },
    });
    if (!response.data.product) return null;
    const product = response.data.product as ProductWithImageEdges;
    return {
      ...product,
      images: product.images.edges.map((edge: ImageEdge) => ({
        originalSrc: edge.node.url,
      })),
    };
  }

  // Obtener productos
  async getProducts(first = 10, after?: string) {
    const query = `
      query GetProducts($first: Int!, $after: String) {
        products(first: $first, after: $after) {
          edges {
            node {
              id
              title
              description
              handle
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 1) {
                edges {
                  node {
                    url
                    altText
                  }
                }
              }
              variants(first: 1) {
                edges {
                  node {
                    id
                    title
                    availableForSale
                    priceV2 {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
            cursor
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { first, after },
      });
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products.');
    }
  }

  // Obtener colección por handle (categoría)
  async getCollectionByHandle(handle: string, first = 20) {
    const query = `
      query getCollection($handle: String!, $first: Int!) {
        collection(handle: $handle) {
          id
          title
          handle
          description
          descriptionHtml
          updatedAt
          image {
            url
            altText
            width
            height
          }
          seo {
            title
            description
          }
          tarjeta: metafield(namespace: "custom", key: "tarjeta") {
            type
            reference {
              ... on Metaobject {
                id
                type
                fields {
                  key
                  value
                  type
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                        width
                        height
                      }
                    }
                  }
                }
              }
            }
          }
          sellos_confianza: metafield(namespace: "custom", key: "sellos_confianza") {
            type
            value
          }
          texto_baner: metafield(namespace: "custom", key: "texto_baner") {
            type
            value
          }
          products(first: $first) {
            edges {
              node {
                id
                title
                handle
                description
                descriptionHtml
                productType
                vendor
                tags
                availableForSale
                priceRange {
                  minVariantPrice {
                    amount
                    currencyCode
                  }
                  maxVariantPrice {
                    amount
                    currencyCode
                  }
                }
                images(first: 5) {
                  edges {
                    node {
                      url
                      altText
                      width
                      height
                    }
                  }
                }
                variants(first: 10) {
                  edges {
                    node {
                      id
                      title
                      availableForSale
                      priceV2 {
                        amount
                        currencyCode
                      }
                      image {
                        url
                        altText
                      }
                    }
                  }
                }
              }
            }
            pageInfo {
              hasNextPage
              hasPreviousPage
            }
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      const response = await this.client.request(query, {
        variables: { handle, first },
      });
      console.log('Collection Data:', response.data?.collection);

      return response;
    } catch (error) {
      console.error('Error fetching collection by handle:', error);
      throw new Error('Failed to fetch collection.');
    }
  }

  // Obtener producto por handle
  async getProductByHandle(handle: string) {
    const query = `
      query GetProductByHandle($handle: String!) {
        productByHandle(handle: $handle) {
          id
          title
          handle
          description
          descriptionHtml
          productType
          vendor
          tags
          availableForSale
          createdAt
          updatedAt
          publishedAt
          onlineStoreUrl
          
          # Imágenes del producto
          images(first: 20) {
            edges {
              node {
                id
                url
                altText
                width
                height
              }
            }
          }
          
          # Imagen destacada
          featuredImage {
            id
            url
            altText
            width
            height
          }
          
          # Rango de precio
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
          
          # Variantes
          variants(first: 100) {
            edges {
              node {
                id
                title
                sku
                availableForSale
                quantityAvailable
                currentlyNotInStock
                
                # Precio
                priceV2 {
                  amount
                  currencyCode
                }
                
                # Precio comparativo
                compareAtPriceV2 {
                  amount
                  currencyCode
                }
                
                # Imagen de la variante
                image {
                  id
                  url
                  altText
                  width
                  height
                }
                
                # Opciones seleccionadas
                selectedOptions {
                  name
                  value
                }
                
                # Peso
                weight
                weightUnit
              }
            }
          }
          
          # Opciones del producto
          options {
            id
            name
            values
          }
          
          # Colecciones
          collections(first: 10) {
            edges {
              node {
                id
                title
                handle
              }
            }
          }
          
          # SEO
          seo {
            title
            description
          }
          
          # Metafields personalizados
          valoracion: metafield(namespace: "custom", key: "valoracion") {
            id
            namespace
            key
            value
            type
          }
          
          compatibilidad: metafield(namespace: "custom", key: "compatibilidad") {
            id
            namespace
            key
            value
            type
          }
          
          descripcion_larga: metafield(namespace: "custom", key: "descripcion_larga") {
            id
            namespace
            key
            value
            type
          }
          
          detalles_producto: metafield(namespace: "custom", key: "detalles_producto") {
            id
            namespace
            key
            value
            type
          }
          
          documentos_producto: metafield(namespace: "custom", key: "documentos_producto") {
            id
            namespace
            key
            value
            type
          }
          
          caracteristicas_destacadas: metafield(namespace: "custom", key: "caracteristicas_destacadas") {
            id
            namespace
            key
            value
            type
          }
          
          productos_asociados: metafield(namespace: "custom", key: "productos_asociados") {
            id
            namespace
            key
            value
            type
          }
          
          aplicaciones: metafield(namespace: "custom", key: "aplicaciones") {
            id
            namespace
            key
            value
            type
          }
          
          funciones: metafield(namespace: "custom", key: "funciones") {
            id
            namespace
            key
            value
            type
          }
          
          caracteristicas_tecnicas: metafield(namespace: "custom", key: "caracteristicas_tecnicas") {
            id
            namespace
            key
            value
            type
          }
          
          esquemas: metafield(namespace: "custom", key: "esquemas") {
            id
            namespace
            key
            value
            type
          }
          
          instalacion: metafield(namespace: "custom", key: "instalacion") {
            id
            namespace
            key
            value
            type
          }
          
          relacionados: metafield(namespace: "custom", key: "relacionados") {
            id
            namespace
            key
            value
            type
          }
          
          tarjeta: metafield(namespace: "custom", key: "tarjeta") {
            id
            namespace
            key
            value
            type
            reference {
              ... on Metaobject {
                id
                type
                fields {
                  key
                  value
                  type
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                        width
                        height
                      }
                    }
                  }
                }
              }
            }
          }
          
          sellos_confianza: metafield(namespace: "custom", key: "sellos_confianza") {
            id
            namespace
            key
            value
            type
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      console.log('Fetching product with handle:', handle);
      const response = await this.client.request(query, {
        variables: { handle },
      });
      console.log('Product response:', response);
      return response;
    } catch (error) {
      console.error('Error fetching product by handle:', error);
      console.error('Full error details:', JSON.stringify(error, null, 2));
      throw new Error('Failed to fetch product by handle.');
    }
  }

  // Crear carrito
  async createCart(lines: Array<{ merchandiseId: string; quantity: number }>) {
    const query = `
      mutation CreateCart($input: CartInput!) {
        cartCreate(input: $input) {
          cart {
            id
            checkoutUrl
            lines(first: 10) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      priceV2 {
                        amount
                        currencyCode
                      }
                      product {
                        title
                        images(first: 1) {
                          edges {
                            node {
                              url
                              altText
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { input: { lines } },
      });
    } catch (error) {
      console.error('Error creating cart:', error);
      throw new Error('Failed to create cart.');
    }
  }

  // Agregar líneas al carrito
  async addCartLines(cartId: string, lines: Array<{ merchandiseId: string; quantity: number }>) {
    const query = `
      mutation AddCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            id
            checkoutUrl
            lines(first: 50) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      priceV2 {
                        amount
                        currencyCode
                      }
                      product {
                        title
                        images(first: 1) {
                          edges {
                            node {
                              url
                              altText
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { cartId, lines },
      });
    } catch (error) {
      console.error('Error adding cart lines:', error);
      throw new Error('Failed to add cart lines.');
    }
  }

  // Actualizar líneas del carrito
  async updateCartLines(cartId: string, lines: Array<{ id: string; quantity: number }>) {
    const query = `
      mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            id
            lines(first: 50) {
              edges {
                node {
                  id
                  quantity
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { cartId, lines },
      });
    } catch (error) {
      console.error('Error updating cart lines:', error);
      throw new Error('Failed to update cart lines.');
    }
  }

  // Eliminar líneas del carrito
  async removeCartLines(cartId: string, lineIds: string[]) {
    const query = `
      mutation RemoveCartLines($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            id
            lines(first: 50) {
              edges {
                node {
                  id
                  quantity
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { cartId, lineIds },
      });
    } catch (error) {
      console.error('Error removing cart lines:', error);
      throw new Error('Failed to remove cart lines.');
    }
  }

  // Obtener carrito por ID
  async getCart(cartId: string) {
    const query = `
      query GetCart($cartId: ID!) {
        cart(id: $cartId) {
          id
          checkoutUrl
          lines(first: 50) {
            edges {
              node {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    priceV2 {
                      amount
                      currencyCode
                    }
                    product {
                      title
                      handle
                      images(first: 1) {
                        edges {
                          node {
                            url
                            altText
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          cost {
            totalAmount {
              amount
              currencyCode
            }
            subtotalAmount {
              amount
              currencyCode
            }
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { cartId },
      });
    } catch (error) {
      console.error('Error fetching cart:', error);
      throw new Error('Failed to fetch cart.');
    }
  }

  // Crear cuenta de cliente
  async customerCreate(input: {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    acceptsMarketing?: boolean;
  }) {
    const query = `
      mutation customerCreate($input: CustomerCreateInput!) {
        customerCreate(input: $input) {
          customer {
            id
            email
            firstName
            lastName
            phone
          }
          customerUserErrors {
            code
            field
            message
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { input },
      });
    } catch (error) {
      console.error('Error creating customer:', error);
      throw new Error('Failed to create customer.');
    }
  }

  // Iniciar sesión de cliente (obtener access token)
  async customerAccessTokenCreate(email: string, password: string) {
    const query = `
      mutation customerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
        customerAccessTokenCreate(input: $input) {
          customerAccessToken {
            accessToken
            expiresAt
          }
          customerUserErrors {
            code
            field
            message
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: {
          input: { email, password },
        },
      });
    } catch (error) {
      console.error('Error creating customer access token:', error);
      throw new Error('Failed to create customer access token.');
    }
  }

  // Obtener información del cliente actual
  async getCustomer(customerAccessToken: string) {
    const query = `
      query getCustomer($customerAccessToken: String!) {
        customer(customerAccessToken: $customerAccessToken) {
          id
          email
          firstName
          lastName
          phone
          acceptsMarketing
          defaultAddress {
            address1
            address2
            city
            province
            country
            zip
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { customerAccessToken },
      });
    } catch (error) {
      console.error('Error fetching customer:', error);
      throw new Error('Failed to fetch customer.');
    }
  }

  // Cerrar sesión (revocar access token)
  async customerAccessTokenDelete(customerAccessToken: string) {
    const query = `
      mutation customerAccessTokenDelete($customerAccessToken: String!) {
        customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
          deletedAccessToken
          deletedCustomerAccessTokenId
          userErrors {
            field
            message
          }
        }
      }
    `;

    try {
      if (!this.client) throw new Error('Client not initialized');
      return await this.client.request(query, {
        variables: { customerAccessToken },
      });
    } catch (error) {
      console.error('Error deleting customer access token:', error);
      throw new Error('Failed to delete customer access token.');
    }
  }
}

// Instancia singleton del servicio
const shopifyService = new ShopifyService();

export function initShopifyClient(config: ShopifyConfig) {
  return shopifyService.init(config);
}

export function getShopifyClient() {
  return shopifyService.getClient();
}

export function getShopifyService() {
  return shopifyService;
}

export default shopifyService;
