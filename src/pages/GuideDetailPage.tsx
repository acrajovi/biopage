import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CtaBand } from '../components/content/CtaBand';
import { ContentSections } from '../components/content/ContentSections';
import { FaqList } from '../components/content/FaqList';
import { PageShell } from '../components/content/PageShell';
import { ContactCard, OnThisPage, RelatedLinks } from '../components/content/Sidebar';
import { getGuide, guides } from '../content/guides';
import { formatDate } from '../utils/date';
import { NotFoundPage } from './NotFoundPage';

export const GuideDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const guide = getGuide(slug);

  if (!guide) {
    return <NotFoundPage />;
  }

  const related = guides.filter((item) => item.slug !== guide.slug);

  return (
    <PageShell
      tag="Guía"
      title={guide.title}
      intro={guide.description}
      crumbs={[
        { label: 'Recursos', to: '/recursos/' },
        { label: guide.title },
      ]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-clock text-primary" /> {guide.readingTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-calendar text-primary" /> Actualizada el {formatDate(guide.updated)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-user text-primary" /> Equipo BIO
          </span>
        </>
      }
      sidebar={
        <>
          <OnThisPage sections={guide.sections} />
          <ContactCard />
          <RelatedLinks
            title="Otras guías"
            links={related.map((item) => ({
              label: item.title,
              to: `/recursos/${item.slug}/`,
            }))}
          />
        </>
      }
    >
      <article>
        <ContentSections sections={guide.sections} />

        <section className="mt-12">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-5">
            Preguntas frecuentes
          </h2>
          <FaqList items={guide.faq} />
        </section>

        <div className="mt-8 p-5 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md">
          <p className="text-xs text-gray/85 dark:text-slate-400 leading-relaxed m-0">
            <strong>Nota:</strong> esta guía es informativa y no reemplaza el asesoramiento contable, legal o técnico
            para tu caso particular. Si necesitás implementar alguno de estos temas, podés contactarnos.
          </p>
        </div>
      </article>

      <CtaBand
        title="¿Querés implementar esto en tu empresa?"
        text="Te ayudamos a pasar de la guía a la práctica: relevamiento, alcance, implementación y capacitación."
        primaryLabel="Hablar con un especialista"
      />

      <section className="mt-14">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-dark dark:text-white">Seguí leyendo</h2>
          <Link
            to="/recursos/"
            className="text-xs font-bold text-primary dark:text-indigo-400 hover:text-primary-dark no-underline"
          >
            Ver todas las guías
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {related.map((item) => (
            <Link
              key={item.slug}
              to={`/recursos/${item.slug}/`}
              className="bio-card group flex flex-col p-5 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/75 dark:border-white/[0.08] hover:border-primary/45 rounded-2xl shadow-sm no-underline"
            >
              <span className="text-[11px] font-semibold text-gray dark:text-slate-400 mb-2">
                {item.readingTime}
              </span>
              <h3 className="text-base font-bold text-dark dark:text-white mb-2 leading-snug group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-gray/85 dark:text-slate-300 leading-relaxed">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
};
