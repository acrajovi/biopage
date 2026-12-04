import React from 'react';
import { Contact } from '../components/Contact';
import { PageShell } from '../components/content/PageShell';
import { site } from '../content/site';

const topics = [
  {
    icon: 'fa-rocket',
    title: 'Un proyecto nuevo',
    text: 'Sistema de gestión, página web, tienda online, app o instalación de CCTV. Contanos el objetivo y el contexto.',
  },
  {
    icon: 'fa-screwdriver-wrench',
    title: 'Un sistema en marcha',
    text: 'Necesitás una mejora, una integración con SIFEN o resolver un problema de rendimiento en un sistema existente.',
  },
  {
    icon: 'fa-headset',
    title: 'Soporte o mantenimiento',
    text: 'Buscás un equipo de respaldo para monitoreo, backups, actualizaciones o atención de incidentes.',
  },
];

const steps = [
  'Nos escribís por el formulario, email o WhatsApp con un resumen de tu necesidad.',
  'Coordinamos una llamada breve para entender el contexto y responder tus dudas.',
  'Si hay encaje, preparamos un documento de alcance con etapas y presupuesto.',
  'Definimos fechas, formas de pago y arrancamos con el relevamiento.',
];

const checklist = [
  'Qué problema o proceso querés resolver.',
  'Quiénes van a usar la solución y cuántos usuarios son.',
  'Si ya tenés un sistema, planillas o datos que haya que migrar.',
  'Qué plazo manejás y si hay una fecha límite.',
  'Un rango de presupuesto, si ya lo tenés definido.',
  'La mejor forma de contactarte y el horario.',
];

export const ContactPage: React.FC = () => {
  return (
    <PageShell
      tag="Contacto"
      title="Hablemos de tu proyecto"
      intro="Contanos qué necesitás y te respondemos con claridad: si podemos ayudarte, cómo lo haríamos y qué necesitás para empezar. La primera conversación no tiene costo."
      crumbs={[{ label: 'Contacto' }]}
      meta={
        <>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-primary no-underline transition-colors">
            <i className="fas fa-envelope text-primary" /> {site.email}
          </a>
          <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-primary no-underline transition-colors">
            <i className="fas fa-phone text-primary" /> {site.phone}
          </a>
          <span className="inline-flex items-center gap-1.5">
            <i className="fas fa-location-dot text-primary" /> {site.address}
          </span>
        </>
      }
    >
      <section>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-6">
          ¿En qué podemos ayudarte?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <div
              key={topic.title}
              className="p-5 rounded-2xl border border-slate-200/75 dark:border-white/[0.08] bg-white/80 dark:bg-slate-900/60 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                <i className={`fas ${topic.icon}`} />
              </div>
              <h3 className="text-sm font-bold text-dark dark:text-white mb-1.5">{topic.title}</h3>
              <p className="text-xs text-gray/85 dark:text-slate-300 leading-relaxed">{topic.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
            Qué incluir en tu mensaje
          </h2>
          <p className="text-sm text-gray/90 dark:text-slate-300 leading-relaxed mb-4">
            No necesitás un documento formal. Con estos datos podemos darte una primera respuesta útil y no hacerte
            perder tiempo con preguntas innecesarias.
          </p>
          <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
            {checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-dark-medium dark:text-slate-300 leading-relaxed"
              >
                <i className="fas fa-check text-[10px] text-primary bg-primary/10 w-5 h-5 flex items-center justify-center rounded-full shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
            Cómo sigue el proceso
          </h2>
          <ol className="flex flex-col gap-4 list-none p-0 m-0">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-extrabold shrink-0">
                  {index + 1}
                </span>
                <span className="text-sm text-dark-medium dark:text-slate-300 leading-relaxed pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/10">
            <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed m-0">
              <strong>Urgencias:</strong> si tenés un sistema caído o un incidente crítico, escribinos por WhatsApp
              con el asunto “URGENTE” para priorizar la respuesta.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-14">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-2">
          Formulario de contacto
        </h2>
        <p className="text-sm text-gray/90 dark:text-slate-300 leading-relaxed mb-2">
          Completá tus datos y contanos brevemente qué necesitás. Respondemos en horario laboral; las urgencias se
          atienden por WhatsApp.
        </p>
      </div>

      <Contact showHeader={false} />
    </PageShell>
  );
};
