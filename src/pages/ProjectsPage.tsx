import React from 'react';
import { CtaBand } from '../components/content/CtaBand';
import { PageShell } from '../components/content/PageShell';
import { ProjectCard } from '../components/content/Cards';
import { projects } from '../content/projects';
import type { ContentSection } from '../content/types';

const projectSections: ContentSection[] = [
  {
    heading: 'Qué vas a encontrar en esta página',
    paragraphs: [
      'Cada proyecto se presenta con el problema que había, la solución que construimos y el resultado concreto. No mostramos solo una captura linda: explicamos el contexto, las decisiones técnicas y el impacto en la operación del cliente.',
      'Algunos proyectos son productos propios que comercializamos como SaaS; otros son herramientas gratuitas que usamos para resolver necesidades concretas. En todos los casos podés ver el producto funcionando y entender qué hay detrás.',
    ],
  },
  {
    heading: 'Productos propios y soluciones a medida',
    paragraphs: [
      'BIOSHOP es nuestro ERP SaaS para pymes: ventas, inventario, compras, caja, facturación electrónica y tienda online. BioCredit es una plataforma para casas de crédito con simulación, cartera, cobranzas y reportes. Ambos productos nacieron de necesidades reales y se mejoran con el uso.',
      'Las herramientas gratuitas (Datos RUC Py, Calcular BTU y QR & Links) son aplicaciones web progresivas que resuelven tareas puntuales sin registro ni instalación. Nos sirven para mostrar lo que hacemos y para aportar valor a la comunidad.',
    ],
  },
  {
    heading: 'Cómo documentamos un proyecto',
    paragraphs: [
      'Antes de escribir código definimos el alcance, los usuarios y los criterios de aceptación. Durante el desarrollo mantenemos entregas parciales y un ambiente de pruebas. Al cerrar, documentamos la arquitectura, la configuración y los procedimientos de soporte.',
      'Ese mismo orden es el que vas a ver en cada caso: desafío, solución, resultado y tecnología utilizada. Si querés profundizar en alguno, podés abrir la página del proyecto o escribirnos.',
    ],
  },
];

export const ProjectsPage: React.FC = () => {
  return (
    <PageShell
      tag="Proyectos"
      title="Proyectos y productos de software desarrollados en Paraguay"
      intro="Sistemas de gestión, plataformas SaaS, tiendas online y herramientas gratuitas. Casos reales con el problema, la solución y el resultado."
      crumbs={[{ label: 'Proyectos' }]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-cubes text-primary" /> {projects.length} proyectos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-code text-primary" /> React, Node.js y PostgreSQL
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-location-dot text-primary" /> Paraguay
          </span>
        </>
      }
    >
      <section>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-6">
          Casos y productos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        {projectSections.map((section) => (
          <div key={section.heading} className="mb-10 last:mb-0">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
              {section.heading}
            </h2>
            <div className="flex flex-col gap-4">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-sm md:text-base text-gray/90 dark:text-slate-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </section>

      <CtaBand
        title="¿Querés un proyecto similar?"
        text="Contanos qué necesita tu empresa y te proponemos un alcance realista, con etapas y entregables claros."
      />
    </PageShell>
  );
};
