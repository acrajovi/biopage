import React from 'react';
import { CtaBand } from '../components/content/CtaBand';
import { PageShell } from '../components/content/PageShell';
import { ContactCard, RelatedLinks } from '../components/content/Sidebar';
import { tools } from '../content/tools';
import type { ContentSection } from '../content/types';

const toolSections: ContentSection[] = [
  {
    heading: 'Por qué son gratuitas',
    paragraphs: [
      'Las herramientas gratuitas son parte de nuestra forma de trabajar: resolvemos problemas concretos y mostramos cómo pensamos un producto. No tienen costo, no requieren registro y no están atadas a un plan de pago.',
      'Algunas nacieron de una necesidad interna y otras de consultas de clientes. Datos RUC Py, por ejemplo, surgió de la fricción de consultar contribuyentes para facturar. Calcular BTU, de la necesidad de dimensionar equipos sin adivinar. QR & Links, de los códigos QR que dejaban de funcionar cuando el acortador desaparecía.',
    ],
  },
  {
    heading: 'Cómo las mantenemos',
    paragraphs: [
      'Las herramientas se actualizan cuando cambia una fuente de datos, una API o una norma. También revisamos el rendimiento y corregimos errores reportados por los usuarios. Si encontrás un problema, podés escribirnos y lo revisamos.',
      'No vendemos datos ni mostramos publicidad invasiva. El objetivo es que la herramienta sea útil y rápida, y que puedas usarla desde el celular sin instalar nada.',
    ],
  },
  {
    heading: '¿Necesitás una herramienta similar?',
    paragraphs: [
      'Si tu empresa necesita una calculadora, un validador, un portal de consultas o una utilidad interna, podemos desarrollarla. Muchas veces empieza como una herramienta simple y termina integrada a un sistema más grande.',
      'También podemos integrar estas utilidades en tu sitio web o en tu proceso de atención al cliente. Contanos qué necesitás y evaluamos la mejor forma de hacerlo.',
    ],
  },
];

export const ToolsPage: React.FC = () => {
  return (
    <PageShell
      tag="Herramientas"
      title="Herramientas gratuitas para empresas y personas"
      intro="Aplicaciones web gratuitas que resuelven tareas concretas: consultar un RUC, calcular la capacidad de un aire acondicionado o generar códigos QR permanentes. Sin registro y sin instalar nada."
      crumbs={[{ label: 'Herramientas' }]}
      meta={
        <>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-gift text-primary" /> 100% gratuitas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-mobile-screen text-primary" /> Funcionan en celular
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-user-slash text-primary" /> Sin registro
          </span>
        </>
      }
      sidebar={
        <>
          <ContactCard />
          <RelatedLinks
            title="También te puede interesar"
            links={[
              { label: 'Proyectos', to: '/proyectos/' },
              { label: 'Servicios', to: '/servicios/' },
              { label: 'Recursos y guías', to: '/recursos/' },
            ]}
          />
        </>
      }
    >
      <div className="flex flex-col gap-8">
        {tools.map((tool) => (
          <section
            key={tool.slug}
            id={tool.slug}
            className="scroll-mt-28 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md p-6 md:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-lg shrink-0">
                <i className={`fas ${tool.icon}`} />
              </div>
              <div className="min-w-0 flex-grow">
                <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-dark dark:text-white mb-1">
                  {tool.title}
                </h2>
                <p className="text-xs font-semibold text-primary dark:text-indigo-400">{tool.subtitle}</p>
              </div>
              <a
                href={tool.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold no-underline transition-colors shrink-0"
              >
                Abrir herramienta
                <i className="fas fa-arrow-up-right-from-square text-[10px]" />
              </a>
            </div>

            <p className="text-sm text-gray/90 dark:text-slate-300 leading-relaxed mb-5">{tool.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-2.5">
                  Para qué sirve
                </h3>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  {tool.useCases.map((useCase) => (
                    <li key={useCase} className="flex items-start gap-2 text-xs text-gray/85 dark:text-slate-300 leading-relaxed">
                      <i className="fas fa-check text-[9px] text-primary mt-1 shrink-0" />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-2.5">
                  Funciones
                </h3>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  {tool.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-gray/85 dark:text-slate-300 leading-relaxed">
                      <i className="fas fa-check text-[9px] text-primary mt-1 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-dark dark:text-white mb-2.5">
                  Cómo se usa
                </h3>
                <ol className="flex flex-col gap-2 list-none p-0 m-0">
                  {tool.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-2 text-xs text-gray/85 dark:text-slate-300 leading-relaxed">
                      <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14">
        {toolSections.map((section) => (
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
        title="¿Querés una herramienta para tu empresa?"
        text="Desarrollamos calculadoras, validadores, portales de consulta y utilidades internas. Contanos qué necesitás."
        primaryLabel="Proponer una herramienta"
      />
    </PageShell>
  );
};
