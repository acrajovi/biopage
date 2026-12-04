import type { ToolContent } from './types';

export const tools: ToolContent[] = [
  {
    slug: 'datos-ruc-py',
    icon: 'fa-id-card',
    title: 'Datos RUC Py',
    subtitle: 'Consulta y validación de contribuyentes de Paraguay',
    description:
      'Una aplicación web progresiva gratuita para consultar datos públicos de contribuyentes por RUC, razón social o cédula. Muestra RUC, dígito verificador y estado del contribuyente, y funciona en celular y escritorio sin instalar nada.',
    useCases: [
      'Confirmar la razón social de un proveedor antes de emitir una factura.',
      'Validar el RUC y el dígito verificador de un cliente nuevo.',
      'Verificar el estado de un contribuyente antes de cerrar una operación.',
      'Consultar datos fiscales desde el celular, sin abrir el portal de la DNIT.',
    ],
    features: [
      'Búsqueda por RUC, razón social o número de documento.',
      'Cálculo y validación automática del dígito verificador.',
      'Consulta del estado del contribuyente.',
      'Interfaz responsive y sin necesidad de registro.',
    ],
    steps: [
      'Ingresá el RUC, la razón social o la cédula en el buscador.',
      'Seleccioná el contribuyente correcto entre los resultados.',
      'Revisá el RUC, la razón social, el DV y el estado.',
      'Copiá los datos que necesitás para tu factura o contrato.',
    ],
    link: 'https://datosruc.bio.com.py/',
  },
  {
    slug: 'calcular-btu',
    icon: 'fa-temperature-low',
    title: 'Calcular BTU',
    subtitle: 'Calculadora de capacidad para aire acondicionado',
    description:
      'Una calculadora técnica que estima la capacidad de refrigeración necesaria para un ambiente a partir de sus dimensiones, ocupantes y fuentes de calor. Sirve para presupuestar un equipo split o para decidir una compra doméstica sin adivinar.',
    useCases: [
      'Dimensionar el aire acondicionado de una oficina o local comercial.',
      'Preparar un presupuesto técnico de instalación.',
      'Comparar equipos antes de comprar uno para una casa.',
      'Evitar equipos chicos que no enfrían o grandes que consumen de más.',
    ],
    features: [
      'Cálculo de BTU/h según ancho, largo, altura y ocupantes.',
      'Consideración de ventanas y fuentes de calor.',
      'Orientación sobre tipos de equipo disponibles.',
      'Funciona en el navegador, sin instalación.',
    ],
    steps: [
      'Medí el ancho, el largo y la altura del ambiente.',
      'Indicá la cantidad de personas y las fuentes de calor.',
      'Revisá el resultado en BTU/h y las recomendaciones.',
      'Usá el resultado para comparar equipos o pedir un presupuesto.',
    ],
    link: 'https://calcularbtu.bio.com.py/',
  },
  {
    slug: 'qr-links',
    icon: 'fa-qrcode',
    title: 'QR & Links',
    subtitle: 'Códigos QR permanentes y enlaces directos de WhatsApp',
    description:
      'Una herramienta gratuita para generar códigos QR de URLs y redes Wi-Fi que no dependen de un acortador ni tienen fecha de vencimiento. También arma enlaces wa.me con mensaje y prefijo internacional, listos para campañas o atención al cliente.',
    useCases: [
      'Imprimir un QR en el local que siga funcionando con el tiempo.',
      'Compartir la red Wi-Fi con clientes sin dictar la contraseña.',
      'Crear un enlace de WhatsApp con un mensaje predefinido.',
      'Sumar un QR a un menú, una tarjeta o una campaña impresa.',
    ],
    features: [
      'QR permanentes para URLs y redes Wi-Fi.',
      'Descarga en PNG y SVG.',
      'Enlaces wa.me con mensaje y código de país.',
      'Sin registro y sin fecha de caducidad.',
    ],
    steps: [
      'Elegí si querés un QR de URL, de Wi-Fi o un enlace de WhatsApp.',
      'Completá los datos que se piden.',
      'Revisá la vista previa del código o del enlace.',
      'Descargá el PNG o el SVG y usalo donde necesites.',
    ],
    link: 'https://qr.bio.com.py/',
  },
];

export const getTool = (slug: string): ToolContent | undefined =>
  tools.find((tool) => tool.slug === slug);
