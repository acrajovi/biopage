import React from 'react';
import type { FaqItem } from '../../content/types';

interface FaqListProps {
  items: FaqItem[];
  className?: string;
}

export const FaqList: React.FC<FaqListProps> = ({ items, className = '' }) => {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {items.map((item) => (
        <details
          key={item.question}
          className="group bg-white/80 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/75 dark:border-white/[0.08] rounded-2xl overflow-hidden shadow-xs transition-colors hover:border-primary/35"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 text-sm sm:text-base font-bold text-dark dark:text-white [&::-webkit-details-marker]:hidden">
            <span className="pr-2">{item.question}</span>
            <i className="fas fa-chevron-down text-primary text-xs transition-transform duration-300 shrink-0 group-open:rotate-180" />
          </summary>
          <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm leading-relaxed text-gray/90 dark:text-slate-300">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
};
