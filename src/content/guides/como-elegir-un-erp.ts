import type { GuideContent } from '../types';

export const comoElegirErp: GuideContent = {
  slug: 'como-elegir-un-erp',
  title: 'Cómo elegir un ERP para tu empresa en Paraguay',
  description:
    'Criterios prácticos para evaluar un ERP: funciones imprescindibles, nube vs. servidor propio, integración con SIFEN, implementación, costos y preguntas para el proveedor.',
  readingTime: '9 min de lectura',
  updated: '2026-12-04',
  sections: [
    {
      heading: 'Señales de que necesitás un ERP',
      paragraphs: [
        'Un ERP no se justifica por moda. Se justifica cuando la empresa creció y los procesos ya no se pueden coordinar con planillas o con sistemas que no se hablan entre sí.',
      ],
      bullets: [
        'Ventas, stock y caja muestran números distintos.',
        'Hay que cargar la misma información en dos o más lugares.',
        'No se puede saber el stock real sin revisar depósito por depósito.',
        'Los reportes de gerencia se arman a mano y llegan tarde.',
        'Cada sucursal trabaja con su propio criterio.',
        'La facturación electrónica se hace por fuera del sistema de ventas.',
      ],
    },
    {
      heading: 'Funciones imprescindibles',
      paragraphs: [
        'No todos los ERP incluyen lo mismo. Antes de comparar precios, definí qué necesita tu operación. Estas son las funciones que suelen marcar la diferencia en una pyme paraguaya.',
      ],
      bullets: [
        'Ventas, presupuestos, pedidos y facturación.',
        'Inventario por depósito, transferencias y stock mínimo.',
        'Compras, proveedores y cuentas por pagar.',
        'Caja, medios de pago y arqueos.',
        'Clientes, historial y estados de cuenta.',
        'Reportes operativos y tableros para gerencia.',
        'Usuarios, roles y permisos.',
        'Integración con SIFEN y e-commerce.',
      ],
    },
    {
      heading: 'ERP en la nube o instalado en servidor propio',
      paragraphs: [
        'La nube es la opción más común para pymes: no hay que comprar servidores, las actualizaciones son más simples y se puede acceder desde cualquier lugar. La instalación local puede tener sentido si la empresa tiene una infraestructura propia muy fuerte o requisitos específicos de residencia de datos.',
        'Más importante que la etiqueta es quién se hace cargo de la operación: backups, actualizaciones, monitoreo y soporte. Un ERP en la nube sin mantenimiento también se cae.',
      ],
    },
    {
      heading: 'Integración con SIFEN y e-commerce',
      paragraphs: [
        'Si el ERP no se integra con la facturación electrónica, alguien va a tener que copiar datos de un sistema a otro. Eso genera errores y retrasos. Lo mismo pasa con la tienda online: si el stock no se sincroniza, se venden productos que no existen.',
        'Antes de elegir, preguntá cómo se integra: ¿hay API?, ¿la facturación se genera desde la venta?, ¿el stock de la tienda se actualiza solo?, ¿qué pasa si la tienda y el ERP se desconectan?',
      ],
    },
    {
      heading: 'Cómo evaluar a un proveedor',
      paragraphs: [
        'El software es una parte del proyecto; la implementación y el soporte son la otra. Un proveedor que no conoce tu rubro puede vender una gran herramienta y dejar el proyecto a mitad de camino.',
      ],
      bullets: [
        '¿Tiene experiencia con empresas de tu tamaño y rubro?',
        '¿Quién hace la implementación y cuánto tiempo dedica?',
        '¿Cómo se migran los datos existentes?',
        '¿Qué incluye el soporte y cuál es el tiempo de respuesta?',
        '¿Cómo se actualiza el sistema y quién prueba los cambios?',
        '¿Qué pasa si la empresa crece o abre una sucursal?',
        '¿Los datos son tuyos y se pueden exportar?',
      ],
    },
    {
      heading: 'Plan de implementación',
      paragraphs: [
        'Un ERP no se instala en un día. La implementación sana se hace por etapas, con datos limpios y usuarios capacitados. Desconfiá de un lanzamiento que promete todo el sistema funcionando en una semana sin relevamiento.',
      ],
      bullets: [
        'Relevamiento de procesos y definición de alcance.',
        'Limpieza y migración de datos maestros.',
        'Configuración de impuestos, depósitos y usuarios.',
        'Pruebas con casos reales en un ambiente de prueba.',
        'Capacitación por rol.',
        'Salida a producción acompañada.',
        'Revisión de resultados y ajustes.',
      ],
    },
    {
      heading: 'Errores comunes al elegir un ERP',
      paragraphs: [
        'La mayoría de los fracasos no son técnicos: son de alcance, de expectativas o de adopción. Estos son los errores que vemos con más frecuencia.',
      ],
      bullets: [
        'Comprar por precio sin evaluar implementación ni soporte.',
        'Querer replicar exactamente un proceso viejo que ya no funciona.',
        'No limpiar los datos antes de migrar.',
        'No asignar un responsable interno del proyecto.',
        'Capacitar solo a una persona y no documentar.',
        'No medir si el sistema se está usando después del lanzamiento.',
      ],
    },
    {
      heading: 'Checklist de evaluación',
      paragraphs: [
        'Usá esta lista para comparar proveedores con los mismos criterios. Si un proveedor no puede responder alguna pregunta, eso también es información.',
      ],
      bullets: [
        'Funciones que necesitás hoy y funciones que vas a necesitar en 2 años.',
        'Integración con SIFEN, e-commerce y otras herramientas.',
        'Modelo de precios: licencia, suscripción, implementación, soporte.',
        'Tiempo y alcance de la implementación.',
        'Migración de datos y capacitación.',
        'Backups, seguridad y disponibilidad.',
        'Soporte y tiempos de respuesta.',
        'Referencias de clientes similares.',
      ],
    },
  ],
  faq: [
    {
      question: '¿Un ERP sirve para una empresa chica?',
      answer:
        'Puede servir, pero no siempre es la primera inversión. Si la operación se maneja bien con un sistema de ventas y stock más simple, conviene empezar por ahí y migrar a un ERP cuando el volumen lo justifique.',
    },
    {
      question: '¿Cuánto cuesta implementar un ERP?',
      answer:
        'Depende del alcance, la cantidad de usuarios, las integraciones y la migración de datos. Un proyecto acotado puede ser una inversión moderada; un ERP multi-sucursal con facturación y e-commerce requiere más presupuesto y tiempo.',
    },
    {
      question: '¿Puedo cambiar de ERP más adelante?',
      answer:
        'Sí, pero cuanto más datos y procesos tengas, más costoso es. Por eso conviene elegir pensando en los próximos años y asegurarse de que los datos se puedan exportar.',
    },
  ],
};
