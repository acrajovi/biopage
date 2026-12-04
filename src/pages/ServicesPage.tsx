import React from 'react';
import { CtaBand } from '../components/content/CtaBand';
import { PageShell } from '../components/content/PageShell';
import { ServiceCard } from '../components/content/Cards';
import { services } from '../content/services';
import type { ContentSection } from '../content/types';

const processSteps = [
  {
    icon: 'fa-magnifying-glass',
    title: 'Relevamiento',
    text: 'Entendemos el proceso, los usuarios y los datos antes de proponer una solución.',
  },
  {
    icon: 'fa-pen-ruler',
    title: 'Diseño',
    text: 'Prototipamos las pantallas y los flujos clave para validar antes de programar.',
  },
  {
    icon: 'fa-code',
    title: 'Desarrollo',
    text: 'Construimos por etapas, con entregas parciales y pruebas con usuarios reales.',
  },
  {
    icon: 'fa-rocket',
    title: 'Puesta en marcha',
    text: 'Migramos datos, capacitamos al equipo y acompañamos el arranque en producción.',
  },
];

const serviceIndexSections: ContentSection[] = [
  {
    heading: 'Un servicio para cada etapa de tu negocio',
    paragraphs: [
      'No todas las empresas necesitan lo mismo al mismo tiempo. Una pyme que trabaja con planillas puede empezar por un sistema de ventas y stock; un comercio que ya vende por redes sociales puede necesitar primero una tienda online; una empresa con varias sucursales puede requerir un ERP completo con facturación electrónica.',
      'Por eso organizamos los servicios por necesidad y no por tecnología. Si no sabés por dónde empezar, podemos hacer un diagnóstico breve y proponerte un orden de prioridades. No se trata de vender el proyecto más grande, sino el que resuelve el problema actual.',
    ],
    bullets: [
      'Sistemas de gestión para ordenar ventas, stock, compras y caja.',
      'Facturación electrónica SIFEN integrada a la operación.',
      'Páginas web y tiendas online que generan consultas y ventas.',
      'Aplicaciones móviles y PWA para trabajo de campo.',
      'Soporte técnico, mantenimiento y monitoreo.',
      'CCTV y videovigilancia para casas y comercios.',
    ],
  },
  {
    heading: 'Cómo elegimos la tecnología',
    paragraphs: [
      'La tecnología se elige después de entender el problema. Para la mayoría de los proyectos usamos React en la interfaz, Node.js en el backend y PostgreSQL como base de datos. Son herramientas maduras, con comunidad amplia y buen soporte a largo plazo.',
      'Si el proyecto necesita una app móvil, evaluamos si alcanza con una PWA o si hace falta una app híbrida o nativa. Si ya existe un sistema, revisamos si conviene integrarlo antes que reemplazarlo. La decisión se documenta y se explica en lenguaje simple.',
    ],
  },
  {
    heading: 'Qué incluye trabajar con BIO',
    paragraphs: [
      'Cada proyecto tiene un alcance escrito, un plan de entregas y un responsable técnico. El cliente sabe qué se va a construir, cuándo y con qué criterios se acepta. Después del lanzamiento, hay un período de garantía y la posibilidad de contratar soporte.',
    ],
    bullets: [
      'Documento de alcance antes de empezar.',
      'Entregas por etapas y ambiente de pruebas.',
      'Migración de datos y capacitación.',
      'Código y datos a nombre del cliente.',
      'Garantía sobre defectos del desarrollo.',
      'Planes de soporte y mantenimiento opcionales.',
    ],
  },
];

export const ServicesPage: React.FC = () => {
  return (
    <PageShell
      tag="Servicios"
      title="Desarrollo de software, web y soporte técnico en Paraguay"
      intro="Sistemas de gestión, facturación electrónica SIFEN, páginas web, aplicaciones móviles, soporte técnico y CCTV. Soluciones pensadas para la operación real de empresas paraguayas."
      crumbs={[{ label: 'Servicios' }]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-layer-group text-primary" /> 6 líneas de servicio
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-location-dot text-primary" /> Capiatá, Paraguay
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-headset text-primary" /> Soporte post-lanzamiento
          </span>
        </>
      }
    >
      <section>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-6">
          Servicios de BIO
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-6">
          Cómo trabajamos
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="p-5 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-extrabold">
                  {index + 1}
                </span>
                <i className={`fas ${step.icon} text-primary text-sm`} />
              </div>
              <h3 className="text-sm font-bold text-dark dark:text-white mb-1.5">{step.title}</h3>
              <p className="text-xs text-gray/85 dark:text-slate-300 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        {serviceIndexSections.map((section) => (
          <div key={section.heading} className="mb-10 last:mb-0">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
              {section.heading}
            </h2>
            <div className="flex flex-col gap-4">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-sm md:text-base text-gray/90 dark:text-slate-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none p-0 m-0">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-dark-medium dark:text-slate-300 leading-relaxed"
                  >
                    <i className="fas fa-check text-[10px] text-primary bg-primary/10 w-5 h-5 flex items-center justify-center rounded-full shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <CtaBand
        title="¿No sabés qué servicio necesitás?"
        text="Contanos cómo trabaja tu empresa hoy y te ayudamos a identificar el primer paso. Sin compromiso y sin vueltas."
        primaryLabel="Pedir orientación"
      />
    </PageShell>
  );
};
