import type { ProjectContent } from './types';

export const projects: ProjectContent[] = [
  {
    slug: 'bioshop-erp',
    title: 'BIOSHOP ERP',
    category: 'Sistema',
    image: '/images/work/1.png',
    summary:
      'ERP SaaS con facturación electrónica SIFEN, inventario, ventas y control de sucursales en una sola suscripción mensual.',
    challenge:
      'Muchas pymes paraguayas trabajan con planillas, sistemas aislados y un software de facturación que no se conecta con el stock. El resultado es doble carga, diferencias de inventario y reportes que llegan tarde. Además, la facturación electrónica obliga a integrar SIFEN sin frenar la operación.',
    solution:
      'Desarrollamos BIOSHOP como una plataforma SaaS que reúne ventas, inventario, compras, caja, clientes y facturación electrónica. La arquitectura multi-sucursal permite consolidar la operación y mantener el stock sincronizado. La emisión de documentos electrónicos está integrada al flujo de venta, con paneles de consulta y exportaciones para contabilidad.',
    result:
      'BIOSHOP está en producción y se comercializa con una cuota mensual única. Incluye el ERP, la página web de la empresa y una tienda online sincronizada con el stock. Es la base sobre la que implementamos proyectos a medida para empresas que necesitan más alcance.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'SIFEN', 'Multi-sucursal'],
    link: 'https://bioshop.bio.com.py/',
    external: true,
  },
  {
    slug: 'biocredit',
    title: 'BioCredit',
    category: 'Sistema',
    image: '/images/work/biocredit-dashboard.jpg',
    summary:
      'Plataforma SaaS para casas de crédito: clientes, simulaciones, préstamos, cuotas, cobranzas y reportes normativos.',
    challenge:
      'Las casas de crédito suelen gestionar la cartera en planillas separadas: una para clientes, otra para préstamos, otra para pagos. Eso dificulta calcular la mora, imputar pagos correctamente y generar los reportes que exige la operación. Un error en una cuota se propaga a toda la cartera.',
    solution:
      'Construimos BioCredit con ficha de clientes, validación de RUC y cédula, simulador de crédito con sistemas francés, alemán y directo, cartera de préstamos, cronogramas, imputación de pagos y recibos oficiales. La plataforma incluye caja, informes BCP y PEP, exportaciones SIRO y control de usuarios por rol.',
    result:
      'BioCredit está disponible como SaaS con demostración en vivo. Permite reemplazar las planillas por un flujo único, desde la simulación hasta la cobranza, con trazabilidad de cada movimiento y reportes listos para la gestión diaria.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'PWA', 'BCP / SIRO'],
    link: 'https://credit-demo.bio.com.py/',
    external: true,
  },
  {
    slug: 'bioshop-catalogo',
    title: 'BIOSHOP Catálogo',
    category: 'Web',
    image: '/images/work/bioshop-catalog.jpg',
    summary:
      'Tienda virtual y catálogo e-commerce sincronizado en tiempo real con el inventario y los precios del ERP.',
    challenge:
      'Un comercio que vende por redes sociales necesita mostrar productos actualizados, pero cargar el catálogo a mano genera errores: precios viejos, productos sin stock y consultas que no se convierten. Mantener dos sistemas separados duplica el trabajo.',
    solution:
      'Desarrollamos un catálogo online que se alimenta directamente del ERP. Cuando cambia el stock o el precio, la tienda se actualiza. El comprador puede armar un pedido y enviarlo por WhatsApp o finalizar la compra según la configuración del comercio. El diseño es responsive y está optimizado para cargar rápido en celular.',
    result:
      'El catálogo funciona como una extensión del ERP: una sola carga de datos alimenta la tienda y el sistema de gestión. El comercio gana presencia digital sin sumar una tarea administrativa nueva.',
    tech: ['React', 'E-commerce', 'API ERP', 'Sincronización de stock'],
    link: 'https://bioshop-demo.bio.com.py/catalog',
    external: true,
  },
  {
    slug: 'datos-ruc-py',
    title: 'Datos RUC Py',
    category: 'Herramienta',
    image: '/images/work/3.jpg',
    summary:
      'PWA gratuita para consultar y validar contribuyentes de Paraguay por RUC, razón social o cédula.',
    challenge:
      'Consultar datos de un contribuyente en Paraguay suele implicar navegar por formularios lentos o depender de información desactualizada. Para un comercio que necesita confirmar una razón social antes de facturar, esa fricción consume tiempo y genera errores.',
    solution:
      'Creamos una aplicación web progresiva que consulta la información pública de la DNIT y muestra RUC, razón social, dígito verificador y estado del contribuyente. Incluye búsqueda por razón social o documento, validación automática del DV y una interfaz simple que funciona en celular y escritorio.',
    result:
      'Datos RUC Py está disponible gratis y se usa como herramienta de consulta rápida. Es un ejemplo de cómo una utilidad bien enfocada puede resolver una tarea concreta sin exigir registro ni instalación.',
    tech: ['PWA', 'Next.js', 'API REST', 'DNIT / RUC'],
    link: 'https://datosruc.bio.com.py/',
    external: true,
  },
  {
    slug: 'calcular-btu',
    title: 'Calcular BTU',
    category: 'Herramienta',
    image: '/images/work/2.png',
    summary:
      'Calculadora técnica para dimensionar la capacidad de aire acondicionado de un ambiente.',
    challenge:
      'Elegir un equipo de aire acondicionado por intuición suele terminar en un equipo chico que no enfría o uno grande que consume de más. El cálculo depende de los metros del ambiente, la altura, las personas, las ventanas y las fuentes de calor.',
    solution:
      'Desarrollamos una PWA que calcula la capacidad térmica requerida en BTU/h a partir de los datos del ambiente. La herramienta muestra el resultado y orienta sobre los tipos de equipo disponibles, con una interfaz pensada para técnicos y usuarios finales.',
    result:
      'Calcular BTU está disponible gratis y se usa tanto en presupuestos técnicos como en decisiones domésticas. La aplicación funciona en el navegador, no requiere instalación y mantiene el cálculo accesible desde el celular.',
    tech: ['PWA', 'Next.js', 'Cálculo térmico', 'Responsive'],
    link: 'https://calcularbtu.bio.com.py/',
    external: true,
  },
  {
    slug: 'qr-links',
    title: 'QR & Links',
    category: 'Herramienta',
    image: '/images/work/qr-links.jpg',
    summary:
      'Generador gratuito de enlaces directos de WhatsApp y códigos QR permanentes para URLs y Wi-Fi.',
    challenge:
      'Muchos generadores de QR crean códigos que dependen de un acortador: si el servicio cambia o cierra, el código deja de funcionar. Para un comercio que imprime un QR en un local, eso significa reimprimir todo. Además, los enlaces de WhatsApp suelen armarse mal y pierden el mensaje o el prefijo internacional.',
    solution:
      'Creamos una PWA que genera códigos QR permanentes para URLs y redes Wi-Fi, sin intermediarios ni fecha de caducidad, con descarga en PNG y SVG. También genera enlaces directos wa.me con mensaje y prefijo internacional, listos para usar en campañas o atención al cliente.',
    result:
      'QR & Links está disponible gratis y resuelve una necesidad concreta: un código que sigue funcionando en el tiempo y un enlace de WhatsApp que abre el chat correcto. Es una herramienta simple, sin registro y con resultados descargables.',
    tech: ['PWA', 'QR', 'wa.me', 'PNG / SVG'],
    link: 'https://qr.bio.com.py/',
    external: true,
  },
];

export const getProject = (slug: string): ProjectContent | undefined =>
  projects.find((project) => project.slug === slug);
