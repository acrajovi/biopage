import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../content/site';

interface CtaBandProps {
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export const CtaBand: React.FC<CtaBandProps> = ({
  title = '¿Tenés un proyecto en mente?',
  text = 'Contanos qué necesitás y te respondemos con una propuesta clara: alcance, plazos y próximos pasos. La primera conversación no tiene costo.',
  primaryLabel = 'Hablemos de tu proyecto',
  primaryTo = '/contacto/',
}) => {
  return (
    <section className="mt-14 rounded-3xl border border-primary/20 bg-linear-to-br from-primary/10 via-white/70 to-accent/10 dark:from-primary/15 dark:via-slate-900/70 dark:to-accent/10 p-7 md:p-10">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-2">
            {title}
          </h2>
          <p className="text-sm md:text-base text-gray/90 dark:text-slate-300 leading-relaxed">{text}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            to={primaryTo}
            className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-bold no-underline shadow-lg shadow-primary/20 transition-colors"
          >
            {primaryLabel}
            <i className="fas fa-arrow-right text-xs" />
          </Link>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold no-underline shadow-lg shadow-emerald-500/20 transition-colors"
          >
            <i className="fab fa-whatsapp text-base" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
