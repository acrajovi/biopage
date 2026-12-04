import type { GuideContent } from '../types';
import { comoElegirErp } from './como-elegir-un-erp';
import { guiaRucDnit } from './guia-ruc-dnit';
import { queEsSifen } from './que-es-sifen';

export const guides: GuideContent[] = [queEsSifen, comoElegirErp, guiaRucDnit];

export const getGuide = (slug: string): GuideContent | undefined =>
  guides.find((guide) => guide.slug === slug);
