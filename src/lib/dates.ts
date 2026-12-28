import type { Lang } from './i18n';

const parts = (iso: string) => iso.split('-').map(Number);

export const monthYear = (iso: string, lang: Lang) => {
  const [y, m] = parts(iso);
  const text = new Date(Date.UTC(y, m - 1, 15)).toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return text[0].toUpperCase() + text.slice(1);
};

export function duration(startIso: string, now: Date, lang: Lang) {
  const [y, m, d] = parts(startIso);
  const months = (now.getFullYear() - y) * 12 + now.getMonth() + 1 - m - (now.getDate() < d ? 1 : 0);
  const years = Math.floor(months / 12), rest = months % 12;
  const unit = (n: number, es: [string, string], en: [string, string]) => `${n} ${(lang === 'es' ? es : en)[n === 1 ? 0 : 1]}`;
  return [
    years && unit(years, ['año', 'años'], ['year', 'years']),
    rest && unit(rest, ['mes', 'meses'], ['month', 'months']),
  ].filter(Boolean).join(lang === 'es' ? ' y ' : ' and ');
}
