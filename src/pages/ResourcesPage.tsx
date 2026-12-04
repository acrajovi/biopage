import React from 'react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/content/CtaBand';
import { PageShell } from '../components/content/PageShell';
import { ContactCard } from '../components/content/Sidebar';
import { guides } from '../content/guides';
import { formatDate } from '../utils/date';

export const ResourcesPage: React.FC = () => {
  return (
    <PageShell
      tag="Recursos"
      title="Guías prácticas sobre software, SIFEN y gestión"
      intro="Escribimos guías para responder las dudas que aparecen antes de implementar un sistema, migrar a facturación electrónica o elegir un ERP. Son gratuitas y no requieren registro."
      crumbs={[{ label: 'Recursos' }]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-book-open text-primary" /> {guides.length} guías
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-clock text-primary" /> Lectura de 7 a 9 minutos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-rotate text-primary" /> Actualizadas en 2026
          </span>
        </>
      }
      sidebar={
        <>
          <ContactCard />
          <div className="rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-5 shadow-xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-3">
              También te puede interesar
            </h2>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm">
              <li>
                <Link to="/servicios/facturacion-electronica-sifen/" className="text-gray/85 hover:text-primary dark:text-slate-400 dark:hover:text-white no-underline transition-colors">
                  Facturación electrónica SIFEN
                </Link>
              </li>
              <li>
                <Link to="/servicios/sistemas-de-gestion/" className="text-gray/85 hover:text-primary dark:text-slate-400 dark:hover:text-white no-underline transition-colors">
                  Sistemas de gestión a medida
                </Link>
              </li>
              <li>
                <Link to="/herramientas/" className="text-gray/85 hover:text-primary dark:text-slate-400 dark:hover:text-white no-underline transition-colors">
                  Herramientas gratuitas
                </Link>
              </li>
            </ul>
          </div>
        </>
      }
    >
      <section>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-6">
          Guías disponibles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              to={`/recursos/${guide.slug}/`}
              className="bio-card group flex flex-col p-6 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/75 dark:border-white/[0.08] hover:border-primary/45 rounded-2xl shadow-sm hover:shadow-xl no-underline"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold text-gray dark:text-slate-400 mb-3">
                <span className="inline-flex items-center gap-1">
                  <i className="fas fa-clock text-primary" /> {guide.readingTime}
                </span>
                <span className="opacity-50">·</span>
                <span>Actualizada el {formatDate(guide.updated)}</span>
              </div>
              <h3 className="text-lg font-bold text-dark dark:text-white mb-2 leading-snug group-hover:text-primary transition-colors">
                {guide.title}
              </h3>
              <p className="text-sm text-gray/85 dark:text-slate-300 leading-relaxed flex-grow">{guide.description}</p>
              <span className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/[0.06] inline-flex items-center gap-1.5 text-primary dark:text-indigo-400 font-bold text-xs">
                Leer guía
                <i className="fas fa-arrow-right text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
          Por qué escribimos estas guías
        </h2>
        <div className="flex flex-col gap-4">
          <p className="text-sm md:text-base text-gray/90 dark:text-slate-300 leading-relaxed">
            La mayoría de las consultas que recibimos no son sobre código: son sobre decisiones. ¿Conviene un ERP o un
            sistema más simple? ¿Qué pasa si se corta internet al facturar? ¿Cómo se valida un RUC? Responder esas
            preguntas antes de empezar ahorra tiempo y evita proyectos mal dimensionados.
          </p>
          <p className="text-sm md:text-base text-gray/90 dark:text-slate-300 leading-relaxed">
            Las guías están escritas en español, con ejemplos del contexto paraguayo y sin promesas exageradas. No
            reemplazan el asesoramiento contable o legal: cuando el tema lo requiere, lo aclaramos. Si querés
            profundizar en tu caso, podés escribirnos.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
          Temas que cubrimos
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none p-0 m-0">
          {[
            'Facturación electrónica y SIFEN.',
            'Elección e implementación de ERP.',
            'RUC, dígito verificador y datos de contribuyentes.',
            'Migración de datos y procesos.',
            'Páginas web, rendimiento y SEO técnico.',
            'Soporte, backups y continuidad operativa.',
          ].map((topic) => (
            <li
              key={topic}
              className="flex items-start gap-2.5 text-sm text-dark-medium dark:text-slate-300 leading-relaxed"
            >
              <i className="fas fa-check text-[10px] text-primary bg-primary/10 w-5 h-5 flex items-center justify-center rounded-full shrink-0 mt-0.5" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="¿Necesitás ayuda con un tema de estos?"
        text="Podemos revisar tu caso y proponerte un plan concreto. No hacemos consultoría genérica: trabajamos sobre procesos y sistemas reales."
        primaryLabel="Consultar mi caso"
      />
    </PageShell>
  );
};
