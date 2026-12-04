import React from 'react';
import { Link } from 'react-router-dom';
import type { ProjectContent, ServiceContent } from '../../content/types';

export const ServiceCard: React.FC<{ service: ServiceContent }> = ({ service }) => {
  return (
    <Link
      to={`/servicios/${service.slug}/`}
      className="bio-card group h-full flex flex-col p-6 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/75 dark:border-white/[0.08] hover:border-primary/45 rounded-2xl shadow-sm hover:shadow-xl no-underline"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary text-lg mb-4">
        <i className={`fas ${service.icon}`} />
      </div>
      <h3 className="text-lg font-bold text-dark dark:text-white mb-2 leading-snug group-hover:text-primary transition-colors">
        {service.title}
      </h3>
      <p className="text-sm text-gray/85 dark:text-slate-300 leading-relaxed flex-grow">{service.short}</p>
      <span className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/[0.06] inline-flex items-center gap-1.5 text-primary dark:text-indigo-400 font-bold text-xs">
        Ver servicio
        <i className="fas fa-arrow-right text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
};

export const ProjectCard: React.FC<{ project: ProjectContent }> = ({ project }) => {
  return (
    <Link
      to={`/proyectos/${project.slug}/`}
      className="bio-card group h-full flex flex-col bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/70 dark:border-white/[0.08] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/45 no-underline"
    >
      <div className="relative overflow-hidden aspect-16/10 bg-slate-100 dark:bg-slate-800">
        <img
          src={project.image}
          alt={`${project.title} - BIO Soluciones Tecnológicas`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md border shadow-xs bg-slate-900/75 text-white border-white/20">
          {project.category}
        </span>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-dark dark:text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray/85 dark:text-slate-300 leading-relaxed mb-4 flex-grow">{project.summary}</p>
        <span className="inline-flex items-center gap-1.5 text-primary dark:text-indigo-400 font-bold text-xs">
          Ver caso
          <i className="fas fa-arrow-right text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};
