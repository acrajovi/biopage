import { translations } from '../context/translations';
import { aboutFaq } from './company';
import { allFaqs } from './faq';
import { guides } from './guides';
import { projects } from './projects';
import { services } from './services';
import { site } from './site';
import type { FaqItem } from './types';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  type: 'website' | 'article';
  schema: unknown[];
  noindex?: boolean;
}

const absolute = (path: string): string => `${site.url}${path}`;

const organization = {
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/onlyLogo.png`,
};

const breadcrumbs = (items: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

const faqPage = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

const collectionPage = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name,
  description,
  url: absolute(path),
  isPartOf: {
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
  },
});

const homeFaqs: FaqItem[] = [
  { question: translations.es.faq_q1, answer: translations.es.faq_a1 },
  { question: translations.es.faq_q2, answer: translations.es.faq_a2 },
  { question: translations.es.faq_q3, answer: translations.es.faq_a3 },
  { question: translations.es.faq_q4, answer: translations.es.faq_a4 },
];

const staticRoutes: RouteMeta[] = [
  {
    path: '/',
    title: 'BIO Soluciones Tecnológicas | Software, ERP SIFEN & Web en Paraguay',
    description:
      'ERP SaaS con facturación electrónica SIFEN (BIOSHOP), desarrollo web/móvil y utilidades gratuitas: Datos RUC Py, Calcular BTU y QR & Links.',
    type: 'website',
    schema: [faqPage(homeFaqs)],
  },
  {
    path: '/servicios/',
    title: 'Servicios de software, web y soporte técnico | BIO Paraguay',
    description:
      'Sistemas de gestión, facturación electrónica SIFEN, páginas web, apps móviles, soporte técnico y CCTV para empresas de Paraguay.',
    type: 'website',
    schema: [
      collectionPage(
        'Servicios de BIO Soluciones Tecnológicas',
        'Desarrollo de sistemas, facturación electrónica, páginas web, aplicaciones móviles, soporte técnico y CCTV.',
        '/servicios/',
      ),
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios/' },
      ]),
    ],
  },
  {
    path: '/proyectos/',
    title: 'Proyectos y productos de software de BIO | Paraguay',
    description:
      'BIOSHOP ERP, BioCredit, catálogo e-commerce y herramientas gratuitas: proyectos reales de software desarrollados por BIO en Paraguay.',
    type: 'website',
    schema: [
      collectionPage(
        'Proyectos de BIO Soluciones Tecnológicas',
        'Productos y proyectos de software desarrollados por BIO: BIOSHOP, BioCredit, catálogo online y herramientas gratuitas.',
        '/proyectos/',
      ),
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Proyectos', path: '/proyectos/' },
      ]),
    ],
  },
  {
    path: '/nosotros/',
    title: 'Quiénes somos: equipo de software en Capiatá | BIO Paraguay',
    description:
      'Conocé a BIO Soluciones Tecnológicas: un equipo paraguayo de desarrollo de software, sistemas de gestión, web, SIFEN y soporte técnico.',
    type: 'website',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'Quiénes somos | BIO Soluciones Tecnológicas',
        url: absolute('/nosotros/'),
        about: organization,
        mainEntity: organization,
      },
      faqPage(aboutFaq),
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Nosotros', path: '/nosotros/' },
      ]),
    ],
  },
  {
    path: '/contacto/',
    title: 'Contacto: hablemos de tu proyecto | BIO Soluciones Tecnológicas',
    description:
      'Contactá a BIO en Capiatá, Paraguay. Email, teléfono y WhatsApp para consultas sobre sistemas, facturación SIFEN, web, apps y soporte.',
    type: 'website',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contacto | BIO Soluciones Tecnológicas',
        url: absolute('/contacto/'),
        about: organization,
      },
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Contacto', path: '/contacto/' },
      ]),
    ],
  },
  {
    path: '/preguntas-frecuentes/',
    title: 'Preguntas frecuentes sobre software y SIFEN | BIO Paraguay',
    description:
      'Respuestas sobre desarrollo de software, facturación electrónica SIFEN, páginas web, plazos, presupuestos, soporte y garantía en Paraguay.',
    type: 'website',
    schema: [
      faqPage(allFaqs),
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Preguntas frecuentes', path: '/preguntas-frecuentes/' },
      ]),
    ],
  },
  {
    path: '/recursos/',
    title: 'Recursos y guías sobre software, SIFEN y gestión | BIO',
    description:
      'Guías prácticas sobre facturación electrónica SIFEN, elección de ERP, RUC y dígito verificador, y otros temas de gestión para empresas.',
    type: 'website',
    schema: [
      collectionPage(
        'Recursos y guías de BIO Soluciones Tecnológicas',
        'Guías prácticas sobre SIFEN, ERP, RUC y gestión para empresas paraguayas.',
        '/recursos/',
      ),
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Recursos', path: '/recursos/' },
      ]),
    ],
  },
  {
    path: '/herramientas/',
    title: 'Herramientas gratuitas: RUC, BTU y QR | BIO Paraguay',
    description:
      'Datos RUC Py, Calcular BTU y QR & Links: herramientas web gratuitas de BIO para consultar contribuyentes, dimensionar aires y crear códigos QR.',
    type: 'website',
    schema: [
      collectionPage(
        'Herramientas gratuitas de BIO',
        'Aplicaciones web gratuitas para consultar RUC, calcular BTU y generar códigos QR y enlaces de WhatsApp.',
        '/herramientas/',
      ),
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Herramientas', path: '/herramientas/' },
      ]),
    ],
  },
  {
    path: '/privacidad/',
    title: 'Política de Privacidad | BIO Soluciones Tecnológicas',
    description:
      'Cómo BIO Soluciones Tecnológicas recopila, utiliza y protege los datos de los visitantes de bio.com.py y de sus herramientas gratuitas.',
    type: 'website',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Política de Privacidad',
        url: absolute('/privacidad/'),
      },
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Política de Privacidad', path: '/privacidad/' },
      ]),
    ],
  },
  {
    path: '/terminos/',
    title: 'Términos y Condiciones | BIO Soluciones Tecnológicas',
    description:
      'Condiciones de uso de bio.com.py, sus servicios de desarrollo de software y las herramientas gratuitas de BIO Soluciones Tecnológicas.',
    type: 'website',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Términos y Condiciones',
        url: absolute('/terminos/'),
      },
      breadcrumbs([
        { name: 'Inicio', path: '/' },
        { name: 'Términos y Condiciones', path: '/terminos/' },
      ]),
    ],
  },
];

const serviceRoutes: RouteMeta[] = services.map((service) => ({
  path: `/servicios/${service.slug}/`,
  title: `${service.title} | BIO Soluciones Tecnológicas`,
  description: service.short,
  type: 'website',
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.short,
      url: absolute(`/servicios/${service.slug}/`),
      provider: organization,
      areaServed: {
        '@type': 'Country',
        name: 'Paraguay',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Beneficios',
        itemListElement: service.benefits.map((benefit) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: benefit },
        })),
      },
    },
    faqPage(service.faq),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Servicios', path: '/servicios/' },
      { name: service.title, path: `/servicios/${service.slug}/` },
    ]),
  ],
}));

const projectRoutes: RouteMeta[] = projects.map((project) => ({
  path: `/proyectos/${project.slug}/`,
  title: `${project.title}: proyecto de BIO | Paraguay`,
  description: project.summary,
  type: 'website',
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.summary,
      url: project.external ? project.link : absolute(`/proyectos/${project.slug}/`),
      creator: organization,
      about: project.category,
    },
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Proyectos', path: '/proyectos/' },
      { name: project.title, path: `/proyectos/${project.slug}/` },
    ]),
  ],
}));

const guideRoutes: RouteMeta[] = guides.map((guide) => ({
  path: `/recursos/${guide.slug}/`,
  title: `${guide.title} | Guía BIO`,
  description: guide.description,
  type: 'article',
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      inLanguage: 'es',
      datePublished: guide.updated,
      dateModified: guide.updated,
      mainEntityOfPage: absolute(`/recursos/${guide.slug}/`),
      author: organization,
      publisher: {
        ...organization,
        logo: {
          '@type': 'ImageObject',
          url: `${site.url}/images/onlyLogo.png`,
        },
      },
    },
    faqPage(guide.faq),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Recursos', path: '/recursos/' },
      { name: guide.title, path: `/recursos/${guide.slug}/` },
    ]),
  ],
}));

export const routes: RouteMeta[] = [
  ...staticRoutes,
  ...serviceRoutes,
  ...projectRoutes,
  ...guideRoutes,
];

/**
 * Página 404. No va en el sitemap ni se enlaza desde el menú: se escribe como
 * 404.html y el .htaccess la usa como ErrorDocument.
 */
export const notFoundRoute: RouteMeta = {
  path: '/404',
  title: 'Página no encontrada | BIO',
  description: 'La dirección que buscás no existe o cambió de lugar. Volvé al inicio o elegí una de las secciones del sitio.',
  type: 'website',
  schema: [],
  noindex: true,
};
