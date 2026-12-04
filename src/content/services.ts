import type { ServiceContent } from './types';

export const services: ServiceContent[] = [
  {
    slug: 'sistemas-de-gestion',
    icon: 'fa-desktop',
    title: 'Sistemas de gestión a medida',
    short: 'ERP, ventas, inventario, compras y reportes para ordenar tu operación.',
    intro:
      'Un sistema de gestión a medida reemplaza planillas sueltas y procesos manuales por una sola herramienta: ventas, stock, compras, caja, clientes y reportes en tiempo real. En BIO desarrollamos sistemas para empresas paraguayas que necesitan controlar su operación sin depender de un software genérico que no se adapta a su forma de trabajar.',
    sections: [
      {
        heading: 'Cuándo conviene un sistema a medida',
        paragraphs: [
          'No todas las empresas necesitan lo mismo. Un sistema a medida tiene sentido cuando la operación ya no entra en una planilla o cuando el software del mercado obliga a cambiar procesos que funcionan bien.',
        ],
        bullets: [
          'Varias personas cargan datos en planillas distintas y los números no coinciden.',
          'El stock se controla a mano y aparecen faltantes o diferencias de inventario.',
          'Hay varias sucursales o cajas y no se consolidan en un solo reporte.',
          'Se pierden ventas porque el proceso de presupuesto, pedido y entrega es lento.',
          'La información para tomar decisiones llega tarde o hay que armarla manualmente.',
        ],
      },
      {
        heading: 'Qué incluye un sistema BIO',
        paragraphs: [
          'Partimos del proceso real de tu empresa y construimos los módulos que necesitás, sin obligarte a pagar por funciones que no vas a usar. El alcance se define en un documento antes de empezar.',
        ],
        bullets: [
          'Ventas, presupuestos, pedidos, facturación y cobranzas.',
          'Inventario, depósitos, transferencias y control de stock mínimo.',
          'Compras, proveedores, recepción de mercadería y cuentas por pagar.',
          'Caja, arqueos, medios de pago y conciliación.',
          'Clientes, historial comercial y segmentación.',
          'Reportes operativos y tableros para gerencia.',
          'Usuarios, roles y permisos por sucursal.',
          'Integración con facturación electrónica SIFEN y tienda online.',
        ],
      },
      {
        heading: 'Integración con facturación electrónica',
        paragraphs: [
          'Si tu empresa emite documentos electrónicos, el sistema puede integrarse con SIFEN para generar la factura, la nota de crédito o la nota de débito desde la misma operación de venta. También podemos conectar el sistema con una tienda online para que el stock y los precios se mantengan sincronizados.',
        ],
      },
      {
        heading: 'Cómo trabajamos',
        paragraphs: [
          'Usamos un proceso iterativo: primero entendemos el negocio, después construimos una versión usable y la ajustamos con feedback real. Así se reducen los riesgos de desarrollar durante meses algo que no era lo que la empresa necesitaba.',
        ],
        bullets: [
          'Relevamiento: entrevistas, recorrido de procesos y definición de alcance.',
          'Prototipo: pantallas clave y flujo de trabajo para validar antes de programar.',
          'Desarrollo por etapas: entregas parciales y pruebas con usuarios.',
          'Puesta en marcha: migración de datos, capacitación y acompañamiento.',
          'Soporte: mantenimiento, mejoras y monitoreo después del lanzamiento.',
        ],
      },
      {
        heading: 'Tecnología y seguridad',
        paragraphs: [
          'Trabajamos con tecnologías modernas y probadas: React en la interfaz, Node.js en el backend y PostgreSQL como base de datos. Los sistemas se despliegan en servidores con HTTPS, backups automáticos, control de accesos y registros de auditoría. La arquitectura se elige según el volumen de la operación, no por moda.',
        ],
      },
    ],
    benefits: [
      'Una sola fuente de verdad para ventas, stock y caja.',
      'Menos errores manuales y menos tiempo armando reportes.',
      'Trazabilidad de quién hizo cada operación y cuándo.',
      'Un sistema que crece con la empresa, sin empezar de cero.',
      'Integración con SIFEN, e-commerce y otras herramientas.',
    ],
    faq: [
      {
        question: '¿Cuánto tarda desarrollar un sistema a medida?',
        answer:
          'Depende del alcance. Un módulo acotado puede estar en 4 a 8 semanas; un ERP con varias sucursales, facturación e inventario suele llevar de 3 a 6 meses. Antes de empezar entregamos un plan por etapas con fechas estimadas.',
      },
      {
        question: '¿Puedo migrar los datos que ya tengo en planillas o en otro sistema?',
        answer:
          'Sí. Revisamos el formato de origen, limpiamos los datos y hacemos la carga con validaciones. En muchos casos conviene migrar por etapas para no frenar la operación.',
      },
      {
        question: '¿El sistema funciona en la nube?',
        answer:
          'Sí. La mayoría de nuestros sistemas se despliegan en la nube y se acceden desde el navegador, sin instalar nada. También podemos evaluar una instalación en servidor propio si tu empresa lo requiere.',
      },
      {
        question: '¿Qué pasa si necesito una función nueva después del lanzamiento?',
        answer:
          'Los sistemas se construyen para evolucionar. Podés solicitar mejoras por bolsa de horas o contratar un plan de mantenimiento mensual con prioridades y tiempos de respuesta definidos.',
      },
    ],
  },
  {
    slug: 'facturacion-electronica-sifen',
    icon: 'fa-file-invoice-dollar',
    title: 'Facturación electrónica SIFEN',
    short: 'Emisión de documentos electrónicos integrada a tu sistema o comercio.',
    intro:
      'La facturación electrónica en Paraguay dejó de ser una opción para convertirse en la forma estándar de documentar operaciones. Implementamos la integración con SIFEN dentro de tu sistema, tu punto de venta o tu tienda online, y acompañamos la puesta en marcha para que el equipo pueda emitir desde el primer día.',
    sections: [
      {
        heading: 'Qué es SIFEN',
        paragraphs: [
          'SIFEN es el Sistema Integrado de Facturación Electrónica Nacional. A través de este sistema, los contribuyentes emiten documentos electrónicos (facturas, notas de crédito y notas de débito) en formato XML, firmados digitalmente y enviados a la DNIT para su validación.',
          'Cada documento recibe un Código de Control (CDC) y una respuesta del fisco. El comprobante impreso o enviado por correo incluye un código QR que permite verificarlo. La operación debe quedar registrada y disponible para consultas y controles.',
        ],
      },
      {
        heading: 'Qué documentos se pueden emitir',
        paragraphs: [
          'La implementación se adapta a los documentos que tu empresa utiliza. Los más comunes son:',
        ],
        bullets: [
          'Factura electrónica (FE) para ventas y prestación de servicios.',
          'Nota de crédito electrónica para devoluciones, descuentos o correcciones.',
          'Nota de débito electrónica para ajustes que aumentan el importe.',
          'Documentos de contingencia cuando el servicio no está disponible.',
          'Reportes de ventas, libros y exportaciones para contabilidad.',
        ],
      },
      {
        heading: 'Cómo se integra con tu operación',
        paragraphs: [
          'No hace falta cambiar toda la empresa para facturar electrónicamente. Podemos integrar SIFEN con el sistema que ya usás mediante una API, con un punto de venta propio o con una tienda online. La idea es que la emisión sea parte del flujo natural de venta y no un paso separado que alguien tenga que recordar.',
        ],
        bullets: [
          'API para que tu sistema genere y consulte documentos.',
          'Punto de venta con impresión de ticket y envío por email.',
          'Integración con e-commerce y pasarelas de pago.',
          'Panel de consulta de documentos, estados y errores.',
          'Exportación de datos para el contador.',
        ],
      },
      {
        heading: 'Contingencia y continuidad',
        paragraphs: [
          'La conexión a internet puede fallar. Un buen esquema de facturación electrónica contempla qué hacer en ese caso: guardar la operación, emitir el documento de contingencia cuando corresponda y regularizar el envío cuando el servicio vuelva. Definimos ese flujo con tu equipo y lo probamos antes de salir a producción.',
        ],
      },
      {
        heading: 'Puesta en marcha y acompañamiento',
        paragraphs: [
          'La habilitación ante la DNIT corresponde al contribuyente. Nosotros implementamos la integración técnica, configuramos el entorno de pruebas, validamos los documentos y capacitamos al equipo. También podemos acompañar la migración desde otro sistema y revisar los errores más frecuentes antes del lanzamiento.',
        ],
      },
    ],
    benefits: [
      'Emisión de facturas y notas desde el mismo sistema de ventas.',
      'Menos tareas manuales y menos errores de carga.',
      'Documentos disponibles para consulta y respaldo.',
      'Flujo de contingencia definido y probado.',
      'Capacitación al equipo y soporte después del lanzamiento.',
    ],
    faq: [
      {
        question: '¿SIFEN es obligatorio para todas las empresas?',
        answer:
          'La obligatoriedad depende del régimen y de las disposiciones de la DNIT. Si tu empresa ya debe emitir documentos electrónicos, la integración es necesaria para operar en regla. Te orientamos sobre el alcance técnico, no sobre tu situación impositiva particular.',
      },
      {
        question: '¿Qué pasa si se corta internet en el momento de facturar?',
        answer:
          'Se activa el flujo de contingencia: la venta se registra localmente y el documento se regulariza cuando vuelve la conexión. El procedimiento exacto depende del tipo de documento y de la normativa vigente; lo definimos y probamos antes de la puesta en marcha.',
      },
      {
        question: '¿Puedo seguir usando mi sistema actual?',
        answer:
          'En muchos casos sí. Integramos SIFEN con el sistema existente mediante una API o un módulo de facturación. Si el sistema es muy antiguo o no permite integración, evaluamos alternativas antes de proponer un reemplazo.',
      },
      {
        question: '¿BIOSHOP ya incluye facturación electrónica?',
        answer:
          'Sí. BIOSHOP es nuestro ERP SaaS e incluye facturación electrónica integrada con SIFEN, además de inventario, ventas y tienda online. Se puede contratar como plataforma completa o implementar una solución a medida.',
      },
    ],
  },
  {
    slug: 'paginas-web',
    icon: 'fa-globe',
    title: 'Páginas web y tiendas online',
    short: 'Sitios rápidos, responsive y preparados para generar consultas y ventas.',
    intro:
      'Una página web no es solo una tarjeta de presentación. Es el lugar donde un cliente potencial decide si te contacta, compara tu servicio o compra. Diseñamos y desarrollamos sitios institucionales, landing pages, catálogos y tiendas online con foco en velocidad, claridad y conversión.',
    sections: [
      {
        heading: 'Qué tipo de sitio necesitás',
        paragraphs: [
          'Antes de elegir una tecnología, definimos el objetivo del sitio. No es lo mismo una web institucional para generar confianza que una tienda online que necesita cobrar y gestionar stock.',
        ],
        bullets: [
          'Sitio institucional: presenta la empresa, los servicios y los canales de contacto.',
          'Landing page: una página enfocada en una campaña o en un servicio específico.',
          'Catálogo online: muestra productos y deriva la consulta a WhatsApp o al formulario.',
          'Tienda online: carrito, pagos, envíos y sincronización con el ERP.',
          'Portal de clientes: acceso a documentos, pedidos o información privada.',
        ],
      },
      {
        heading: 'Diseño, contenido y conversión',
        paragraphs: [
          'Trabajamos el diseño junto con el contenido. Una web linda que no explica qué hacés ni cómo contactarte no sirve. Definimos la estructura, los mensajes principales y los llamados a la acción antes de programar.',
        ],
        bullets: [
          'Jerarquía clara: qué ofrecés, para quién y por qué elegirte.',
          'Textos concretos, sin frases genéricas.',
          'Formularios simples y botones de WhatsApp visibles.',
          'Diseño responsive para celular, tablet y escritorio.',
          'Accesibilidad básica: contraste, tamaños y navegación con teclado.',
        ],
      },
      {
        heading: 'Rendimiento y SEO técnico',
        paragraphs: [
          'Un sitio lento pierde visitas antes de que el usuario vea el contenido. Trabajamos con imágenes optimizadas, carga diferida, HTML renderizado en el servidor y buenas prácticas de Core Web Vitals. Además cuidamos los aspectos técnicos que ayudan a Google a entender el sitio: títulos, descripciones, canonical, sitemap, datos estructurados y enlaces internos.',
          'No prometemos primeros puestos en Google. El SEO es un trabajo sostenido de contenido, técnica y autoridad; nosotros dejamos la base técnica bien hecha y te acompañamos en las mejoras.',
        ],
      },
      {
        heading: 'Tienda online integrada',
        paragraphs: [
          'Si vendés productos, la tienda puede conectarse con tu ERP para mantener stock y precios actualizados. También podemos integrar medios de pago, costos de envío, retiro en local y notificaciones por email o WhatsApp.',
        ],
      },
      {
        heading: 'Lanzamiento y medición',
        paragraphs: [
          'Antes de publicar revisamos velocidad, formularios, enlaces, metadatos y analítica. Después del lanzamiento medimos qué páginas reciben visitas, dónde abandonan los usuarios y qué consultas llegan. Con esos datos priorizamos las mejoras.',
        ],
      },
    ],
    benefits: [
      'Un sitio que carga rápido y se ve bien en cualquier dispositivo.',
      'Contenido claro para explicar tus servicios y generar confianza.',
      'Base técnica de SEO lista para crecer.',
      'Formularios y canales de contacto que funcionan.',
      'Posibilidad de integrar tienda, ERP y facturación.',
    ],
    faq: [
      {
        question: '¿Cuánto tarda una página web?',
        answer:
          'Una web institucional de 5 a 8 secciones suele llevar de 3 a 5 semanas. Una tienda online o un portal con integraciones puede llevar de 6 a 12 semanas. El plazo depende del contenido, las integraciones y la velocidad de aprobación.',
      },
      {
        question: '¿El dominio y el hosting están incluidos?',
        answer:
          'Podemos ayudarte a registrar el dominio y configurar el hosting, o trabajar sobre el que ya tenés. El costo del dominio y del servidor se paga aparte y queda a nombre de tu empresa.',
      },
      {
        question: '¿Puedo actualizar el contenido yo mismo?',
        answer:
          'Sí, si el sitio lo necesita. Podemos incorporar un panel de administración para editar textos, imágenes, servicios o productos sin depender de un programador.',
      },
      {
        question: '¿Garantizan aparecer primero en Google?',
        answer:
          'No. Nadie serio puede garantizar el primer puesto. Lo que sí hacemos es dejar el sitio técnicamente preparado, con contenido útil y una estructura clara para que Google lo indexe y lo entienda.',
      },
    ],
  },
  {
    slug: 'aplicaciones-moviles',
    icon: 'fa-mobile-alt',
    title: 'Aplicaciones móviles',
    short: 'Apps nativas, híbridas y PWA para Android e iOS.',
    intro:
      'Una aplicación móvil sirve cuando el trabajo ocurre fuera de la oficina: vendedores en la calle, repartidores, técnicos, clientes que necesitan consultar su cuenta. Desarrollamos apps nativas, híbridas y aplicaciones web progresivas (PWA) según lo que realmente necesita el proyecto.',
    sections: [
      {
        heading: 'App nativa, híbrida o PWA',
        paragraphs: [
          'No siempre hace falta publicar en App Store y Play Store. Una PWA se instala desde el navegador, funciona en Android e iOS y se actualiza sin pasar por las tiendas. Una app nativa o híbrida tiene sentido cuando se necesita acceso profundo al dispositivo, notificaciones push intensivas o una experiencia muy específica.',
        ],
        bullets: [
          'PWA: rápida de lanzar, bajo costo de mantenimiento, ideal para consultas y formularios.',
          'Híbrida: una sola base de código para Android e iOS, con acceso a cámara, GPS y notificaciones.',
          'Nativa: máximo rendimiento y acceso a funciones del dispositivo cuando el caso lo exige.',
        ],
      },
      {
        heading: 'Qué podemos construir',
        paragraphs: [
          'Cada app se diseña alrededor de una tarea concreta. Estos son algunos casos frecuentes:',
        ],
        bullets: [
          'Fuerza de ventas: catálogo, precios, pedidos y clientes sin conexión.',
          'Reparto y logística: rutas, estados de entrega y confirmación con foto.',
          'Portal de clientes: cuotas, documentos, pagos y novedades.',
          'Inventario y auditoría: lectura de códigos, conteo y sincronización.',
          'Herramientas internas: formularios, checklists y reportes de campo.',
        ],
      },
      {
        heading: 'Integración con tus sistemas',
        paragraphs: [
          'Una app aislada pierde valor. La conectamos con tu ERP, tu base de datos o tus APIs para que la información viaje en un solo sentido y no haya que cargar todo dos veces. También definimos qué pasa cuando el dispositivo se queda sin conexión: qué datos se guardan, cómo se sincronizan y cómo se resuelven los conflictos.',
        ],
      },
      {
        heading: 'Publicación y mantenimiento',
        paragraphs: [
          'Si la app va a las tiendas, nos ocupamos de los requisitos de publicación, las capturas, la política de privacidad y las actualizaciones. Si es una PWA, configuramos el manifest, el service worker y la instalación en el dispositivo. Después del lanzamiento monitoreamos errores y preparamos las siguientes versiones.',
        ],
      },
    ],
    benefits: [
      'Una herramienta pensada para la tarea real del usuario.',
      'Funcionamiento offline cuando la conexión no es confiable.',
      'Integración con el ERP y los sistemas existentes.',
      'Publicación acompañada en App Store y Play Store.',
      'Actualizaciones y soporte después del lanzamiento.',
    ],
    faq: [
      {
        question: '¿Conviene una app o una web responsive?',
        answer:
          'Si el usuario solo necesita consultar información y completar un formulario, una web responsive o una PWA suele alcanzar. Si necesita cámara, GPS, notificaciones o trabajo offline intensivo, evaluamos una app híbrida o nativa.',
      },
      {
        question: '¿La app funciona sin internet?',
        answer:
          'Se puede diseñar con almacenamiento local y sincronización posterior. Definimos qué datos deben estar disponibles offline y cómo se resuelven los cambios cuando vuelve la conexión.',
      },
      {
        question: '¿Se publica en App Store y Play Store?',
        answer:
          'Sí, si el proyecto lo requiere. Nos ocupamos de la preparación técnica y acompañamos el proceso de revisión de cada tienda. Las cuentas de desarrollador se registran a nombre de tu empresa.',
      },
    ],
  },
  {
    slug: 'soporte-tecnico',
    icon: 'fa-headset',
    title: 'Soporte técnico y mantenimiento',
    short: 'Monitoreo, backups, actualizaciones y respuesta ante incidentes.',
    intro:
      'Un sistema en producción necesita alguien que lo cuide. El soporte técnico no es solo responder cuando algo se rompe: es monitorear, respaldar, actualizar y prevenir. Ofrecemos planes de mantenimiento para sistemas desarrollados por BIO y para infraestructura de terceros.',
    sections: [
      {
        heading: 'Qué cubre el soporte',
        paragraphs: [
          'El alcance se adapta al tamaño de la operación. Un plan básico puede incluir monitoreo y backups; un plan completo suma actualizaciones, revisión de seguridad y tiempos de respuesta garantizados.',
        ],
        bullets: [
          'Atención de incidentes y errores en producción.',
          'Monitoreo de disponibilidad y alertas.',
          'Backups automáticos y pruebas de restauración.',
          'Actualizaciones de seguridad y dependencias.',
          'Revisión de logs y diagnóstico de rendimiento.',
          'Mantenimiento de servidores, dominios y certificados.',
        ],
      },
      {
        heading: 'Planes de mantenimiento',
        paragraphs: [
          'Trabajamos con dos modalidades. La bolsa de horas sirve para empresas que necesitan mejoras puntuales sin un compromiso mensual. El plan mensual es para sistemas críticos que requieren monitoreo, backups y respuesta con prioridad.',
        ],
        bullets: [
          'Bolsa de horas: comprás un paquete y lo usás para mejoras o incidencias.',
          'Plan mensual: cobertura continua, monitoreo y tiempos de respuesta definidos.',
          'Plan a medida: combinación de ambos según criticidad y volumen.',
        ],
      },
      {
        heading: 'Monitoreo y backups',
        paragraphs: [
          'Un backup que nunca se probó no es un backup confiable. Configuramos respaldos automáticos, verificamos que se generen y hacemos pruebas de restauración. También monitoreamos disponibilidad, uso de disco, memoria y errores para detectar problemas antes de que afecten a los usuarios.',
        ],
      },
      {
        heading: 'Seguridad y actualizaciones',
        paragraphs: [
          'Mantenemos las dependencias al día, revisamos permisos y aplicamos parches de seguridad. Si hay una vulnerabilidad crítica, priorizamos el análisis y la mitigación. También podemos revisar accesos, configurar HTTPS y separar ambientes de prueba y producción.',
        ],
      },
    ],
    benefits: [
      'Menos tiempo caído y respuesta más rápida ante incidentes.',
      'Backups verificados, no solo programados.',
      'Sistema actualizado y con parches de seguridad.',
      'Un equipo técnico de respaldo, sin contratar personal full-time.',
      'Documentación y reportes de lo que se hizo.',
    ],
    faq: [
      {
        question: '¿Atienden urgencias fuera del horario comercial?',
        answer:
          'Sí, los planes con cobertura 24/7 incluyen un canal de urgencias para incidentes críticos. El tiempo de respuesta depende del plan contratado y se define por escrito.',
      },
      {
        question: '¿Pueden mantener un sistema que no desarrollaron ustedes?',
        answer:
          'Sí, después de una revisión técnica inicial. Evaluamos el estado del código, la infraestructura y los riesgos antes de aceptar el mantenimiento, para no prometer algo que no podemos cumplir.',
      },
      {
        question: '¿Los backups están incluidos?',
        answer:
          'Sí, en los planes de mantenimiento. Configuramos la frecuencia, la retención y la prueba de restauración según la criticidad de los datos.',
      },
    ],
  },
  {
    slug: 'cctv',
    icon: 'fa-video',
    title: 'CCTV y videovigilancia',
    short: 'Cámaras IP, grabación y acceso remoto para tu casa o negocio.',
    intro:
      'Un sistema de videovigilancia bien instalado disuade incidentes y permite revisar qué pasó cuando algo ocurre. Instalamos cámaras IP, grabadores y acceso remoto para viviendas, comercios, oficinas y depósitos, con una configuración pensada para durar.',
    sections: [
      {
        heading: 'Qué sistema necesita tu espacio',
        paragraphs: [
          'La cantidad de cámaras, el tipo de lente y la ubicación dependen del espacio y del objetivo: controlar una caja, vigilar un depósito, monitorear un portón o revisar un estacionamiento. Antes de instalar hacemos un relevamiento de puntos ciegos y condiciones de luz.',
        ],
        bullets: [
          'Cámaras IP con resolución Full HD o superior.',
          'Visión nocturna y detección de movimiento.',
          'Grabador NVR y disco dimensionado según días de retención.',
          'Cableado de red y protecciones eléctricas.',
          'Acceso remoto desde celular o computadora.',
        ],
      },
      {
        heading: 'Instalación y configuración',
        paragraphs: [
          'Instalamos las cámaras, configuramos el grabador y dejamos el sistema funcionando con usuarios y permisos. También ajustamos la grabación para no llenar el disco antes de tiempo y para que las imágenes útiles se conserven.',
        ],
      },
      {
        heading: 'Acceso remoto y alertas',
        paragraphs: [
          'Podés ver las cámaras desde el celular o la computadora, en vivo o en grabaciones. Configuramos notificaciones para eventos importantes y recomendamos una red separada para el CCTV, de modo que el tráfico de video no afecte la conexión del negocio.',
        ],
      },
      {
        heading: 'Mantenimiento',
        paragraphs: [
          'Las cámaras se ensucian, los discos se desgastan y el firmware se actualiza. Un plan de mantenimiento incluye limpieza de lentes, revisión de grabaciones, control del estado del disco y actualización de la configuración cuando cambia el layout del local.',
        ],
      },
    ],
    benefits: [
      'Relevamiento de puntos ciegos antes de instalar.',
      'Equipos dimensionados según el espacio y la retención necesaria.',
      'Acceso remoto configurado y probado.',
      'Red separada para evitar que el video afecte la operación.',
      'Mantenimiento y soporte después de la instalación.',
    ],
    faq: [
      {
        question: '¿Cuántas cámaras necesito?',
        answer:
          'Depende del espacio y de los puntos que quieras cubrir. En el relevamiento definimos prioridades: accesos, caja, depósito, estacionamiento. No se trata de poner muchas cámaras, sino de cubrir lo importante.',
      },
      {
        question: '¿Puedo ver las cámaras desde el celular?',
        answer:
          'Sí. Configuramos el acceso remoto y te mostramos cómo usarlo. Recomendamos una conexión estable y una red separada para el sistema de video.',
      },
      {
        question: '¿Cuántos días de grabación se guardan?',
        answer:
          'Se calcula según la cantidad de cámaras, la resolución y el tamaño del disco. Definimos la retención con vos y dimensionamos el almacenamiento para que no se pierdan los días que necesitás.',
      },
    ],
  },
];

export const getService = (slug: string): ServiceContent | undefined =>
  services.find((service) => service.slug === slug);
