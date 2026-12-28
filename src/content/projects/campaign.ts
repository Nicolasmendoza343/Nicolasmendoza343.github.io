import { b } from '../../lib/i18n';
import type { Project } from './types';

export const campaign: Project = {
  slug: 'campaign-reporting-qa',
  name: b('Campaign Reporting QA', 'Campaign Reporting QA'),
  tagline: b('Por qué el gasto en publicidad no cuadraba', 'Why the advertising spend did not add up'),
  summary: b(
    'Cuando un reporte se carga dos veces o llega corregido, el gasto se infla sin que nadie lo note. Esta demo encuentra las cargas repetidas y deja el gasto igual al de la plataforma.',
    'When a report is loaded twice or arrives corrected, spend is inflated and nobody notices. This demo finds the repeated loads and brings spend back in line with the platform.'),
  note: b('Demo con datos sintéticos, construida con asistencia de Codex.', 'A demo on synthetic data, built with assistance from Codex.'),
  stack: ['SQL', 'BigQuery', 'Python', 'SQLite'],
  links: [
    { label: b('Tablero interactivo', 'Interactive dashboard'), url: 'https://nicolasmendoza343.github.io/portfolio-campaign-reporting/' },
    { label: b('Repositorio', 'Repository'), url: 'https://github.com/Nicolasmendoza343/portfolio-campaign-reporting' },
  ],
  sections: [
    { title: b('El problema', 'The problem'), body: [
      b('Tres plataformas de anuncios envían un reporte diario por campaña. A veces la misma carga entra dos veces, y a veces llega una versión corregida que se suma a la anterior en lugar de reemplazarla.',
        'Three ad platforms send a daily report per campaign. Sometimes the same load comes in twice, and sometimes a corrected version arrives and is added to the previous one instead of replacing it.')] },
    { title: b('Antes y después de limpiar', 'Before and after cleaning'), body: [
      b('Cambia entre las dos vistas para ver qué días estaban inflados y qué registros los causaron.', 'Switch between the two views to see which days were inflated and which records caused it.')], widget: 'reconcile' },
    { title: b('Cómo se detecta', 'How it is detected'), body: [
      b('La llave correcta es plataforma, campaña y día. Los identificadores de campaña se repiten entre plataformas, así que dejar la plataforma por fuera mezclaría campañas distintas. Con esa llave, una consulta ordena las cargas y conserva la más reciente.',
        'The right key is platform, campaign and day. Campaign IDs repeat across platforms, so leaving the platform out would mix unrelated campaigns. With that key, a query sorts the loads and keeps the latest one.')] },
    { title: b('Controles automáticos', 'Automated checks'), list: [
      b('El gasto y las conversiones deben coincidir con el reporte de la plataforma, sin llaves faltantes en ninguno de los dos lados.', 'Spend and conversions must match the platform export, with no keys missing on either side.'),
      b('Solo puede quedar una fila por plataforma, campaña y día.', 'Only one row may remain per platform, campaign and day.'),
      b('No puede haber más clics que impresiones ni más conversiones que clics.', 'There can be no more clicks than impressions, and no more conversions than clicks.')] },
    { title: b('Alcance', 'Scope'), body: [
      b('Los datos son inventados y ninguno viene de una empresa. La lógica se comprobó en local con SQLite y Python. El script para BigQuery está listo, pero no se ha ejecutado como parte de la demo.',
        'The data is made up and none of it comes from an employer. The logic was verified locally with SQLite and Python. The BigQuery script is ready, but has not been run as part of the demo.')] },
  ],
};
