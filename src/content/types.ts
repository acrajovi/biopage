export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceContent {
  slug: string;
  icon: string;
  title: string;
  short: string;
  intro: string;
  sections: ContentSection[];
  benefits: string[];
  faq: FaqItem[];
}

export interface ProjectContent {
  slug: string;
  title: string;
  category: 'Sistema' | 'Web' | 'Herramienta';
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  tech: string[];
  link: string;
  external: boolean;
}

export interface GuideContent {
  slug: string;
  title: string;
  description: string;
  readingTime: string;
  updated: string;
  sections: ContentSection[];
  faq: FaqItem[];
}

export interface ToolContent {
  slug: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  useCases: string[];
  features: string[];
  steps: string[];
  link: string;
}
