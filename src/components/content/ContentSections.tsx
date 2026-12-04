import React from 'react';
import type { ContentSection } from '../../content/types';
import { slugify } from '../../utils/slug';

interface ContentSectionsProps {
  sections: ContentSection[];
  className?: string;
}

export const ContentSections: React.FC<ContentSectionsProps> = ({ sections, className = '' }) => {
  return (
    <div className={`flex flex-col gap-10 ${className}`}>
      {sections.map((section) => (
        <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-28">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-dark dark:text-white mb-4">
            {section.heading}
          </h2>
          <div className="flex flex-col gap-4">
            {section.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm md:text-base text-gray/90 dark:text-slate-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
          {section.bullets && section.bullets.length > 0 && (
            <ul className="mt-5 flex flex-col gap-2.5 list-none p-0 m-0">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm md:text-base text-dark-medium dark:text-slate-300 leading-relaxed"
                >
                  <i className="fas fa-check text-[10px] text-primary bg-primary/10 w-5 h-5 flex items-center justify-center rounded-full shrink-0 mt-1" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
};
