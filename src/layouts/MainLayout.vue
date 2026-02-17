<template>
  <q-layout view="lHh Lpr lFf" @scroll="onScroll">
    <q-header :style="{ transform: `translateY(${headerTranslate}px)` }">
      <q-bar class="bg-primary text-white" style="height: 4%">
        <q-resize-observer @resize="onBarResize" />
        <div class="col text-center text-weight-bold text-white">
          <p class="text-white subtitulo_responsivo">
            ¡Bienvenido a Domotiks! Envíos baratos
             en pedidos superiores a 50€
          </p>
        </div>
      </q-bar>
      <q-toolbar class="bg-white text-primary" style="border-bottom: 5px solid var(--q-primary)">
        <div class="row full-width">
          <q-btn
            v-if="isMobile"
            flat
            dense
            round
            icon="menu"
            size="lg"
            aria-label="Menu"
            @click="toggleLeftDrawer"
            class="q-mr-sm"
          />
          <q-img
            src="/icons/logo_domotiks_texto_negro.png"
            fit="contain"
            :style="{ width: logoPx, height: 'auto' }"
            :class="{ 'absolute-center': isMobile }"
          />
          <div v-if="!isMobile" class="row items-end justify-center col q-gutter-xl">
            <q-btn flat label="HOME" to="/" class="subtitulo_responsivo-sm text-secondary" />

            <div @mouseenter="showProductosMenu" @mouseleave="hideProductosMenu">
              <q-btn flat label="PRODUCTOS" class="subtitulo_responsivo-sm text-secondary">
                <q-menu
                  ref="productosMenu"
                  anchor="bottom middle"
                  self="top middle"
                  @mouseenter="showProductosMenu"
                  @mouseleave="hideProductosMenu"
                >
                  <q-list style="min-width: 250px">
                    <q-item
                      clickable
                      v-close-popup
                      class="text-accent"
                      @click="onCategoryClick('interruptores-inteligentes')"
                    >
                      <q-item-section>
                        <q-item-label>Interruptores Inteligentes</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('interruptores-de-pared')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Interruptores de Pared</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('enchufes-inteligentes')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Enchufes Inteligentes</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('hubs-gateways')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Hubs y gateways</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('control-alumbrado')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Control de alumbrado</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('sensores-inteligentes')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Sensores inteligentes</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('actuadores')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Actuadores</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('accesorios')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Accesorios</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('camaras-seguridad')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Camaras de seguridad CCTV</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      @click="onCategoryClick('detectores')"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Detectores</q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-btn>
            </div>

            <div @mouseenter="showServiciosMenu" @mouseleave="hideServiciosMenu">
              <q-btn flat label="SERVICIOS" class="subtitulo_responsivo-sm text-secondary">
                <q-menu
                  ref="serviciosMenu"
                  anchor="bottom middle"
                  self="top middle"
                  @mouseenter="showServiciosMenu"
                  @mouseleave="hideServiciosMenu"
                >
                  <q-list style="min-width: 250px">
                    <q-item
                      clickable
                      v-close-popup
                      to="/services?type=asistencia-tecnica"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Asistencia Técnica</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      to="/services?type=instalacion"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Instalación</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item
                      clickable
                      v-close-popup
                      to="/services?type=presupuesto"
                      class="text-accent"
                    >
                      <q-item-section>
                        <q-item-label>Calcula tu Presupuesto</q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-btn>
            </div>
            <q-btn
              flat
              label="CONTACTO"
              to="/contact"
              class="subtitulo_responsivo-sm text-secondary"
            />
          </div>

          <div
            class="row items-center justify-end q-mr-lg"
            :class="isMobile ? 'col q-gutter-none ' : 'q-gutter-md'"
          >
            <!-- Selector de idioma -->
            <q-btn flat round :size="iconBtnSize" icon="language" class="text-accent">
              <q-menu anchor="bottom right" self="top right">
                <q-list style="min-width: 150px">
                  <q-item clickable v-ripple @click="changeLanguage('en-US')">
                    <q-item-section>
                      <q-item-label>English</q-item-label>
                    </q-item-section>
                  </q-item>
                  <q-item clickable v-ripple @click="changeLanguage('es')">
                    <q-item-section>
                      <q-item-label>Español</q-item-label>
                    </q-item-section>
                  </q-item>
                  <q-item clickable v-ripple @click="changeLanguage('fr')">
                    <q-item-section>
                      <q-item-label>Français</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <!-- Icono de cuenta -->
            <q-btn flat round :size="iconBtnSize" icon="account_circle" class="text-accent">
              <q-menu anchor="bottom right" self="top right">
                <q-list style="min-width: 200px">
                  <template v-if="isAuthenticated">
                    <q-item-label header class="text-weight-bold">
                      {{ customerName || 'Mi Cuenta' }}
                    </q-item-label>
                    <q-item clickable v-ripple to="/orders">
                      <q-item-section avatar>
                        <q-icon name="receipt_long" />
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>Mis Pedidos</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item clickable v-ripple to="/account">
                      <q-item-section avatar>
                        <q-icon name="person" />
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>Datos Personales</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-separator />
                    <q-item clickable v-ripple @click="logout">
                      <q-item-section avatar>
                        <q-icon name="logout" />
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>Cerrar Sesión</q-item-label>
                      </q-item-section>
                    </q-item>
                  </template>
                  <template v-else>
                    <q-item-label header>Bienvenido</q-item-label>
                    <q-item clickable v-ripple to="/register">
                      <q-item-section avatar>
                        <q-icon name="person_add" />
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>Registrarse</q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item clickable v-ripple to="/login">
                      <q-item-section avatar>
                        <q-icon name="login" />
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>Iniciar Sesión</q-item-label>
                      </q-item-section>
                    </q-item>
                  </template>
                </q-list>
              </q-menu>
            </q-btn>

            <!-- Icono de carrito -->
            <q-btn flat round :size="iconBtnSize" icon="shopping_cart" to="/cart" class="text-accent">
              <q-badge color="accent" floating rounded>{{ cartItemCount }}</q-badge>
            </q-btn>
          </div>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-if="isMobile"
      v-model="leftDrawerOpen"
      behavior="mobile"
      bordered
      :width="200"
      overlay
      elevated
    >
      <q-list class="q-py-none q-px-none" style="max-height: calc(100vh - 64px); overflow-y: auto">
        <q-item clickable to="/" @click="leftDrawerOpen = false">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Inicio</q-item-label>
          </q-item-section>
        </q-item>

        <q-expansion-item
          ref="productosExpansion"
          icon="shopping_bag"
          label="Productos"
          header-class="text-primary"
        >
          <q-list class="q-pl-md">
            <q-item
              clickable
              @click="
                onCategoryClick('interruptores-inteligentes');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Interruptores inteligentes</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('interruptores-de-pared');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Interruptores de pared</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('enchufes-inteligentes');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Enchufes inteligentes</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('hubs-gateways');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Hubs y gateways</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('control-alumbrado');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Control de alumbrado</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('sensores-inteligentes');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Sensores inteligentes</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('actuadores');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Actuadores</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('accesorios');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Accesorios</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('camaras-seguridad');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Camaras de seguridad CCTV</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              clickable
              @click="
                onCategoryClick('detectores');
                leftDrawerOpen = false;
              "
            >
              <q-item-section>
                <q-item-label caption>Detectores</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>

        <q-expansion-item
          ref="serviciosExpansion"
          icon="build"
          label="Servicios"
          header-class="text-primary"
        >
          <q-list class="q-pl-md">
            <q-item
              clickable
              to="/services?type=asistencia-tecnica"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>
                <q-item-label caption>Asistencia Técnica</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable to="/services?type=instalacion" @click="leftDrawerOpen = false">
              <q-item-section>
                <q-item-label caption>Instalación</q-item-label>
              </q-item-section>
            </q-item>
            <q-item clickable to="/services?type=presupuesto" @click="leftDrawerOpen = false">
              <q-item-section>
                <q-item-label caption>Calcula tu Presupuesto</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>

        <q-item clickable to="/contact" @click="leftDrawerOpen = false">
          <q-item-section avatar>
            <q-icon name="contact_mail" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Contacto</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <Footer />
  </q-layout>
</template>

<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import { useCartStore } from 'stores/cart';
import { useAuthStore } from 'stores/auth';
import { useCategoriesStore } from 'stores/categories';
import Footer from 'src/components/Footer.vue';
import 'src/css/estilosGenerales.scss';

const cartStore = useCartStore();
const authStore = useAuthStore();
const router = useRouter();
const $q = useQuasar();

const headerTranslate = ref(0);
const barHeight = ref(32);

function onBarResize(size: { height: number }) {
  barHeight.value = size.height;
}

function onScroll(info: { position: number }) {
  if (info.position > 0) {
    headerTranslate.value = -Math.min(info.position, barHeight.value);
  } else {
    headerTranslate.value = 0;
  }
}

const leftDrawerOpen = ref(false);
const productosExpansion = ref<{ hide: () => void } | null>(null);
const serviciosExpansion = ref<{ hide: () => void } | null>(null);
const productosMenu = ref<{ show: () => void; hide: () => void } | null>(null);
const serviciosMenu = ref<{ show: () => void; hide: () => void } | null>(null);
const isMobile = computed(() => $q.screen.lt.md);
const iconBtnSize = computed(() => ($q.screen.lt.md ? 'sm' : 'md'));
const logoPx = computed(() => ($q.screen.lt.md ? '80px' : '130px'));

const cartItemCount = computed(() => {
  return cartStore.items.length;
});

const isAuthenticated = computed(() => {
  return authStore.isAuthenticated;
});

const customerName = computed(() => {
  const customer = authStore.customer;
  if (customer?.firstName) {
    return customer.lastName ? `${customer.firstName} ${customer.lastName}` : customer.firstName;
  }
  return customer?.email || '';
});

async function onCategoryClick(slug: string) {
  try {
    // Obtener la categoría por slug
    const categoriesStore = useCategoriesStore();
    const category = categoriesStore.getAllCategoriesMetadata().find((cat) => cat.slug === slug);

    if (!category) {
      throw new Error(`Categoría no encontrada para slug: ${slug}`);
    }

    // Navegar usando el slug local - preFetch se encargará de cargar los productos
    await router.push({ name: 'category', params: { slug: category.slug } });
  } catch (error) {
    console.error('Error al cargar la categoría:', error);
    $q.notify({
      type: 'negative',
      message: 'No se pudo cargar la categoría',
      caption: error instanceof Error ? error.message : 'Error desconocido',
    });
  }
}

watchEffect(() => {
  if (!isMobile.value) {
    leftDrawerOpen.value = false;
  }
});

watchEffect(() => {
  if (!leftDrawerOpen.value) {
    productosExpansion.value?.hide();
    serviciosExpansion.value?.hide();
  }
});

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function changeLanguage(lang: string) {
  locale.value = lang;
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    window.localStorage.setItem('language', lang);
  }
}

async function logout() {
  try {
    await authStore.logout();
    $q.notify({
      type: 'positive',
      message: 'Sesión cerrada correctamente',
    });
    void router.push('/');
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    $q.notify({
      type: 'negative',
      message: 'Error al cerrar sesión',
    });
  }
}

let productosTimeout: ReturnType<typeof setTimeout> | null = null;
let serviciosTimeout: ReturnType<typeof setTimeout> | null = null;

function showProductosMenu() {
  if (productosTimeout) {
    clearTimeout(productosTimeout);
    productosTimeout = null;
  }
  serviciosMenu.value?.hide();
  productosMenu.value?.show();
}

function hideProductosMenu() {
  productosTimeout = setTimeout(() => {
    productosMenu.value?.hide();
  }, 200);
}

function showServiciosMenu() {
  if (serviciosTimeout) {
    clearTimeout(serviciosTimeout);
    serviciosTimeout = null;
  }
  productosMenu.value?.hide();
  serviciosMenu.value?.show();
}

function hideServiciosMenu() {
  serviciosTimeout = setTimeout(() => {
    serviciosMenu.value?.hide();
  }, 200);
}
</script>

<style scoped>
.brand-text {
  font-size: clamp(18px, 2.2vw, 26px);
  line-height: 1.2;
  white-space: nowrap;
}

.search-compact .q-field__control {
  min-height: 32px;
  border-radius: 9999px;
}

.search-compact .q-field__control-container,
.search-compact .q-field__marginal {
  min-height: 28px;
}

.search-compact .q-field__native {
  min-height: 22px;
  padding: 2px 10px;
}

:deep(.q-drawer__backdrop) {
  background-color: rgba(0, 0, 0, 0.3);
}

:deep(.q-drawer--mobile) {
  height: fit-content !important;
}

:deep(.q-drawer__content) {
  padding: 0 !important;
}
</style>