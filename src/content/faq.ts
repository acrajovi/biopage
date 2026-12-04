import type { FaqItem } from './types';

export interface FaqGroup {
  title: string;
  description: string;
  items: FaqItem[];
}

export const faqGroups: FaqGroup[] = [
  {
    title: 'Servicios y alcance',
    description:
      'Qué tipo de proyectos hacemos, cómo se define el alcance y con qué tecnologías trabajamos.',
    items: [
      {
        question: '¿Qué tipos de proyectos desarrollan?',
        answer:
          'Sistemas de gestión a medida, facturación electrónica SIFEN, páginas web y tiendas online, aplicaciones móviles y PWA, soporte técnico e instalación de CCTV. También desarrollamos productos propios como BIOSHOP y BioCredit.',
      },
      {
        question: '¿Trabajan con empresas de cualquier tamaño?',
        answer:
          'Sí. Ajustamos el alcance al tamaño de la operación. Una pyme puede empezar con un módulo acotado y crecer después; una empresa con varias sucursales puede encarar un ERP completo desde el inicio.',
      },
      {
        question: '¿Pueden integrarse con un sistema que ya tenemos?',
        answer:
          'En muchos casos sí. Revisamos si el sistema existente expone una API, una base de datos o algún mecanismo de intercambio. Si no es posible integrarlo de forma confiable, lo evaluamos antes de proponer un reemplazo.',
      },
      {
        question: '¿Hacen solo páginas web?',
        answer:
          'No. La web es uno de nuestros servicios, pero el fuerte es el desarrollo de sistemas y la integración con procesos de negocio: stock, ventas, facturación, créditos y reportes.',
      },
      {
        question: '¿Instalan cámaras y redes?',
        answer:
          'Sí, instalamos sistemas de videovigilancia con cámaras IP, grabador y acceso remoto. También podemos revisar el cableado y la red para que el video no afecte la conexión del negocio.',
      },
    ],
  },
  {
    title: 'Presupuesto y plazos',
    description:
      'Cómo cotizamos, cuánto tarda un proyecto y qué pasa cuando cambia el alcance.',
    items: [
      {
        question: '¿Cómo se cotiza un proyecto?',
        answer:
          'Primero hacemos una reunión de relevamiento sin costo. Después entregamos un documento de alcance con módulos, entregables, plazos y formas de pago. El presupuesto se basa en ese alcance, no en una estimación al aire.',
      },
      {
        question: '¿Cuánto tarda un desarrollo?',
        answer:
          'Un módulo acotado puede estar en 4 a 8 semanas. Un ERP con varias sucursales, facturación e inventario suele llevar de 3 a 6 meses. Una web institucional, de 3 a 5 semanas. El plazo depende del alcance y de la velocidad de aprobación.',
      },
      {
        question: '¿Se puede pagar en cuotas?',
        answer:
          'Sí. Los proyectos grandes se dividen en hitos de entrega y cada hito tiene su pago. También ofrecemos planes mensuales de mantenimiento y bolsas de horas para mejoras puntuales.',
      },
      {
        question: '¿Qué pasa si el alcance cambia?',
        answer:
          'Los cambios se evalúan y se cotizan por separado. Si afectan el plazo, lo informamos antes de implementarlos. Preferimos ajustar el alcance a entregar tarde y sin aviso.',
      },
    ],
  },
  {
    title: 'Sistemas y facturación electrónica',
    description:
      'BIOSHOP, SIFEN, migración de datos y funcionamiento sin conexión.',
    items: [
      {
        question: '¿BIOSHOP ya está disponible?',
        answer:
          'Sí. BIOSHOP es nuestro ERP SaaS en producción, con facturación electrónica, inventario, ventas, compras, caja y control de sucursales. Se comercializa con una suscripción mensual y incluye página web y tienda online.',
      },
      {
        question: '¿La facturación electrónica está incluida?',
        answer:
          'Sí, BIOSHOP incluye la emisión de documentos electrónicos integrada con SIFEN. En proyectos a medida también podemos integrar SIFEN con el sistema existente o con un punto de venta.',
      },
      {
        question: '¿Puedo migrar los datos que ya tengo?',
        answer:
          'Sí. Revisamos el formato de origen, limpiamos los datos y hacemos la carga con validaciones. En operaciones grandes conviene migrar por etapas para no frenar el negocio.',
      },
      {
        question: '¿El sistema funciona sin internet?',
        answer:
          'Los sistemas web necesitan conexión para operar en línea. Para la facturación electrónica definimos un flujo de contingencia y, en apps de campo, podemos implementar almacenamiento local con sincronización posterior.',
      },
    ],
  },
  {
    title: 'Páginas web y SEO',
    description:
      'Rendimiento, posicionamiento, dominio, hosting y actualización de contenido.',
    items: [
      {
        question: '¿Garantizan primeros puestos en Google?',
        answer:
          'No. Nadie serio puede garantizar el primer puesto. Lo que hacemos es dejar el sitio técnicamente preparado: velocidad, metadatos, canonical, sitemap, datos estructurados y contenido útil. El posicionamiento es un trabajo sostenido.',
      },
      {
        question: '¿Quién es dueño del dominio y del hosting?',
        answer:
          'El dominio y el hosting se registran a nombre del cliente. Nosotros podemos configurarlos y administrarlos, pero la cuenta y la titularidad quedan en manos de la empresa.',
      },
      {
        question: '¿Puedo actualizar el contenido yo mismo?',
        answer:
          'Sí, si el sitio lo necesita. Podemos incorporar un panel de administración para editar textos, imágenes, servicios o productos sin depender de un programador.',
      },
      {
        question: '¿El sitio va a cargar rápido en celular?',
        answer:
          'Ese es uno de los objetivos del desarrollo. Trabajamos con imágenes optimizadas, carga diferida, HTML renderizado y buenas prácticas de Core Web Vitals. Después del lanzamiento medimos el rendimiento real.',
      },
    ],
  },
  {
    title: 'Soporte y garantía',
    description:
      'Qué cubre el soporte, cómo se atienden las urgencias y qué pasa con sistemas de terceros.',
    items: [
      {
        question: '¿Qué incluye el soporte?',
        answer:
          'Atención de incidentes, monitoreo, backups, actualizaciones de seguridad, revisión de logs y mejoras menores. El alcance exacto depende del plan contratado y se define por escrito.',
      },
      {
        question: '¿Atienden urgencias fuera del horario comercial?',
        answer:
          'Sí, los planes con cobertura 24/7 incluyen un canal de urgencias para incidentes críticos. El tiempo de respuesta depende del plan y se acuerda antes de la puesta en marcha.',
      },
      {
        question: '¿Mantienen sistemas que no desarrollaron ustedes?',
        answer:
          'Sí, después de una revisión técnica inicial. Evaluamos el estado del código, la infraestructura y los riesgos antes de aceptar el mantenimiento, para no prometer algo que no podemos cumplir.',
      },
      {
        question: '¿Hay garantía después de la entrega?',
        answer:
          'Sí. Cada entrega incluye un período de garantía sobre los defectos del desarrollo. Los cambios de alcance y las mejoras nuevas se cotizan aparte o se cubren con el plan de mantenimiento.',
      },
    ],
  },
];

export const allFaqs: FaqItem[] = faqGroups.flatMap((group) => group.items);
