import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { guides } from '../content/guides';
import { services } from '../content/services';
import { site } from '../content/site';
import { tools } from '../content/tools';

const linkClass =
  'text-gray/85 hover:text-primary dark:text-slate-400 dark:hover:text-white no-underline transition-colors';
const headingClass = 'text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-1';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: t('nav_home'), to: '/' },
    { label: t('nav_about'), to: '/nosotros/' },
    { label: t('nav_services'), to: '/servicios/' },
    { label: t('nav_portfolio'), to: '/proyectos/' },
    { label: t('nav_resources'), to: '/recursos/' },
    { label: t('nav_faq'), to: '/preguntas-frecuentes/' },
    { label: t('nav_contact'), to: '/contacto/' },
  ];

  return (
    <footer className="footer py-12 px-6 md:px-12 bg-white/90 dark:bg-[#060913]/95 backdrop-blur-md border-t border-slate-200/60 dark:border-white/[0.08] relative z-10">
      <div className="container max-w-7xl mx-auto">
        <div className="footer-content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-3.5 max-md:items-center max-md:text-center">
            <Link to="/#home" className="flex items-center gap-2.5 no-underline">
              <img src="/images/onlyLogo.png" alt="BIO Soluciones Tecnológicas" className="w-8 h-8 object-contain" />
              <span className="text-lg font-extrabold tracking-tight bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                BIO
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-gray/85 dark:text-slate-400 max-w-sm m-0 leading-relaxed">
              {t('footer_desc')}
            </p>
            <div className="flex flex-col gap-1 text-xs text-gray/85 dark:text-slate-400">
              <a href={`mailto:${site.email}`} className="hover:text-primary no-underline transition-colors">
                {site.email}
              </a>
              <a href={site.phoneHref} className="hover:text-primary no-underline transition-colors">
                {site.phone}
              </a>
              <span>{site.address}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-3 max-md:items-center max-md:text-center">
            <h4 className={headingClass}>{t('footer_links')}</h4>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-3 max-md:items-center max-md:text-center">
            <h4 className={headingClass}>{t('footer_services')}</h4>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm font-medium">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={`/servicios/${service.slug}/`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div className="flex flex-col gap-3 max-md:items-center max-md:text-center">
            <h4 className={headingClass}>Guías</h4>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm font-medium">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link to={`/recursos/${guide.slug}/`} className={linkClass}>
                    {guide.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/recursos/" className="text-primary dark:text-indigo-400 hover:text-primary-dark font-semibold no-underline transition-colors">
                  Ver todas las guías
                </Link>
              </li>
            </ul>
          </div>

          {/* Free Apps */}
          <div className="flex flex-col gap-3 max-md:items-center max-md:text-center">
            <h4 className={headingClass}>
              {t('nav_tools')} ({t('apps_section_free')})
            </h4>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 text-sm font-medium">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} inline-flex items-center gap-1.5`}
                  >
                    <i className={`fas ${tool.icon} text-xs text-primary`} /> {tool.title}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/herramientas/" className="text-primary dark:text-indigo-400 hover:text-primary-dark font-semibold no-underline transition-colors">
                  Ver todas las herramientas
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom border-t border-slate-200/60 dark:border-white/[0.06] pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs text-gray dark:text-slate-400 m-0">
            &copy; {currentYear} {t('footer_rights')}
          </p>
          <div className="flex gap-4 text-xs">
            <Link to="/privacidad/" className={linkClass}>
              Política de Privacidad
            </Link>
            <Link to="/terminos/" className={linkClass}>
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
