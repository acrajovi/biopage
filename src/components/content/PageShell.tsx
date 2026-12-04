import React from 'react';
import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  to?: string;
}

interface PageShellProps {
  tag: string;
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  meta?: React.ReactNode;
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  wide?: boolean;
}

export const PageShell: React.FC<PageShellProps> = ({
  tag,
  title,
  intro,
  crumbs,
  meta,
  sidebar,
  children,
  wide = false,
}) => {
  return (
    <div className="pt-28 md:pt-32 pb-20 px-5 md:px-8 min-h-screen">
      <div className={`${wide ? 'max-w-7xl' : 'max-w-6xl'} mx-auto`}>
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-gray dark:text-slate-400 list-none p-0 m-0">
              <li>
                <Link to="/" className="hover:text-primary dark:hover:text-white no-underline transition-colors">
                  Inicio
                </Link>
              </li>
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  <i className="fas fa-chevron-right text-[8px] opacity-50" aria-hidden="true" />
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="hover:text-primary dark:hover:text-white no-underline transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-dark/70 dark:text-slate-300">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <header className="max-w-4xl mb-10 md:mb-14">
          <span className="inline-block py-1.5 px-4 rounded-full text-xs font-bold border border-primary/20 bg-primary/10 text-primary uppercase tracking-wider mb-4">
            {tag}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-dark dark:text-white mb-4">
            {title}
          </h1>
          {intro && (
            <p className="text-base md:text-lg text-gray/90 dark:text-slate-300 leading-relaxed">{intro}</p>
          )}
          {meta && (
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-gray dark:text-slate-400">
              {meta}
            </div>
          )}
        </header>

        {sidebar ? (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-12 items-start">
            <div className="min-w-0">{children}</div>
            <aside className="lg:sticky lg:top-28 flex flex-col gap-5">{sidebar}</aside>
          </div>
        ) : (
          <div className="min-w-0">{children}</div>
        )}
      </div>
    </div>
  );
};
