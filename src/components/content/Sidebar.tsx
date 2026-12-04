import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../content/site';
import type { ContentSection } from '../../content/types';
import { slugify } from '../../utils/slug';

export const OnThisPage: React.FC<{ sections: ContentSection[] }> = ({ sections }) => {
  return (
    <nav
      aria-label="En esta página"
      className="rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-5 shadow-xs"
    >
      <h2 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-3">
        En esta página
      </h2>
      <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm">
        {sections.map((section) => (
          <li key={section.heading}>
            <a
              href={`#${slugify(section.heading)}`}
              className="text-gray/85 hover:text-primary dark:text-slate-400 dark:hover:text-white no-underline transition-colors leading-snug block"
            >
              {section.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export const ContactCard: React.FC = () => {
  return (
    <div className="rounded-2xl border border-primary/25 bg-linear-to-br from-primary/10 to-accent/10 dark:from-primary/15 dark:to-accent/10 p-5">
      <h2 className="text-base font-extrabold text-dark dark:text-white mb-2">¿Necesitás ayuda?</h2>
      <p className="text-xs text-gray/90 dark:text-slate-300 leading-relaxed mb-4">
        Contanos qué necesitás y te orientamos sin compromiso. Respondemos consultas de Paraguay y la región.
      </p>
      <Link
        to="/contacto/"
        className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold no-underline transition-colors"
      >
        Escribinos
        <i className="fas fa-arrow-right text-[10px]" />
      </Link>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold no-underline transition-colors"
      >
        <i className="fab fa-whatsapp text-sm" />
        WhatsApp
      </a>
      <p className="mt-3 text-[11px] text-gray/80 dark:text-slate-400 text-center">{site.hours}</p>
    </div>
  );
};

export const RelatedLinks: React.FC<{
  title: string;
  links: Array<{ label: string; to: string }>;
}> = ({ title, links }) => {
  return (
    <div className="rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-5 shadow-xs">
      <h2 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-3">{title}</h2>
      <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="text-gray/85 hover:text-primary dark:text-slate-400 dark:hover:text-white no-underline transition-colors leading-snug block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
