import React from 'react';
import { useParams } from 'react-router-dom';
import { CtaBand } from '../components/content/CtaBand';
import { ContentSections } from '../components/content/ContentSections';
import { FaqList } from '../components/content/FaqList';
import { PageShell } from '../components/content/PageShell';
import { ContactCard, OnThisPage, RelatedLinks } from '../components/content/Sidebar';
import { ServiceCard } from '../components/content/Cards';
import { getService, services } from '../content/services';
import { NotFoundPage } from './NotFoundPage';

export const ServiceDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const service = getService(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <PageShell
      tag="Servicio"
      title={service.title}
      intro={service.intro}
      crumbs={[
        { label: 'Servicios', to: '/servicios/' },
        { label: service.title },
      ]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-location-dot text-primary" /> Paraguay
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-comments text-primary" /> Relevamiento sin costo
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-shield-halved text-primary" /> Garantía post-entrega
          </span>
        </>
      }
      sidebar={
        <>
          <OnThisPage sections={service.sections} />
          <ContactCard />
          <RelatedLinks
            title="Otros servicios"
            links={related.map((item) => ({
              label: item.title,
              to: `/servicios/${item.slug}/`,
            }))}
          />
        </>
      }
    >
      <ContentSections sections={service.sections} />

      <section className="mt-12 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-6 md:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
          Qué gana tu empresa
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
          {service.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-2.5 text-sm text-dark-medium dark:text-slate-300 leading-relaxed"
            >
              <i className="fas fa-check text-[10px] text-primary bg-primary/10 w-5 h-5 flex items-center justify-center rounded-full shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-5">
          Preguntas frecuentes
        </h2>
        <FaqList items={service.faq} />
      </section>

      <CtaBand
        title={`¿Querés avanzar con ${service.title.toLowerCase()}?`}
        text="Escribinos con un breve resumen de tu necesidad y coordinamos una primera conversación para definir alcance y próximos pasos."
      />

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold tracking-tight text-dark dark:text-white mb-5">
          Seguí explorando
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {related.map((item) => (
            <ServiceCard key={item.slug} service={item} />
          ))}
        </div>
      </section>
    </PageShell>
  );
};
