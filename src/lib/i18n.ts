export type Lang = 'es' | 'en';
export type Text = Record<Lang, string>;

export const b = (es: string, en: string): Text => ({ es, en });
export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const projectPath = (lang: Lang, slug: string) =>
  lang === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;
export const cvPdf = (lang: Lang) => `/cv/Nicolas-Mendoza-CV-${lang.toUpperCase()}.pdf`;
export const num = (n: number, lang: Lang, digits = 0) =>
  n.toLocaleString(lang === 'es' ? 'es-CO' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
