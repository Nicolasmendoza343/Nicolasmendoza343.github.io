import type { Text } from '../../lib/i18n';

export type Widget = 'risk-lab' | 'metrics' | 'reconcile' | 'arch-data' | 'arch-ml' | 'arch-infra';
export interface Section { title: Text; body?: Text[]; list?: Text[]; widget?: Widget }
export interface Project {
  slug: string;
  name: Text;
  tagline: Text;
  summary: Text;
  note: Text;
  stack: string[];
  links: { label: Text; url: string }[];
  sections: Section[];
}
