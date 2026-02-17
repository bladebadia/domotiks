export interface ListaGeneralItem {
  nombreId: string;
  titulo?: string;
  descripcion?: string;
  url?: string;
  equipos?: string;
  puntoAplicacion?: string;
}

export const listaGeneral: ListaGeneralItem[] = [
  {
    nombreId: 'Host HA',
    titulo: 'Home assistant sobre iHost',
    descripcion:
      'Una función que le permite instalar y ejecutar Home Assistant en su dispositivo iHost usando una tarjeta SD dedicada, sin desmontaje ni soldadura.',
    equipos: 'iHost',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Hub de control local',
    titulo: 'Control local',
    descripcion:
      'El iHost Smart Home Hub actúa como su centro de control local y ofrece una experiencia de automatización del hogar más rápida, segura y altamente confiable, sin necesidad de depender de la nube.',
    equipos: 'iHost',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Automatizacion local',
    titulo: 'Automatizacion local',
    descripcion: 'Admite la configuración de modos de seguridad locales y escenas inteligentes.',
    equipos: 'iHost',
    puntoAplicacion: 'funciones',
  },
  {
    nombreId: 'Almacenamiento local',
    titulo: 'Almacenamiento y gestion local',
    descripcion:
      'Disfrute de un sistema de hogar inteligente privado y cuidadoso con todos los datos de automatización almacenados y administrados localmente, lo que garantiza una mayor seguridad y privacidad.',
    equipos: 'iHost',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Amplia compatibilidad',
    titulo: 'Amplia compatibilidad e integracion',
    descripcion:
      'Totalmente compatible con dispositivos  Zigbee y  LAN Wi-Fi. Admite hasta 128 subdispositivos Zigbee, cobertura mediante routers Zigbee. Integra dispositivos Wi-Fi compatibles con SONOFF LAN a través del complemento eWeLink Smart Home.',
    equipos: 'iHost',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Hub local',
    titulo: 'Central domotica local',
    descripcion:
      'Gestiona hasta 128 dispositivos Zigbee y Wi-Fi con baja latencia y mayor privacidad.',
    equipos: 'iHost',
    puntoAplicacion: 'aplicaciones',
  },
  {
    nombreId: 'Servidor de automatizaciones',
    titulo: 'Servidor de automatizaciones',
    descripcion: 'Ejecute lógica localmente, escenas y asistentes de voz  sin conexión a Internet.',
    equipos: 'iHost',
    puntoAplicacion: 'aplicaciones',
  },
  {
    nombreId: 'Coordinador zigbee',
    titulo: 'Coordinador zigbee',
    descripcion:
      'Actúa como coordinador y enrutador para ampliar la cobertura de la malla en toda tu casa.',
    equipos: 'iHost',
    puntoAplicacion: 'aplicaciones',
  },
  {
    nombreId: 'Tamaño mini',
    titulo: 'Tamaño reducido',
    descripcion:
      'Este producto es compacto y perfectamente compatible con varias cajas de conexiones empotradas de pequeño tamaño, incluida la caja de conexiones estándar europea 80.',
    equipos: 'mini-rbs',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Compatibilidad matter',
    titulo: 'Compatibilidad matter',
    descripcion:
      'este dispositivo de actualización de cortinas garantiza la compatibilidad con múltiples plataformas y sus dispositivos, rompiendo las barreras ecológicas con plataformas de terceros.',
    equipos: 'mini-rbs',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Visualizacion camaras',
    titulo: 'Visualizacion camaras ONVIF Y RTSP',
    descripcion: 'Visualizacion en tiempo real de camaras de vigilancia y control',
    equipos: 'iHost',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Concentrador matter',
    titulo: 'Concentrador matter',
    descripcion:
      'iHost puede servir como un concentrador Matter para agregar y gestionar dispositivos de otras marcas que soportan Matter,\npermitiendo el control dentro de la plataforma iHost.',
    equipos: 'iHost',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Calibracion',
    titulo: 'Calibracion precisa del equipo',
    descripcion:
      'controle la posición de su persiana según sus necesidades, mejorando la comodidad, la eficiencia energética y adaptándose de manera flexible a diferentes escenarios.',
  },
  {
    nombreId: 'Programacion',
    titulo: 'Funcionamiento programado',
    descripcion:
      'establezca horarios específicos para la activacion y desactivacion según sus rutinas, mejorando la comodidad en la vida diaria',
  },
  {
    nombreId: 'Modo seguridad',
    titulo: 'Modo de seguridad',
    descripcion:
      'Mientras no está, revise y controle remotamente el estado de las persianas, simulando la presencia de alguien en casa. También se integra con sensores de movimiento para cerrar las persianas automáticamente al detectar movimiento, lo que aumenta la seguridad.',
  },
  {
    nombreId: 'Modo confort',
    titulo: 'Modo confort',
    descripcion:
      'Se integra con sensores de luz Matter compatibles para cerrar automáticamente las persianas al detectar luz solar intensa, lo que ayuda a refrescar la habitación en verano. Además, funciona con sensores de temperatura y humedad, y al detectar una bajada de temperatura, las persianas se abren completamente para calentar la habitación de forma natural aprovechando la luz solar.',
  },
  {
    nombreId: 'Tamaño optimizado',
    titulo: 'Tamaño optimizado',
    descripcion: 'reducido en un 40% en comparación con ZBMINI.',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Zigbee mejorado',
    titulo: 'Zigbee mejorado',
    descripcion:
      'cuenta con el chip EFR32MG21, que mejora significativamente las capacidades de comunicación.',
    puntoAplicacion: 'destacadas',
  },
  {
    nombreId: 'Repetidor Zigbee',
    titulo: 'Repetidor Zigbee',
    descripcion:
      'admite la extensión de hasta 64 dispositivos finales Zigbee, lo que ofrece amplias opciones de expansión.Con funcionalidad de repetidor incorporada, ZBMINIR2 extiende el alcance de la red Zigbee, lo que lo hace ideal para casas grandes o áreas con una señal Zigbee débil.',
  },
  {
    nombreId: 'Control luz inteligente',
    titulo: 'Control luz inteligente',
    descripcion:
      "Equipado con el 'Modo de separación de relé', que permite cerrar el interruptor externo mientras se mantienen las luces inteligentes en línea.",
  },
  {
    nombreId: 'Control iluminacion',
    titulo: 'Control iluminacion inteligente',
    descripcion:
      'Convierte tus interruptores de pared tradicionales para luces o lámparas de techo en interruptores inteligentes con conectividad Zigbee. Controla la iluminación a distancia mediante la app, el asistente de voz o escenas de automatización.',
  },
  {
    nombreId: 'Sin neutro',
    titulo: 'No necesita cable neutro',
    descripcion:
      'El ZBMINIL2 funciona sin cable neutro, lo que lo hace perfecto para casas antiguas. También es compatible con interruptores externos, como los de tipo balancín y pulsador, para una integración sencilla en su instalación actual.',
  },
  {
    nombreId: 'Sin parpadeos',
    titulo: 'Rendimiento sin parpadeos',
    descripcion:
      'Especialmente diseñado para cargas de bajo consumo de tan solo 3 W, sin necesidad de módulo antiparpadeo. Disfrute de un funcionamiento estable y sin parpadeos, incluso con bombillas LED y de bajo consumo modernas: máxima compatibilidad, cero complicaciones.',
  },
  {
    nombreId: 'Escenas inteligentes',
    titulo: 'Funciones avanzadas de escenas inteligentes',
    descripcion:
      'Disfrute de versátiles aplicaciones de escenas inteligentes con ZBMINIL2 . El control bidireccional es ideal para la iluminación de escaleras y otras configuraciones con dos interruptores. Configure fácilmente temporizadores de cuenta regresiva, horarios o bucles para una automatización personalizada. El control por voz es compatible con Amazon Alexa y el Asistente de Google, lo que permite un funcionamiento manos libres. También puede activar otros dispositivos Zigbee según el estado del interruptor, creando una experiencia de hogar inteligente y automatizada.',
  },
  {
    nombreId: 'Modo activacion',
    titulo: 'odo activacion',
    descripcion:
      'Abra automáticamente las persianas al 30% por la mañana, permitiendo que la luz solar natural lo despierte suavemente sin ser demasiado dura para sus ojos.',
  },
  {
    nombreId: 'wi-fi',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_wi-fi.svg?v=1769516719',
    puntoAplicacion: 'protocolo',
  },
  {
    nombreId: 'matter',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_matter.svg?v=1769516719',
    puntoAplicacion: 'protocolo',
  },
  {
    nombreId: 'zigbee',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_zigbee.svg?v=1769516719',
    puntoAplicacion: 'protocolo',
  },
  {
    nombreId: 'lan',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_lan.svg?v=1769516719',
    puntoAplicacion: 'compatibilidad',
  },
  {
    nombreId: 'home_assistant',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo-HA-svg.svg?v=1769516980',
    puntoAplicacion: 'compatibilidad',
  },
  {
    nombreId: 'alexa',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo-alexa-262.png?v=1769516980',
    puntoAplicacion: 'compatibilidad',
  },
  {
    nombreId: 'home_kit',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo-home-kit-262.png?v=1769516719',
    puntoAplicacion: 'compatibilidad',
  },
  {
    nombreId: 'google_home',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo-google-home.png?v=1769516719',
    puntoAplicacion: 'compatibilidad',
  },
  {
    nombreId: 'SmartThings',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_smartThings.svg?v=1769516719',
    puntoAplicacion: 'compatibilidad',
  },
  {
    nombreId: 'envio',
    titulo: 'Envio gratis',
    descripcion: 'Envio gratis a partir de 80€',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_devolucion.svg?v=1769595792',
    puntoAplicacion: 'sellos_confianza',
  },
  {
    nombreId: 'atencion',
    titulo: 'Atencion al cliente',
    descripcion: 'Atencion al cliente 24/7',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_asistencia.svg?v=1769595792',
    puntoAplicacion: 'sellos_confianza',
  },
  {
    nombreId: 'devolucion',
    titulo: 'Garantia de devolucion',
    descripcion: 'Devuelvelo hasta 30 dias despues',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_devolucion.svg?v=1769595792',
    puntoAplicacion: 'sellos_confianza',
  },
  {
    nombreId: 'garantia',
    titulo: 'Garantia de 2 años',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_garantia.svg?v=1769595792',
    puntoAplicacion: 'sellos_confianza',
  },
  {
    nombreId: 'autenticidad',
    titulo: 'Garantia de autenticidad',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_autenticidad.svg?v=1769595791',
    puntoAplicacion: 'sellos_confianza',
  },
  {
    nombreId: 'calidad',
    titulo: 'Garantia de calidad',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_calidad.svg?v=1769595792',
    puntoAplicacion: 'sellos_confianza',
  },
  {
    nombreId: 'seguridad',
    titulo: 'Garantia de seguridad',
    descripcion: 'Cumple normas CE',
    url: 'https://cdn.shopify.com/s/files/1/0968/0574/9111/files/logo_seguridad.svg?v=1769595791',
    puntoAplicacion: 'sellos_confianza',
  },
];
