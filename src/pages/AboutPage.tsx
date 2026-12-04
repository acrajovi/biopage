import React from 'react';
import { CtaBand } from '../components/content/CtaBand';
import { ContentSections } from '../components/content/ContentSections';
import { FaqList } from '../components/content/FaqList';
import { PageShell } from '../components/content/PageShell';
import { ContactCard, OnThisPage, RelatedLinks } from '../components/content/Sidebar';
import { aboutFaq, aboutIntro, aboutSections, aboutValues } from '../content/company';

const stats = [
  { value: '6', label: 'líneas de servicio' },
  { value: '3', label: 'productos SaaS' },
  { value: '3', label: 'herramientas gratuitas' },
  { value: '24/7', label: 'urgencias críticas' },
];

export const AboutPage: React.FC = () => {
  return (
    <PageShell
      tag="Nosotros"
      title="Un equipo paraguayo que construye software para problemas reales"
      intro={aboutIntro}
      crumbs={[{ label: 'Nosotros' }]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-location-dot text-primary" /> Capiatá, Paraguay
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-code text-primary" /> Desarrollo y soporte
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-handshake text-primary" /> Trato directo
          </span>
        </>
      }
      sidebar={
        <>
          <OnThisPage sections={aboutSections} />
          <ContactCard />
          <RelatedLinks
            title="Conocé más"
            links={[
              { label: 'Servicios', to: '/servicios/' },
              { label: 'Proyectos', to: '/proyectos/' },
              { label: 'Recursos y guías', to: '/recursos/' },
              { label: 'Preguntas frecuentes', to: '/preguntas-frecuentes/' },
            ]}
          />
        </>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md text-center"
          >
            <div className="text-2xl md:text-3xl font-extrabold text-primary dark:text-indigo-400">{stat.value}</div>
            <div className="text-[11px] md:text-xs font-semibold text-gray dark:text-slate-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <ContentSections sections={aboutSections} />

      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-6">
          Lo que nos guía
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {aboutValues.map((value) => (
            <div
              key={value.title}
              className="p-5 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                <i className={`fas ${value.icon}`} />
              </div>
              <h3 className="text-sm font-bold text-dark dark:text-white mb-1.5">{value.title}</h3>
              <p className="text-xs text-gray/85 dark:text-slate-300 leading-relaxed">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-5">
          Preguntas sobre nosotros
        </h2>
        <FaqList items={aboutFaq} />
      </section>

      <CtaBand
        title="¿Querés conocernos mejor?"
        text="Escribinos y coordinamos una conversación para entender tu proyecto. Sin formularios eternos ni respuestas automáticas."
        primaryLabel="Hablar con BIO"
      />
    </PageShell>
  );
};
