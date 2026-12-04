import React from 'react';
import { CtaBand } from '../components/content/CtaBand';
import { FaqList } from '../components/content/FaqList';
import { PageShell } from '../components/content/PageShell';
import { ContactCard, RelatedLinks } from '../components/content/Sidebar';
import { faqGroups } from '../content/faq';
import { slugify } from '../utils/slug';

export const FaqPage: React.FC = () => {
  return (
    <PageShell
      tag="Preguntas frecuentes"
      title="Preguntas frecuentes sobre software, SIFEN y soporte"
      intro="Reunimos las dudas que aparecen antes de empezar un proyecto: alcance, presupuestos, plazos, facturación electrónica, páginas web y soporte. Si tu pregunta no está, escribinos."
      crumbs={[{ label: 'Preguntas frecuentes' }]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-circle-question text-primary" /> {faqGroups.reduce((total, group) => total + group.items.length, 0)} respuestas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-layer-group text-primary" /> {faqGroups.length} categorías
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-rotate text-primary" /> Actualizado en 2026
          </span>
        </>
      }
      sidebar={
        <>
          <nav
            aria-label="Categorías de preguntas"
            className="rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-5 shadow-xs"
          >
            <h2 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-3">Categorías</h2>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm">
              {faqGroups.map((group) => (
                <li key={group.title}>
                  <a
                    href={`#${slugify(group.title)}`}
                    className="text-gray/85 hover:text-primary dark:text-slate-400 dark:hover:text-white no-underline transition-colors leading-snug block"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ContactCard />
          <RelatedLinks
            title="Enlaces útiles"
            links={[
              { label: 'Servicios', to: '/servicios/' },
              { label: 'Proyectos', to: '/proyectos/' },
              { label: 'Recursos y guías', to: '/recursos/' },
              { label: 'Herramientas gratuitas', to: '/herramientas/' },
            ]}
          />
        </>
      }
    >
      <div className="flex flex-col gap-12">
        {faqGroups.map((group) => (
          <section key={group.title} id={slugify(group.title)} className="scroll-mt-28">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-2">
              {group.title}
            </h2>
            <p className="text-sm text-gray/85 dark:text-slate-400 leading-relaxed mb-5">{group.description}</p>
            <FaqList items={group.items} />
          </section>
        ))}
      </div>

      <CtaBand
        title="¿Tu pregunta no está en la lista?"
        text="Escribinos con tu caso concreto y te respondemos sin compromiso. También podemos agendar una llamada breve."
        primaryLabel="Hacer una consulta"
      />
    </PageShell>
  );
};
