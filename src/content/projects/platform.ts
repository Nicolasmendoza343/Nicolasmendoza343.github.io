import { b } from '../../lib/i18n';
import type { Project } from './types';

export const platform: Project = {
  slug: 'plataforma-datos-gcp',
  name: b('Plataforma de datos en Google Cloud', 'Data platform on Google Cloud'),
  tagline: b('Del archivo del ERP a un tablero que cuadra', 'From an ERP file to a dashboard that reconciles'),
  summary: b(
    'El caso de mi trabajo actual, contado sin datos ni nombres internos: ingesta por eventos, tres capas en BigQuery y controles que comparan cada cifra con su origen.',
    'The case from my current job, told without internal data or names: event-driven ingestion, three layers in BigQuery and checks that compare every figure with its source.'),
  note: b('Experiencia laboral anonimizada. El código es privado.', 'Anonymised work experience. The code is private.'),
  stack: ['Cloud Run', 'Pub/Sub', 'BigQuery', 'Dataform', 'Terraform', 'GitLab CI/CD', 'Looker Studio'],
  links: [],
  sections: [
    { title: b('El punto de partida', 'The starting point'), body: [
      b('Los reportes se armaban en Power BI a partir de archivos del ERP, y las reglas de cálculo vivían dentro de cada tablero. Para confiar en una cifra había que abrir el tablero y reconstruir cómo se calculaba.',
        'Reports were built in Power BI from ERP files, and the calculation rules lived inside each dashboard. To trust a figure, you had to open the dashboard and work out how it was computed.')] },
    { title: b('La arquitectura', 'The architecture'), widget: 'arch-data' },
    { title: b('Mi trabajo en ella', 'My work on it'), list: [
      b('8 fuentes del ERP con carga automática, cubiertas por 437 pruebas y 32 alertas.', '8 ERP sources loading automatically, covered by 437 tests and 32 alerts.'),
      b('4 tableros migrados de Power BI a Looker Studio.', '4 dashboards migrated from Power BI to Looker Studio.'),
      b('Más de 30 vistas gold, conciliadas con más de 70 controles automáticos.', 'More than 30 gold views, reconciled by over 70 automated checks.')] },
    { title: b('Un problema que vale la pena contar', 'A problem worth telling'), body: [
      b('El ERP a veces exportaba el mismo ajuste en dos archivos distintos, y las ventas salían más altas de lo real. La corrección quedó en silver: se identifica la versión válida, se descarta la repetida y la fila rechazada se guarda con su motivo para poder revisarla.',
        'The ERP sometimes exported the same adjustment in two different files, making sales look higher than they were. The fix lives in silver: the valid version is identified, the repeat is discarded, and the rejected row is stored with its reason so it can be reviewed.')] },
    { title: b('Cómo se despliega', 'How it ships'), body: [
      b('Cada cambio entra por un merge request. GitLab CI/CD compila, ensaya las consultas en BigQuery y corre los controles antes de publicar. La infraestructura está en Terraform y el acceso a Google Cloud usa permisos temporales, sin llaves guardadas.',
        'Every change comes in through a merge request. GitLab CI/CD compiles, dry-runs the queries in BigQuery and runs the checks before publishing. Infrastructure is in Terraform, and access to Google Cloud uses temporary permissions, with no stored keys.')] },
    { title: b('Lo que aprendí', 'What I learned'), body: [
      b('Migrar un tablero es sobre todo encontrar las reglas que nadie había escrito. Conciliar página por página toma tiempo, pero es lo que hace que la gente confíe en la cifra nueva.',
        'Migrating a dashboard is mostly about finding the rules nobody had written down. Reconciling page by page takes time, but it is what makes people trust the new figure.')] },
  ],
};
