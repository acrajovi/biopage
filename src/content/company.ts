import type { ContentSection, FaqItem } from './types';

export const aboutIntro =
  'BIO Soluciones Tecnológicas es una empresa paraguaya de desarrollo de software con base en Capiatá. Trabajamos con pymes, comercios y emprendedores que necesitan ordenar su operación, vender mejor o digitalizar un proceso que hoy depende de planillas y tareas manuales.';

export const aboutSections: ContentSection[] = [
  {
    heading: 'Quiénes somos',
    paragraphs: [
      'Somos un equipo de desarrollo y soporte técnico que trabaja cerca del cliente. No vendemos licencias genéricas ni entregamos un sistema y desaparecemos: relevamos el proceso real, construimos una solución que se adapta a la empresa y acompañamos la puesta en marcha.',
      'Nuestra base está en Capiatá, Paraguay, y trabajamos con clientes de todo el país de forma remota. Además de proyectos a medida, desarrollamos productos propios: BIOSHOP (ERP SaaS con facturación electrónica), BioCredit (gestión de créditos) y herramientas gratuitas como Datos RUC Py, Calcular BTU y QR & Links.',
    ],
  },
  {
    heading: 'Qué hacemos',
    paragraphs: [
      'Cubrimos el ciclo completo de un proyecto tecnológico: análisis, diseño, desarrollo, despliegue, capacitación y soporte. Estos son los frentes en los que trabajamos todos los días.',
    ],
    bullets: [
      'Sistemas de gestión a medida: ventas, stock, compras, caja, clientes y reportes.',
      'Facturación electrónica SIFEN integrada al sistema o al punto de venta.',
      'Páginas web institucionales, landing pages, catálogos y tiendas online.',
      'Aplicaciones móviles nativas, híbridas y PWA.',
      'Soporte técnico, mantenimiento, backups y monitoreo de infraestructura.',
      'Instalación de CCTV y videovigilancia para casas, comercios y depósitos.',
    ],
  },
  {
    heading: 'Cómo trabajamos',
    paragraphs: [
      'Usamos un proceso iterativo y transparente. Cada etapa tiene un entregable concreto para que el cliente sepa qué se está haciendo, cuánto falta y qué decisiones hay que tomar. Así evitamos desarrollar durante meses algo que no era lo que la empresa necesitaba.',
    ],
    bullets: [
      'Relevamiento: entrevistas, recorrido de procesos y definición de alcance por escrito.',
      'Prototipo: pantallas y flujos clave para validar antes de programar.',
      'Desarrollo por etapas: entregas parciales, pruebas y ajustes con usuarios reales.',
      'Puesta en marcha: migración de datos, capacitación y acompañamiento en producción.',
      'Soporte: monitoreo, backups, mejoras y respuesta ante incidentes.',
    ],
  },
  {
    heading: 'Nuestro enfoque técnico',
    paragraphs: [
      'Elegimos la tecnología según el problema, no por moda. En la mayoría de los proyectos usamos React en la interfaz, Node.js en el backend y PostgreSQL como base de datos. Son herramientas maduras, con comunidad amplia y buen soporte a largo plazo.',
      'Los sistemas se despliegan con HTTPS, backups automáticos, control de accesos por rol y registros de auditoría. Separamos ambientes de prueba y producción, y documentamos la configuración para que el cliente no quede atado a una sola persona.',
    ],
    bullets: [
      'Arquitectura modular y código propio, sin dependencias innecesarias.',
      'Base de datos relacional con migraciones y respaldos verificados.',
      'Control de usuarios, permisos y trazabilidad de operaciones.',
      'Monitoreo de disponibilidad, errores y rendimiento.',
      'Documentación técnica y funcional de cada entrega.',
    ],
  },
  {
    heading: 'Por qué elegir BIO',
    paragraphs: [
      'Trabajar con un equipo pequeño tiene ventajas concretas: hablás con las personas que desarrollan el proyecto, las decisiones se toman rápido y no hay capas de intermediarios. También conocemos el contexto local: SIFEN, RUC, DNIT, operaciones con sucursales y la forma en que trabajan las pymes paraguayas.',
    ],
    bullets: [
      'Trato directo con el equipo técnico, sin call centers.',
      'Alcance y presupuesto documentados antes de empezar.',
      'Entregas por etapas y posibilidad de ajustar prioridades.',
      'El código y los datos quedan a nombre del cliente.',
      'Soporte después del lanzamiento, no solo durante el desarrollo.',
    ],
  },
  {
    heading: 'Compromiso y transparencia',
    paragraphs: [
      'No prometemos lo que no podemos cumplir. Si un proyecto no encaja con lo que hacemos, lo decimos antes de firmar. Si una fecha depende de una decisión del cliente, la marcamos como tal. Si aparece un problema en producción, lo comunicamos con claridad y proponemos un plan.',
      'Creemos que la tecnología tiene que simplificar el trabajo, no complicarlo. Por eso medimos el éxito de un proyecto por su adopción: que el equipo lo use, que los datos sean confiables y que la empresa pueda tomar decisiones con información real.',
    ],
  },
];

export const aboutValues: Array<{ icon: string; title: string; text: string }> = [
  {
    icon: 'fa-comments',
    title: 'Claridad',
    text: 'Explicamos las decisiones técnicas en lenguaje simple y documentamos el alcance antes de empezar.',
  },
  {
    icon: 'fa-handshake',
    title: 'Compromiso',
    text: 'Asumimos fechas y responsabilidades concretas. Si algo cambia, lo comunicamos a tiempo.',
  },
  {
    icon: 'fa-bullseye',
    title: 'Pragmatismo',
    text: 'Buscamos la solución más simple que resuelve el problema, no la más compleja de mantener.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Seguridad',
    text: 'Permisos, backups y trazabilidad desde el primer día, no como un agregado al final.',
  },
  {
    icon: 'fa-headset',
    title: 'Soporte',
    text: 'Acompañamos después del lanzamiento, cuando aparecen las dudas y los casos reales.',
  },
  {
    icon: 'fa-arrow-trend-up',
    title: 'Mejora continua',
    text: 'Cada entrega deja una base mejor para la siguiente. El sistema crece con la empresa.',
  },
];

export const aboutFaq: FaqItem[] = [
  {
    question: '¿BIO trabaja solo en Paraguay?',
    answer:
      'Nuestra base está en Capiatá y conocemos la normativa local, pero trabajamos de forma remota con clientes de otros países de la región. La comunicación es por videollamada, correo y WhatsApp.',
  },
  {
    question: '¿Son una empresa o un freelancer?',
    answer:
      'Somos un equipo de desarrollo y soporte. Para cada proyecto asignamos las personas necesarias y el cliente tiene un referente técnico directo. No subcontratamos el desarrollo principal.',
  },
  {
    question: '¿Puedo visitarlos en Capiatá?',
    answer:
      'Sí, coordinando una cita previa. La mayoría de las reuniones son virtuales para ahorrar tiempo, pero si el proyecto lo requiere podemos encontrarnos en persona.',
  },
  {
    question: '¿Trabajan con empresas que recién empiezan?',
    answer:
      'Sí. En esos casos priorizamos una versión acotada que resuelva lo esencial y permita validar el negocio antes de invertir en un sistema completo. También ofrecemos herramientas y planes accesibles.',
  },
];
