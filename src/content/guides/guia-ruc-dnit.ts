import type { GuideContent } from '../types';

export const guiaRucDnit: GuideContent = {
  slug: 'guia-ruc-dnit',
  title: 'RUC y dígito verificador en Paraguay: guía práctica',
  description:
    'Qué es el RUC, cómo se compone el dígito verificador, para qué sirve validarlo, cómo consultarlo en la DNIT y cuáles son los errores más comunes al cargar datos de contribuyentes.',
  readingTime: '7 min de lectura',
  updated: '2026-12-04',
  sections: [
    {
      heading: 'Qué es el RUC',
      paragraphs: [
        'El RUC es el Registro Único del Contribuyente. Es el número que identifica a una persona o empresa ante la Dirección Nacional de Ingresos Tributarios (DNIT) y que se usa en facturas, contratos, declaraciones y trámites comerciales.',
        'Toda operación formal en Paraguay gira alrededor de este número: quien emite una factura necesita el RUC del cliente, quien paga a un proveedor necesita el RUC del proveedor y quien abre una cuenta comercial suele tener que acreditarlo. Por eso conviene entender cómo se compone y cómo verificarlo.',
      ],
    },
    {
      heading: 'Cómo se compone el RUC y el dígito verificador',
      paragraphs: [
        'En general, el RUC se compone de un número base y un dígito verificador (DV) que se escribe al final, separado por un guion. El DV se calcula a partir del número base con un algoritmo público y sirve para detectar errores de tipeo.',
        'En personas físicas, el número base suele estar asociado a la cédula de identidad. En personas jurídicas, la DNIT asigna un número propio. La longitud y el formato pueden variar según el tipo de contribuyente y la época de inscripción, así que la referencia válida es siempre la consulta oficial.',
      ],
      bullets: [
        'Número base: identifica al contribuyente.',
        'Dígito verificador: valida que el número esté bien formado.',
        'Guion: separa el número base del DV en la representación habitual.',
        'Estado: indica si el contribuyente está activo, bloqueado o suspendido.',
      ],
    },
    {
      heading: 'Para qué sirve validar un RUC',
      paragraphs: [
        'Validar el RUC antes de facturar o de cerrar una operación evita errores que después cuestan tiempo y dinero. Un número mal cargado puede hacer que una factura electrónica sea rechazada, que un pago se demore o que un contrato quede con datos incorrectos.',
      ],
      bullets: [
        'Emitir una factura electrónica con los datos correctos del receptor.',
        'Registrar proveedores y clientes en el sistema de gestión.',
        'Confirmar la razón social antes de firmar un contrato.',
        'Evitar pagos a personas o empresas con datos desactualizados.',
        'Mantener limpia la base de datos comercial de la empresa.',
      ],
    },
    {
      heading: 'Cómo consultar un RUC',
      paragraphs: [
        'La fuente oficial es el portal de la DNIT. También existen herramientas que simplifican la consulta y permiten buscar por razón social o cédula, además de validar el DV automáticamente. Datos RUC Py es una de ellas y es gratuita.',
        'Si la consulta se hace desde un sistema propio, conviene integrar una API y guardar el resultado con fecha de consulta. Los datos de un contribuyente pueden cambiar: una empresa puede actualizar su razón social, cambiar de estado o darse de baja.',
      ],
      bullets: [
        'Consultá el portal oficial de la DNIT para datos fiscales.',
        'Usá una herramienta de búsqueda si necesitás consultar por razón social.',
        'Verificá el DV antes de guardar el número.',
        'Registrá la fecha de la consulta y revisá los datos periódicamente.',
      ],
    },
    {
      heading: 'RUC, cédula y DV: no confundir los conceptos',
      paragraphs: [
        'El RUC no es lo mismo que la cédula, aunque en personas físicas el número base coincida. La cédula identifica a la persona; el RUC identifica al contribuyente frente a la administración tributaria. Una persona puede tener cédula y no estar inscripta como contribuyente.',
        'El DV tampoco es un número independiente: es un dígito de control que se calcula a partir del número base. Si se copia el RUC sin el DV o se agrega un dígito de más, la validación falla y la factura puede ser rechazada.',
      ],
    },
    {
      heading: 'Errores comunes al cargar datos de contribuyentes',
      paragraphs: [
        'La mayoría de los problemas no vienen de la normativa, sino de la carga manual. Estos son los errores que aparecen con más frecuencia en sistemas de facturación y bases de clientes.',
      ],
      bullets: [
        'Copiar el RUC sin el dígito verificador.',
        'Confundir el DV con el último dígito del número base.',
        'Cargar la cédula en el campo de RUC.',
        'Usar datos de una consulta vieja sin verificar el estado actual.',
        'Dejar espacios o guiones en un formato que el sistema no acepta.',
        'Duplicar el mismo contribuyente con dos números distintos.',
      ],
    },
    {
      heading: 'Checklist para validar un contribuyente',
      paragraphs: [
        'Antes de guardar un cliente o proveedor en el sistema, hacé esta verificación rápida. Te va a ahorrar rechazos de facturación y errores en los reportes.',
      ],
      bullets: [
        'Confirmar el número base y el DV en una fuente oficial.',
        'Verificar que la razón social coincida con la del contrato o la factura.',
        'Revisar el estado del contribuyente.',
        'Guardar la fecha de la última consulta.',
        'Validar el formato que exige el sistema de facturación.',
        'Evitar duplicados buscando primero por RUC y por razón social.',
      ],
    },
  ],
  faq: [
    {
      question: '¿El RUC de una persona física es igual a su cédula?',
      answer:
        'El número base suele coincidir con la cédula, pero el RUC agrega el dígito verificador y representa la condición de contribuyente. No son el mismo dato y no deben usarse indistintamente en una factura.',
    },
    {
      question: '¿Qué pasa si el dígito verificador no coincide?',
      answer:
        'Lo más probable es que el número esté mal copiado. Antes de usarlo, verificá el RUC en la consulta oficial. Un DV incorrecto puede hacer que la factura electrónica sea rechazada.',
    },
    {
      question: '¿Cada cuánto conviene revisar los datos de un contribuyente?',
      answer:
        'No hay una regla única. Para clientes y proveedores activos, conviene revisar los datos antes de cada facturación importante o al menos una vez al año. Si el sistema lo permite, automatizá la validación al dar de alta el registro.',
    },
  ],
};
