import React from 'react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/content/PageShell';

const links = [
  { label: 'Inicio', to: '/', icon: 'fa-house' },
  { label: 'Servicios', to: '/servicios/', icon: 'fa-layer-group' },
  { label: 'Proyectos', to: '/proyectos/', icon: 'fa-cubes' },
  { label: 'Recursos y guías', to: '/recursos/', icon: 'fa-book-open' },
  { label: 'Preguntas frecuentes', to: '/preguntas-frecuentes/', icon: 'fa-circle-question' },
  { label: 'Contacto', to: '/contacto/', icon: 'fa-envelope' },
];

export const NotFoundPage: React.FC = () => {
  return (
    <PageShell
      tag="404"
      title="No encontramos esta página"
      intro="La dirección que buscás no existe o cambió de lugar. Podés volver al inicio o elegir una de las secciones de abajo."
      crumbs={[{ label: 'Página no encontrada' }]}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="bio-card flex items-center gap-3 p-5 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md no-underline hover:border-primary/45"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <i className={`fas ${link.icon}`} />
            </div>
            <span className="text-sm font-bold text-dark dark:text-white">{link.label}</span>
            <i className="fas fa-arrow-right text-[10px] text-primary ml-auto" />
          </Link>
        ))}
      </div>
    </PageShell>
  );
};
