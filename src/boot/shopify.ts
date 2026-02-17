import axios from 'axios';

const shopifyApi = axios.create({
  baseURL: 'https://tu-tienda.myshopify.com/admin/api/2023-10', // Cambia por tu dominio y versión
  headers: {
    'X-Shopify-Access-Token': 'TU_ACCESS_TOKEN', // Reemplaza por tu token
    'Content-Type': 'application/json',
  },
});

export async function fetchShopifyProducts() {
  const response = await shopifyApi.get('/products.json');
  return response.data.products;
}
