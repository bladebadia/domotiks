export interface TarjetaProducto {
  imagen: string;
  titulo: string;
  texto: string;
}

export interface DocumentoProducto {
  tipo: string;
  tituloarchivo?: string;
  urlarchivo?: string;
}

export interface SeoProducto {
  titulo: string;
  descripcion: string;
  keywords: string;
}

export interface MontajeProducto {
  titulo?: string;
  descripcion?: string;
  url?: string;
}

export interface Producto {
  slug: string;
  modelos: string;
  title: string;
  description: string;
  shopifyHandle: string;
  image: string[];
  collections: string[];
  aplicaciones: string[];
  caracteristicas_destacadas: string[];
  compatibilidad: string[];
  protocolos: string[];
  descripcion_larga: string;
  tarjeta: TarjetaProducto;
  especificaciones: Record<string, string>;
  montaje: MontajeProducto | null;
  documentos_producto: DocumentoProducto;
  sellos_confianza: string[];
  seo: SeoProducto;
  vendedor: string;
  funciones?: string[];
  associated?: string[] | null;
  related?: string[] | null;
  faqs?: Array<{
    pregunta: string;
    respuesta: string;
  }>;
  opiniones?: Array<{
    usuario: string;
    puntuacion: number;
    comentario: string;
    fecha?: string;
  }>;
}

export const products: Producto[] = [
  {
    slug: 'MINI-ZBRBS',
    modelos: 'MINI-ZBRBS',
    title: 'Interruptor inteligente para persianas enrollables SONOFF MINI-ZBRBS',
    description:
      'Interruptor inteligente para persianas enrollables de tamaño reducido, compatible con la versión europea de la caja empotrada, y admite un motor con una corriente máxima de 1 A como carga. Es compatible con el protocolo zigbee 3.0, y se integra a la perfección con diversos sistemas domóticos .',
    shopifyHandle: 'mini-zbrbs',
    image: [
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/MINI-ZBRBS_interruptor-inteligente-persianas-zigbee.webp?v=1769716676',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/MINI-ZBRBS_interruptor-inteligente-persianas-zigbee-1.webp?v=1769716675',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/MINI-ZBRBS_interruptor-inteligente-persianas-zigbee-2.webp?v=1769716676',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/MINI-ZBRBS_interruptor-inteligente-persianas-zigbee-4.webp?v=1769716676',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/MINI-ZBRBS_interruptor-inteligente-persianas-zigbee-3.webp?v=1769716676',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/MINI-ZBRBS_interruptor-inteligente-persianas-zigbee-5.webp?v=1769716676',
    ],
    collections: ['Interruptores-inteligentes'],
    aplicaciones: ['Modo seguridad', 'Modo confort', 'Modo activacion'],
    caracteristicas_destacadas: ['Tamaño mini', 'Coordinador zigbee', 'Calibracion'],
    compatibilidad: ['google_home', 'alexa', 'home_kit', 'SmartThings'],
    protocolos: ['zigbee'],
    descripcion_larga:
      'MINI-ZBRBS es un módulo compacto de interruptor inteligente Zigbee para cortinas, diseñado para adaptarse a cajas de pared estándar, lo que le permite actualizar fácilmente una persiana enrollable motorizada tradicional a un sistema de cortinas inteligente. Soporta motores con una carga de hasta 1A y funciona con un hub Zigbee para habilitar el control remoto mediante aplicación, operación programada y automatización de escenas inteligentes. Además, funciona como repetidor de señal Zigbee, ayudando a fortalecer y estabilizar la cobertura de su red Zigbee. MINI-ZBRBS combina un diseño compacto con funciones versátiles, siendo una opción ideal para el control inteligente de cortinas Zigbee.',
    tarjeta: {
      imagen:
        'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/MINI-ZBRBS_interruptor-inteligente-persianas-zigbee.webp?v=1769716676',
      titulo: 'Interruptor inteligente para persianas enrollables SONOFF MINI-ZBRBS',
      texto:
        'Interruptor inteligente para persianas enrollables de tamaño reducido, compatible con la versión europea de la caja empotrada, y admite un motor con una corriente máxima de 1 A como carga. Es compatible con el protocolo zigbee 3.0, y se integra a la perfección con diversos sistemas domóticos .',
    },
    especificaciones: {
      modelo: 'MINI-RBS',
      Clasificacion: '00-240 V~ 50/60 Hz 1 A máx.',
      MCU: 'EFR32MG21',
      Ciclos: '10000',
      Color: 'Blanco + morado',
      Dimensiones: '39,5 x 33 x 16,8 mm',
      'Peso neto': '25,1 g',
      Conectividad: 'Zigbee 3.0',
      'Lugar aplicacion': 'Interior',
      'Temperatura trabajo': '(-10℃~40℃)',
      'Humedad maxima': '5%-95%RH, non-condensing',
      'Altura trabajo': '<200mts',
      Certificaciones: 'CE/FCC/RoHS',
      Material: 'PC',
    },
    montaje: {},
    documentos_producto: {
      tipo: 'manual',
      tituloarchivo: 'User_Manual_MINI-ZBRBS_EN_V1.0',
      urlarchivo:
        'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/User_Manual_MINI-ZBRBS_EN_V1.0.pdf?v=1769716916',
    },
    sellos_confianza: ['envio', 'atencion', 'devolucion', 'garantia'],
    seo: {
      titulo:
        'MINI-ZBRBS – Interruptor Inteligente Zigbee para Persianas Enrollables – Compatible con eWeLink',
      descripcion:
        'El MINI-ZBRBS de Sonoff es un módulo interruptor inteligente Zigbee 3.0, diseñado para motorizar persianas eléctricas existentes y convertirlas en un sistema de cortina inteligente. Se instala discretamente en cajas de empotrar estándar, soporta motores de hasta 1A y permite control remoto por app, programación horaria y calibración de recorrido. Funciona también como repetidor Zigbee para mejorar la cobertura de la red domótica. Es compatible con gateways SONOFF y ecosistemas como eWeLink, ideal para automatizar persianas en viviendas y oficinas. Certificaciones: CE, FCC, RoHS.',
      keywords:
        'interruptor inteligente para persianas Zigbee\n\n    MINI-ZBRBS Sonoff\n\n    motorización persianas inteligentes\n\n    compatible con eWeLink\n\n    calibración automática de persianas\n\n    interruptor de cortina enrollable\n\n    Zigbee 3.0 repetidor\n\n    control por porcentaje de persianas\n\n    instalación en caja de empotrar\n\n    smart home España\n\n    automatización de cortinas eléctricas\n\n    SONOFF MINI-ZBRBS manual\n\n    interruptor 3 posiciones para persianas\n\n    certificación CE persianas inteligentes\n\n    domótica Zigbee para persianas',
    },
    associated: ['MINI-RBS'],
    funciones: ['seguridad'],
    related: ['MINI-RBS'],
    faqs: [
      {
        pregunta: '¿Con qué hubs Zigbee es compatible el MINI-ZBRBS?',
        respuesta:
          'El MINI-ZBRBS es compatible con la mayoría de los hubs Zigbee 3.0 populares, incluyendo SONOFF Zigbee Bridge, SmartThings, Amazon Echo Plus, y otros hubs compatibles con el estándar Zigbee 3.0.',
      },
      {
        pregunta: '¿Cómo se calibra el recorrido de la persiana con el MINI-ZBRBS?',
        respuesta:
          'La calibración del recorrido se realiza a través de la aplicación eWeLink. Simplemente siga las instrucciones en la app para establecer los límites superior e inferior de la persiana después de la instalación.',
      },
    ],
    opiniones: [
      {
        usuario: 'Ana G.',
        puntuacion: 5,
        comentario:
          'El MINI-ZBRBS ha transformado mis persianas en inteligentes. La instalación fue sencilla y la integración con mi sistema Zigbee fue perfecta. ¡Muy recomendable!',
        fecha: '2024-05-10',
      },
      {
        usuario: 'Carlos M.',
        puntuacion: 4,
        comentario:
          'Funciona muy bien y la calidad es excelente. Me hubiera gustado que incluyera más opciones de personalización en la app, pero en general estoy satisfecho con la compra.',
        fecha: '2024-05-15',
      },
    ],
    vendedor: 'SONOFF',
  },
  {
    slug: 'MINI-RBS',
    modelos: 'MINI-RBS',
    title: 'Interruptor inteligente para persianas enrollables SONOFF MINI-RBS',
    description:
      'Interruptor inteligente para persianas enrollables de tamaño reducido, compatible con la versión europea de la caja empotrada, y admite un motor con una corriente máxima de 1 A como carga. Es compatible con el control remoto por WiFi y la plataforma Matter, y se integra a la perfección con diversos sistemas domóticos .',
    shopifyHandle: 'mini-rbs',
    image: [
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/mini-rbs-interruptor-persianas-inteligente-package-sel.webp?v=1769633176',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/mini-rbs-interruptor-inteligente-persianas-sel.webp?v=1769633176',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/mini-rbs-interruptor-persianas-inteligente1-sel.webp?v=1769633176',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/mini-rbs-interruptor-persianas-inteligente-3-sel.webp?v=1769633176',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/mini-rbs-instalacion-interruptor-persianas-inteligente-sel.webp?v=1769633177',
      'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/mini-rbs-interruptor-inteligente-aplicacion-sel.webp?v=1769633176',
    ],
    collections: ['Interruptores inteligentes'],
    aplicaciones: ['Modo seguridad', 'Modo confort', 'Modo activacion'],
    caracteristicas_destacadas: ['Tamaño mini', 'Compatibilidad matter', 'Calibracion'],
    compatibilidad: ['google_home', 'alexa', 'apple_home', 'SmartThings'],
    protocolos: ['wi-fi', 'matter'],
    descripcion_larga:
      'SONOFF MINI-RBS es un interruptor inteligente para persianas enrollables, que cuenta con control de porcentaje, operación programada de cortinas, calibración de desviación e integración perfecta con su sistema de hogar inteligente existente. Su tamaño compacto es perfectamente compatible con la versión europea de la caja empotrada y soporta un motor con una corriente máxima de 1A como carga. MINI-RBS es compatible con el ecosistema Matter, y puede integrarlo en plataformas habilitadas para Matter, como Alexa, Apple Home, Google Home, etc. Esto permite una interoperabilidad fluida con otros dispositivos habilitados para Matter, ayudándole a construir un hogar inteligente unificado.',
    tarjeta: {
      imagen:
        'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/mini-rbs-interruptor-inteligente-persianas-sel.webp?v=1769633176',
      titulo: 'Interruptor inteligente para persianas enrollables SONOFF MINI-RBS',
      texto:
        'Interruptor inteligente para persianas enrollables de tamaño reducido, compatible con la versión europea de la caja empotrada, y admite un motor con una corriente máxima de 1 A como carga. Es compatible con el control remoto por WiFi y la plataforma Matter, y se integra a la perfección con diversos sistemas domóticos .',
    },
    especificaciones: {
      modelo: 'MINI-RBS',
      Clasificacion: '00-240 V~ 50/60 Hz 1 A máx.',
      MCU: 'esp32',
      Ciclos: '10000',
      Color: 'Blanco + morado',
      Dimensiones: '39,5 x 33 x 16,8 mm',
      'Peso neto': '25,1 g',
      'wi-fi': 'IEEE 802.11 b/g/n 2.4GHz',
      'Lugar aplicacion': 'Interior',
      'Temperatura trabajo': '(-10℃~40℃)',
      'Humedad maxima': '5%-95%RH, non-condensing',
      'Altura trabajo': '<200mts',
      Certificaciones: 'CE/FCC/RoHS',
      Material: 'PC',
    },
    montaje: {},
    documentos_producto: {
      tipo: 'manual',
      urlarchivo:
        'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/User_Manual_MINI-RBS_EN_V1.1.pdf?v=1769681959',
      tituloarchivo: 'User_Manual_MINI-RBS_EN_V1.1',
    },
    sellos_confianza: ['envio', 'atencion', 'devolucion', 'garantia', 'autenticidad'],
    seo: {
      titulo: 'MINI-RBS – Motorización Inteligente para Persianas – Compatible con Matter y WiFi',
      descripcion:
        'El MINI-RBS de Sonoff es un sistema de motorización inteligente para persianas enrollables, diseñado para instalarse fácilmente en cajas de empotrar estándar europeas. Compatible con la plataforma Matter, permite controlar las persianas desde el móvil vía WiFi y es compatible con eWeLink. Ideal para convertir persianas eléctricas convencionales en inteligentes, incluye calibración de recorrido automática o manual, indicador LED y soporte para interruptores de 3 posiciones y pulsadores. Cumple con normativas CE, FCC y RoHS.',
      keywords:
        'motorización persianas inteligentes-MINI-RBS Sonoff\n\n    cortinas inteligentes con Matter\n\n    control persianas por WiFi\n\n    automatización del hogar en España\n\n    motor para persianas enrollables\n\n    compatibilidad con eWeLink\n\n    instalación persianas inteligentes\n\n    interruptor 3 posiciones persiana\n\n    calibración automática de persianas\n\n    smart home España\n\n    retrofitting persianas eléctricas\n\n    Sonoff MINI-RBS manual\n\n    certificación CE persianas inteligentes',
    },
    vendedor: 'SONOFF',
  },
];

// Helper functions (manteniendo las existentes por compatibilidad si es necesario, o adaptandolas)
export function getProductBySlug(slug: string): Producto | undefined {
  return products.find((prod) => prod.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return products.map((prod) => prod.slug);
}

export function getProductByShopifyHandle(handle: string): Producto | undefined {
  return products.find((prod) => prod.shopifyHandle === handle);
}
