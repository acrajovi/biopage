import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CtaBand } from '../components/content/CtaBand';
import { PageShell } from '../components/content/PageShell';
import { ProjectCard } from '../components/content/Cards';
import { ContactCard, RelatedLinks } from '../components/content/Sidebar';
import { getProject, projects } from '../content/projects';
import { NotFoundPage } from './NotFoundPage';

export const ProjectDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProject(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const blocks = [
    { title: 'El desafío', text: project.challenge, icon: 'fa-circle-exclamation' },
    { title: 'La solución', text: project.solution, icon: 'fa-lightbulb' },
    { title: 'El resultado', text: project.result, icon: 'fa-chart-line' },
  ];

  return (
    <PageShell
      tag={project.category}
      title={project.title}
      intro={project.summary}
      crumbs={[
        { label: 'Proyectos', to: '/proyectos/' },
        { label: project.title },
      ]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-layer-group text-primary" /> {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-code text-primary" /> {project.tech.slice(0, 3).join(' · ')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-location-dot text-primary" /> Paraguay
          </span>
        </>
      }
      sidebar={
        <>
          <div className="rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-5 shadow-xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-3">
              Ficha del proyecto
            </h2>
            <dl className="flex flex-col gap-2.5 text-sm m-0">
              <div className="flex justify-between gap-3">
                <dt className="text-gray dark:text-slate-400">Categoría</dt>
                <dd className="font-semibold text-dark dark:text-slate-200 m-0">{project.category}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-gray dark:text-slate-400">Tecnología</dt>
                <dd className="font-semibold text-dark dark:text-slate-200 m-0 text-right">
                  {project.tech.length} componentes
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-gray dark:text-slate-400">Estado</dt>
                <dd className="font-semibold text-emerald-600 dark:text-emerald-400 m-0">En producción</dd>
              </div>
            </dl>
            <a
              href={project.link}
              target={project.external ? '_blank' : undefined}
              rel={project.external ? 'noopener noreferrer' : undefined}
              className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold no-underline transition-colors"
            >
              Visitar proyecto
              <i className={`fas ${project.external ? 'fa-arrow-up-right-from-square' : 'fa-arrow-right'} text-[10px]`} />
            </a>
          </div>
          <ContactCard />
          <RelatedLinks
            title="Otros proyectos"
            links={related.map((item) => ({
              label: item.title,
              to: `/proyectos/${item.slug}/`,
            }))}
          />
        </>
      }
    >
      <div className="rounded-2xl overflow-hidden border border-slate-200/75 dark:border-white/[0.08] bg-slate-100 dark:bg-slate-800 mb-10">
        <img
          src={project.image}
          alt={`${project.title} - BIO Soluciones Tecnológicas`}
          className="w-full h-auto object-cover"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="flex flex-col gap-8">
        {blocks.map((block) => (
          <section key={block.title}>
            <h2 className="flex items-center gap-2.5 text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
              <i className={`fas ${block.icon} text-primary text-lg`} />
              {block.title}
            </h2>
            <p className="text-sm md:text-base text-gray/90 dark:text-slate-300 leading-relaxed">{block.text}</p>
          </section>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-6">
        <h2 className="text-lg font-extrabold text-dark dark:text-white mb-3">Tecnología utilizada</h2>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs font-semibold text-primary dark:text-indigo-300 bg-primary/10 dark:bg-primary/15 py-1 px-2.5 rounded-lg"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      <CtaBand
        title="¿Tenés un desafío parecido?"
        text="Podemos analizar tu caso y proponerte una solución con alcance, plazos y presupuesto. La primera conversación es sin costo."
        primaryLabel="Contanos tu proyecto"
      />

      <section className="mt-14">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-dark dark:text-white">Más proyectos</h2>
          <Link
            to="/proyectos/"
            className="text-xs font-bold text-primary dark:text-indigo-400 hover:text-primary-dark no-underline"
          >
            Ver todos
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {related.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </div>
      </section>
    </PageShell>
  );
};
