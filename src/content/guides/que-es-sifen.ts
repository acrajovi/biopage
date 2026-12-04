import type { GuideContent } from '../types';

export const queEsSifen: GuideContent = {
  slug: 'que-es-sifen',
  title: 'Qué es SIFEN y cómo funciona la facturación electrónica en Paraguay',
  description:
    'Guía práctica sobre SIFEN: qué es, quién debe facturar electrónicamente, cómo se emite una factura, qué pasa si se corta internet y qué revisar antes de implementarlo.',
  readingTime: '8 min de lectura',
  updated: '2026-12-04',
  sections: [
    {
      heading: 'Qué es el SIFEN',
      paragraphs: [
        'SIFEN es el Sistema Integrado de Facturación Electrónica Nacional de Paraguay. Es el mecanismo mediante el cual los contribuyentes emiten documentos tributarios electrónicos y los envían a la Dirección Nacional de Ingresos Tributarios (DNIT) para su validación.',
        'A diferencia de una factura impresa, un documento electrónico se genera en formato XML, se firma digitalmente y se transmite al fisco. La DNIT responde si el documento fue aceptado o rechazado. El comprobante que recibe el cliente incluye un Código de Control (CDC) y un código QR para verificarlo.',
      ],
    },
    {
      heading: 'Quién debe facturar electrónicamente',
      paragraphs: [
        'La obligatoriedad depende del régimen tributario, el tipo de contribuyente y las disposiciones vigentes de la DNIT. No es lo mismo una persona física con un pequeño emprendimiento que una empresa con varias sucursales.',
        'Si tu empresa ya emite facturas y notas de crédito, es probable que necesite hacerlo de forma electrónica o esté en proceso de migración. La recomendación es confirmar tu situación con tu contador y, a partir de ahí, definir el alcance técnico de la implementación.',
      ],
      bullets: [
        'Empresas que venden productos o prestan servicios y deben documentar operaciones.',
        'Comercios que necesitan emitir facturas, notas de crédito y notas de débito.',
        'Negocios con e-commerce que quieren facturar desde la misma plataforma.',
        'Empresas que migran desde un sistema de facturación anterior.',
      ],
    },
    {
      heading: 'Cómo funciona una factura electrónica',
      paragraphs: [
        'El proceso tiene varios pasos. Entenderlos ayuda a detectar dónde puede fallar una implementación y qué debe controlar el equipo administrativo.',
      ],
      bullets: [
        'Se genera el documento con los datos del emisor, el receptor, los ítems, los impuestos y las condiciones de pago.',
        'El sistema arma el XML con la estructura que exige SIFEN.',
        'El XML se firma digitalmente con el certificado del contribuyente.',
        'Se envía a SIFEN y se espera la respuesta de aceptación o rechazo.',
        'Si se acepta, se obtiene el CDC y se genera el comprobante para el cliente.',
        'El documento queda almacenado para consultas, reportes y respaldo.',
      ],
    },
    {
      heading: 'Documentos electrónicos más comunes',
      paragraphs: [
        'La factura electrónica es el documento principal, pero no el único. Según la operación, también se emiten notas de crédito y de débito, y documentos de contingencia cuando el servicio no está disponible.',
      ],
      bullets: [
        'Factura electrónica: documenta una venta o prestación de servicios.',
        'Nota de crédito: corrige o disminuye el importe de una factura.',
        'Nota de débito: agrega un importe o ajusta una operación.',
        'Documento de contingencia: se usa cuando no es posible emitir el documento electrónico en el momento.',
      ],
    },
    {
      heading: 'Contingencia: qué pasa si no hay internet',
      paragraphs: [
        'La conexión puede fallar en el peor momento. Un esquema de facturación electrónica serio contempla ese escenario: la venta no se pierde, el documento se registra localmente y se regulariza cuando el servicio vuelve.',
        'El procedimiento exacto depende del tipo de documento y de la normativa vigente. Lo importante es definirlo antes de salir a producción, probarlo y capacitar al equipo para que sepa qué hacer sin improvisar.',
      ],
      bullets: [
        'Registrar la operación en el sistema local.',
        'Emitir el documento de contingencia cuando corresponda.',
        'Guardar los datos necesarios para regularizar el envío.',
        'Reintentar la transmisión cuando vuelva la conexión.',
        'Revisar que no queden documentos pendientes.',
      ],
    },
    {
      heading: 'Errores frecuentes en una implementación',
      paragraphs: [
        'La mayoría de los problemas no aparecen en la factura feliz, sino en los casos borde: una nota de crédito, un cliente sin RUC, un producto con impuestos especiales o una reconexión después de un corte.',
      ],
      bullets: [
        'No probar notas de crédito y débito antes del lanzamiento.',
        'No definir qué pasa con los documentos rechazados.',
        'No validar el certificado digital ni su vencimiento.',
        'No capacitar al equipo en el flujo de contingencia.',
        'No respaldar los XML y los comprobantes emitidos.',
        'Integrar SIFEN como un paso separado en lugar de parte del flujo de venta.',
      ],
    },
    {
      heading: 'Checklist antes de implementar SIFEN',
      paragraphs: [
        'Si estás por implementar facturación electrónica, este checklist te ayuda a ordenar el proyecto y a hacer las preguntas correctas.',
      ],
      bullets: [
        'Confirmar con tu contador qué documentos y regímenes aplican.',
        'Definir si la emisión será desde el ERP, un punto de venta o una tienda online.',
        'Revisar la calidad de los datos de clientes y productos.',
        'Validar el certificado digital y la firma.',
        'Probar el entorno de pruebas con casos reales.',
        'Documentar el flujo de contingencia.',
        'Capacitar al equipo administrativo y de ventas.',
        'Definir el respaldo y la retención de los documentos.',
      ],
    },
  ],
  faq: [
    {
      question: '¿SIFEN y la SET son lo mismo?',
      answer:
        'SIFEN es el sistema de facturación electrónica. La SET fue la Secretaría de Estado de Tributación y hoy sus funciones se integran en la DNIT. En la práctica, SIFEN es el canal técnico y la DNIT es la autoridad tributaria.',
    },
    {
      question: '¿Puedo emitir facturas electrónicas sin un sistema?',
      answer:
        'Existen opciones del fisco para emitir desde un portal, pero no son prácticas para una operación con volumen. Un sistema integrado permite facturar desde la venta, controlar stock y generar reportes sin doble carga.',
    },
    {
      question: '¿Qué pasa si SIFEN rechaza una factura?',
      answer:
        'El sistema debe mostrar el motivo del rechazo y permitir corregir el documento. No conviene reintentar a ciegas: hay que revisar los datos, el certificado y la estructura del XML. Un buen flujo registra el error y evita que la venta quede sin documentar.',
    },
  ],
};
