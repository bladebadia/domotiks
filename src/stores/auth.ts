// src/stores/auth.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { getShopifyService } from 'src/services/shopify';

interface Customer {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  acceptsMarketing?: boolean;
}

interface CustomerAccessToken {
  accessToken: string;
  expiresAt: string;
}

export const useAuthStore = defineStore('auth', () => {
  const customer = ref<Customer | null>(null);
  const accessToken = ref<string | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!accessToken.value && !!customer.value);

  // SSR-safe localStorage helpers
  const hasLocalStorage = () =>
    typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  const storageGet = (key: string): string | null => {
    if (!hasLocalStorage()) return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const storageSet = (key: string, value: string) => {
    if (!hasLocalStorage()) return;
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      console.warn('localStorage set error:', err);
    }
  };
  const storageRemove = (key: string) => {
    if (!hasLocalStorage()) return;
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      console.warn('localStorage remove error:', err);
    }
  };

  // Cargar datos del localStorage al inicializar (solo cliente)
  const init = () => {
    const storedToken = storageGet('shopify_customer_token');
    const storedCustomer = storageGet('shopify_customer');

    if (storedToken) {
      accessToken.value = storedToken;
    }
    if (storedCustomer) {
      try {
        customer.value = JSON.parse(storedCustomer);
      } catch (err) {
        console.error('Error parsing stored customer:', err);
        storageRemove('shopify_customer');
      }
    }
  };

  // Registrar nuevo cliente
  const register = async (input: {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    acceptsMarketing?: boolean;
  }) => {
    loading.value = true;
    error.value = null;

    try {
      const shopify = getShopifyService();

      // Crear el input limpiando campos vacíos
      const customerInput: {
        email: string;
        password: string;
        firstName?: string;
        lastName?: string;
        phone?: string;
        acceptsMarketing?: boolean;
      } = {
        email: input.email,
        password: input.password,
      };

      if (input.firstName) customerInput.firstName = input.firstName;
      if (input.lastName) customerInput.lastName = input.lastName;
      if (input.phone && input.phone.trim() !== '') customerInput.phone = input.phone;
      if (input.acceptsMarketing !== undefined)
        customerInput.acceptsMarketing = input.acceptsMarketing;

      // Crear cuenta
      const createResponse = await shopify.customerCreate(customerInput);
      console.log('Customer create response:', createResponse);

      // Verificar si hay errores de GraphQL
      if (createResponse.errors) {
        console.error('GraphQL errors:', createResponse.errors);
        if (createResponse.errors.graphQLErrors && createResponse.errors.graphQLErrors.length > 0) {
          const graphQLError = createResponse.errors.graphQLErrors[0];
          console.error('GraphQL error details:', graphQLError);
          throw new Error(graphQLError.message || 'Error de GraphQL al crear la cuenta');
        }
        throw new Error(createResponse.errors.message || 'Error al crear la cuenta');
      }

      const data = createResponse.data;

      // Validar que la respuesta tenga la estructura esperada
      if (!data || !data.customerCreate) {
        console.error('Respuesta inesperada de customerCreate:', createResponse);
        throw new Error('Respuesta inválida de la API de Shopify');
      }

      if (data.customerCreate.customerUserErrors?.length > 0) {
        const errorMsg = data.customerCreate.customerUserErrors[0]?.message;
        throw new Error(errorMsg || 'Error al crear la cuenta');
      }

      // Validar que el cliente se creó correctamente
      if (!data.customerCreate.customer) {
        throw new Error('No se pudo crear la cuenta de cliente');
      }

      // Iniciar sesión automáticamente después de registrarse
      const loginResponse = await shopify.customerAccessTokenCreate(input.email, input.password);
      const loginData = loginResponse.data;

      if (!loginData || !loginData.customerAccessTokenCreate) {
        console.error('Respuesta inesperada de customerAccessTokenCreate:', loginResponse);
        throw new Error('Respuesta inválida al iniciar sesión');
      }

      if (loginData.customerAccessTokenCreate.customerUserErrors?.length > 0) {
        const errorMsg = loginData.customerAccessTokenCreate.customerUserErrors[0]?.message;
        throw new Error(errorMsg || 'Error al iniciar sesión');
      }

      const tokenData: CustomerAccessToken =
        loginData.customerAccessTokenCreate.customerAccessToken;
      accessToken.value = tokenData.accessToken;
      customer.value = data.customerCreate.customer;

      // Guardar en localStorage (solo cliente)
      storageSet('shopify_customer_token', tokenData.accessToken);
      if (customer.value) {
        storageSet('shopify_customer', JSON.stringify(customer.value));
      }

      return { customer: customer.value, token: tokenData };
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error al registrar';
      console.error('Error en registro:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Iniciar sesión
  const login = async (email: string, password: string) => {
    loading.value = true;
    error.value = null;

    try {
      const shopify = getShopifyService();
      const response = await shopify.customerAccessTokenCreate(email, password);
      const data = response.data;

      if (data.customerAccessTokenCreate.customerUserErrors?.length > 0) {
        const errorMsg = data.customerAccessTokenCreate.customerUserErrors[0]?.message;
        throw new Error(errorMsg || 'Error al iniciar sesión');
      }

      const tokenData: CustomerAccessToken = data.customerAccessTokenCreate.customerAccessToken;

      console.log('customerAccessToken:', tokenData.accessToken);
      console.log('Token expires at:', tokenData.expiresAt);
      accessToken.value = tokenData.accessToken;

      // Obtener información del cliente
      const customerResponse = await shopify.getCustomer(tokenData.accessToken);
      const customerData = customerResponse.data;
      customer.value = customerData.customer;

      console.log('Customer data:', customer.value);

      // Guardar en localStorage (solo cliente)
      storageSet('shopify_customer_token', tokenData.accessToken);
      if (customer.value) {
        storageSet('shopify_customer', JSON.stringify(customer.value));
      }

      return { customer: customer.value, token: tokenData };
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error al iniciar sesión';
      console.error('Error en login:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Cerrar sesión
  const logout = async () => {
    loading.value = true;
    error.value = null;

    try {
      if (accessToken.value) {
        const shopify = getShopifyService();
        await shopify.customerAccessTokenDelete(accessToken.value);
      }
    } catch (err) {
      console.error('Error al cerrar sesión:', err);
    } finally {
      // Limpiar estado independientemente del resultado
      accessToken.value = null;
      customer.value = null;
      storageRemove('shopify_customer_token');
      storageRemove('shopify_customer');
      loading.value = false;
    }
  };

  // Refrescar información del cliente
  const refreshCustomer = async () => {
    if (!accessToken.value) return;

    loading.value = true;
    error.value = null;

    try {
      const shopify = getShopifyService();
      const response = await shopify.getCustomer(accessToken.value);
      const data = response.data;

      if (data.customer) {
        customer.value = data.customer;
        if (customer.value) {
          storageSet('shopify_customer', JSON.stringify(customer.value));
        }
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error al actualizar información';
      console.error('Error al refrescar cliente:', err);
      // Si el token expiró, cerrar sesión
      if (err instanceof Error && err.message.includes('token')) {
        await logout();
      }
    } finally {
      loading.value = false;
    }
  };

  // Inicializar al crear el store
  init();

  return {
    customer,
    accessToken,
    loading,
    error,
    isAuthenticated,
    register,
    login,
    logout,
    refreshCustomer,
  };
});
