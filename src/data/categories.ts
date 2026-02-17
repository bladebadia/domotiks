/**
 * Datos locales de categorías para SEO
 * Mantiene metadata, slugs y descripciones
 * Los productos se cargan dinámicamente de Shopify
 */

export interface CategoryMetadata {
  id: string;
  slug: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  shopifyHandle: string; // ID de colección en Shopify
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  icon?: string;
  order?: number;
}

// Interfaz extendida con datos dinámicos de Shopify
export interface CategoryWithShopifyData extends CategoryMetadata {
  image?: {
    url: string;
    altText?: string;
  };
  sellosConfianza?: string[];
}

export const categories: CategoryMetadata[] = [
  {
    id: 'cat-control-alumbrado',
    slug: 'control-alumbrado',
    title: 'Control de iluminación',
    description:
      'Controla la iluminación de tu hogar con sistemas inteligentes. Dimmers, interruptores y controladores para una gestión eficiente.',
    descriptionHtml:
      '<p>Controla la<strong> iluminación</strong> de tu hogar con sistemas inteligentes.</p><p>Dimmers, interruptores  y controladores para una gestión eficiente.</p>',
    shopifyHandle: 'control-alumbrado',
    seo: {
      title: 'Control de Iluminación Inteligente - Domótica ',
      description:
        'Compra sistemas de control de alumbrado. Automatiza tus luces con interruptores y dimmers inteligentes.',
      keywords: ['control de iluminación', 'dimmer inteligente', 'interruptores', 'automatización','hogar', 'domotica'],
    },    
    order: 2,
  },
  {
    id: 'cat-interruptores-inteligentes',
    slug: 'interruptores-inteligentes',
    title: 'Interruptores inteligentes',
    description:
      'Interruptores de pared y dispositivos para control remoto de luces y electrodomésticos. Compatible con sistemas de domótica.',
    descriptionHtml:
      '<p><strong>Local Interruptores inteligentes</strong> de pared para control remoto de luces y electrodomésticos.</p><p>Compatible con sistemas de domótica y automatización del hogar.</p>',
    shopifyHandle: 'interruptores-inteligentes',
    seo: {
      title: 'LocalInterruptores Inteligentes - Control del Hogar',
      description:
        'Local Interruptores de pared WiFi y Zigbee. Controla luces y dispositivos desde tu móvil.',
      keywords: [
        'Local interruptores inteligentes',
        'interruptores WiFi',
        'control remoto',
        'domótica',
      ],
    },
    order: 3,
  },
  {
    id: 'cat-interruptores-pared',
    slug: 'interruptores-de-pared',
    title: 'Interruptores de Pared',
    description:
      'Interruptores de pared inteligentes para reemplazar tus interruptores tradicionales. Control táctil, WiFi y Zigbee con diseño elegante.',
    descriptionHtml:
      '<p><strong>Interruptores de pared inteligentes</strong> para reemplazar tus interruptores tradicionales.</p><p>Control táctil, WiFi y Zigbee con diseño elegante y moderno.</p>',
    shopifyHandle: 'interruptores-de-pared',
    seo: {
      title: 'Interruptores de Pared Inteligentes - Control Táctil',
      description:
        'Interruptores de pared WiFi y Zigbee con control táctil. Moderniza tu hogar con diseño elegante.',
      keywords: ['interruptores pared', 'interruptores táctiles', 'control pared', 'domótica'],
    },
    order: 4,
  },
  {
    id: 'cat-camaras-seguridad',
    slug: 'camaras-seguridad',
    title: 'Cámaras de Seguridad',
    description:
      'Cámaras de vigilancia inteligentes con grabación en la nube, visión nocturna y detección de movimiento para proteger tu hogar.',
    descriptionHtml:
      '<p><strong>Cámaras de vigilancia inteligentes</strong> con grabación en la nube y detección de movimiento.</p><p>Protege tu hogar con tecnología avanzada de seguridad.</p>',
    shopifyHandle: 'camaras-seguridad',
    seo: {
      title: 'Cámaras de Seguridad Inteligentes - Vigilancia 24/7',
      description:
        'Cámaras WiFi y Zigbee con visión nocturna. Surveillance inteligente para tu hogar o negocio.',
      keywords: ['cámaras seguridad', 'vigilancia inteligente', 'cámara WiFi', 'seguridad hogar'],
    },
    order: 5,
  },
  {
    id: 'cat-enchufes-inteligentes',
    slug: 'enchufes-inteligentes',
    title: 'Enchufes Inteligentes',
    description:
      'Enchufes y regletas inteligentes para controlar consumo de energía. Monitoreo en tiempo real y automatización de electrodomésticos.',
    descriptionHtml:
      '<p><strong>Enchufes inteligentes</strong> para controlar consumo de energía.</p><p>Monitoreo en tiempo real y automatización de electrodomésticos.</p>',
    shopifyHandle: 'enchufes-inteligentes',
    seo: {
      title: 'Enchufes Inteligentes - Control de Consumo',
      description: 'Enchufes WiFi con medidor de consumo. Automatiza y monitorea tu electricidad.',
      keywords: ['enchufes inteligentes', 'enchufe WiFi', 'medidor consumo', 'ahorro energético'],
    },
    order: 6,
  },
  {
    id: 'cat-hub-gateways',
    slug: 'hubs-gateways',
    title: 'Hubs y gateways',
    description:
      'Concentradores y adaptadores para conectar y sincronizar todos tus dispositivos de domótica. Soporte para múltiples protocolos.',
    descriptionHtml:
      '<p><strong>Hubs y adaptadores</strong> para sincronizar todos tus dispositivos inteligentes.</p><p>Soporte para múltiples protocolos y estándares de domótica.</p>',
    shopifyHandle: 'hubs-gateways',
    seo: {
      title: 'Hubs y Adaptadores - Centro de Control',
      description:
        'Compra hubs inteligentes y adaptadores. Centro de control para tu sistema domótico.',
      keywords: ['hub inteligente', 'adaptador domótica', 'centro control', 'Zigbee WiFi'],
    },
    order: 7,
  },
  {
    id: 'cat-sensores-inteligentes',
    slug: 'sensores-inteligentes',
    title: 'Sensores Inteligentes',
    description:
      'Sensores de movimiento, puertas y ventanas para automatización y seguridad del hogar. Notificaciones en tiempo real.',
    descriptionHtml:
      '<p><strong>Sensores inteligentes</strong> de movimiento, puertas y ventanas para tu hogar.</p><p>Automatización y seguridad con notificaciones en tiempo real.</p>',
    shopifyHandle: 'sensores-inteligentes',
    seo: {
      title: 'Sensores Inteligentes - Seguridad y Automatización',
      description:
        'Sensores de movimiento y contacto. Protege y automatiza tu hogar con tecnología avanzada.',
      keywords: ['sensores inteligentes', 'sensor movimiento', 'sensor puertas', 'domótica'],
    },
    order: 1,
  },
  {
    id: 'cat-actuadores',
    slug: 'actuadores',
    title: 'Actuadores',
    description:
      'Actuadores para sistemas de domótica. Controla persianas, cortinas y otros dispositivos motorizados en tu hogar inteligente.',
    descriptionHtml:
      '<p><strong>Actuadores</strong> para sistemas de domótica.</p><p>Controla persianas, cortinas y otros dispositivos motorizados en tu hogar inteligente.</p>',
    shopifyHandle: 'actuadores',
    seo: {
      title: 'Actuadores Domótica - Control de Dispositivos Motorizados',
      description:
        'Actuadores para persianas y cortinas. Automatiza el control de tus dispositivos motorizados.',
      keywords: [
        'actuadores domótica',
        'control persianas',
        'dispositivos motorizados',
        'automatización',
      ],
    },
    order: 9,
  },
  {
    id: 'cat-detectores',
    slug: 'detectores',
    title: 'Detectores',
    description:
      'Detectores de humo, gas y monóxido de carbono para la seguridad del hogar. Alertas inmediatas y monitoreo remoto.',
    descriptionHtml:
      '<p><strong>Detectores</strong> de humo, gas y monóxido de carbono para proteger tu hogar.</p><p>Alertas inmediatas y monitoreo remoto desde cualquier lugar.</p>',
    shopifyHandle: 'detectores',
    seo: {
      title: 'Detectores de Seguridad - Humo, Gas y CO',
      description:
        'Detectores inteligentes para la seguridad del hogar. Protege a tu familia con alertas en tiempo real.',
      keywords: ['detectores seguridad', 'detector humo', 'detector gas', 'monóxido carbono'],
    },
    order: 10,
  },
  {
    id: 'cat-accesorios',
    slug: 'accesorios',
    title: 'Accesorios',
    description:
      'Accesorios y complementos para sistemas de domótica. Cables, fuentes de poder y componentes adicionales.',
    descriptionHtml:
      '<p><strong>Accesorios y complementos</strong> para sistemas de domótica.</p><p>Cables, fuentes de poder y componentes adicionales para tu instalación.</p>',
    shopifyHandle: 'accesorios',
    seo: {
      title: 'Accesorios Domótica - Componentes y Repuestos',
      description:
        'Accesorios domótica: cables, fuentes, conectores. Todo lo necesario para tu instalación inteligente.',
      keywords: ['accesorios domótica', 'cables inteligentes', 'fuentes poder', 'componentes'],
    },
    order: 8,
  },
];

/**
 * Obtener categoría por slug
 */
export function getCategoryBySlug(slug: string): CategoryMetadata | undefined {
  return categories.find((cat) => cat.slug === slug);
}

/**
 * Obtener categoría por handle de Shopify
 */
export function getCategoryByShopifyHandle(handle: string): CategoryMetadata | undefined {
  return categories.find((cat) => cat.shopifyHandle === handle);
}

/**
 * Obtener todas las categorías ordenadas
 */
export function getAllCategories(): CategoryMetadata[] {
  return [...categories].sort((a, b) => (a.order || 999) - (b.order || 999));
}

/**
 * Obtener slugs de todas las categorías (para pre-renderización)
 */
export function getAllCategorySlugs(): string[] {
  return categories.map((cat) => cat.slug);
}
