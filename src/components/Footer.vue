<template>
  <footer class="bg-dark text-white q-pa-lg">
    <div class="row q-col-gutter-lg">
      <!-- Páginas Legales -->
      <div class="col-6 col-sm-6 col-md-3 text-center">
        <h3 class="subtitulo_responsivo q-mb-md">Páginas Legales</h3>
        <ul class="footer-links">
          <li>
            <router-link to="/privacy" class="text-white text-decoration-none">
              Política de Privacidad
            </router-link>
          </li>
          <li>
            <router-link to="/terms" class="text-white text-decoration-none">
              Términos y Condiciones
            </router-link>
          </li>
          <li>
            <router-link to="/cookies" class="text-white text-decoration-none">
              Política de Cookies
            </router-link>
          </li>
          <li>
            <router-link to="/legal-notice" class="text-white text-decoration-none">
              Aviso Legal
            </router-link>
          </li>
        </ul>
      </div>

      <!-- Mapa del Sitio -->
      <div class="col-6 col-sm-6 col-md-3 text-center">
        <h3 class="subtitulo_responsivo q-mb-md">Mapa del Sitio</h3>
        <ul class="footer-links">
          <li>
            <router-link to="/" class="text-white text-decoration-none"> Inicio </router-link>
          </li>
          <li>
            <router-link to="/products" class="text-white text-decoration-none">
              Productos
            </router-link>
          </li>
          <li>
            <router-link to="/services" class="text-white text-decoration-none">
              Servicios
            </router-link>
          </li>
          <li>
            <router-link to="/contact" class="text-white text-decoration-none">
              Contacto
            </router-link>
          </li>
        </ul>
      </div>

      <!-- Redes Sociales -->
      <div class="col-6 col-sm-6 col-md-3 text-center">
        <h3 class="subtitulo_responsivo q-mb-md">Síguenos</h3>
        <div class="social-links q-gutter-md">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <q-icon name="fab fa-facebook-f" size="lg" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <q-icon name="fab fa-twitter" size="lg" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <q-icon name="fab fa-instagram" size="lg" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <q-icon name="fab fa-linkedin-in" size="lg" />
          </a>
        </div>
      </div>

      <!-- Contacto Rápido -->
      <div class="col-6 col-sm-6 col-md-3 text-center">
        <h3 class="subtitulo_responsivo q-mb-md">Contacto</h3>
        <div class="q-gutter-sm">
          <p class="texto_responsivo q-mb-xs"><q-icon name="phone" size="sm" /> +34 123 456 789</p>
          <p class="texto_responsivo q-mb-xs">
            <q-icon name="email" size="sm" /> info@domotiks.com
          </p>
          <p class="texto_responsivo">
            <q-icon name="place" size="sm" /> Calle Principal 123, Ciudad
          </p>
        </div>
      </div>
    </div>

    <!-- Copyright -->
    <div class="copyright-section q-mt-lg q-pt-lg border-top">
      <div class="row items-center justify-between">
        <div class="col-12 col-md-6">
          <p class="texto_responsivo q-mb-none">
            &copy; {{ currentYear }} DomoTiks. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const currentYear = computed(() => new Date().getFullYear());

defineOptions({
  name: 'AppFooter',
});
</script>

<style scoped>
.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a {
  opacity: 0.9;
  transition: opacity 0.3s ease;
  text-decoration: none;
}

.footer-links a:hover {
  opacity: 1;
  text-decoration: underline;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  transition: background-color 0.3s ease;
  text-decoration: none;
}

.social-link:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.border-top {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}
</style>
