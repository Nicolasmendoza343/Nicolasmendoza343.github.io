import { b, type Text } from '../lib/i18n';

export interface Job { role: Text; org: string; start: string; end?: string; summary: Text; points: Text[]; stack: string[] }

export const jobs: Job[] = [
  {
    role: b('Data Engineer', 'Data Engineer'),
    org: 'Technopharmed',
    start: '2026-01-01',
    summary: b('Llevo los datos de la operación desde los archivos del ERP hasta los tableros, sobre Google Cloud.', 'I take operational data from ERP files all the way to dashboards, on Google Cloud.'),
    points: [
      b('Automaticé la carga de 8 fuentes de archivos del ERP a BigQuery con servicios por eventos en Cloud Run, 437 pruebas automatizadas y 32 alertas en Cloud Monitoring.',
        'Automated the loading of 8 ERP file sources into BigQuery with event-driven services on Cloud Run, 437 automated tests and 32 Cloud Monitoring alerts.'),
      b('Diseñé la capa silver en Dataform, con registro de filas rechazadas y pruebas de conciliación. Así detecté archivos duplicados del ERP que inflaban las ventas y los corregí.',
        'Designed the silver layer in Dataform, with rejected-row logging and reconciliation tests. That is how I found duplicate ERP files that were inflating sales, and fixed them.'),
      b('Migré 4 tableros de Power BI a Looker Studio, con más de 30 vistas gold conciliadas por más de 70 controles automáticos.',
        'Migrated 4 dashboards from Power BI to Looker Studio, with more than 30 gold views reconciled by over 70 automated checks.'),
      b('Llevé el mismo modelo a compras, finanzas y mantenimiento, con infraestructura en Terraform y despliegues desde GitLab CI/CD.',
        'Extended the same model to purchasing, finance and maintenance, with infrastructure in Terraform and deployments from GitLab CI/CD.'),
    ],
    stack: ['BigQuery', 'Dataform', 'Cloud Run', 'Cloud Storage', 'Pub/Sub', 'Terraform', 'Python', 'SQL', 'GitLab CI/CD', 'Looker Studio'],
  },
  {
    role: b('Estudiante auxiliar de investigación', 'Undergraduate research assistant'),
    org: 'Universidad Nacional de Colombia, Manizales',
    start: '2025-06-25',
    end: '2025-10-25',
    summary: b('Apoyé el proyecto «Aprendizaje de máquina cuántica utilizando espines electrónicos».', 'Supported the project “Quantum machine learning using electron spins”.'),
    points: [
      b('Apoyé la investigación y la documentación de modelos de aprendizaje cuántico en plataformas de simulación en la nube.', 'Supported research and documentation on quantum machine learning models running on cloud simulation platforms.'),
      b('Colaboré en una monografía técnica y en guías sobre los algoritmos y conceptos del área.', 'Contributed to a technical monograph and to guides on the field’s algorithms and concepts.'),
    ],
    stack: [],
  },
  {
    role: b('Becario de laboratorio de Física', 'Physics laboratory assistant'),
    org: 'Universidad Nacional de Colombia, Manizales',
    start: '2024-11-05',
    end: '2024-12-13',
    summary: b('Acompañé los laboratorios de mecánica, ondas y óptica, y electricidad y magnetismo, además de una monitoría.', 'Supported the mechanics, waves and optics, and electricity and magnetism labs, plus student tutoring.'),
    points: [],
    stack: [],
  },
];

export const degrees = [
  { title: b('Especialización en Inteligencia Artificial', 'Postgraduate Specialization in Artificial Intelligence'), org: 'CUN', date: b('Desde octubre de 2026, en curso', 'Since October 2026, in progress') },
  { title: b('Ingeniería Física', 'B.Eng. in Engineering Physics'), org: 'Universidad Nacional de Colombia', date: b('Graduado en octubre de 2025', 'Graduated October 2025') },
];

export const courses: { title: string; org: string; date: Text; url?: string }[] = [
  { title: 'Google Cloud Computing Foundations Certificate', org: 'Google Cloud', date: b('Junio de 2026', 'June 2026') },
  { title: 'Python for Everybody Specialization', org: 'University of Michigan, Coursera', date: b('Enero de 2026', 'January 2026'), url: 'https://coursera.org/verify/specialization/53IEERXFT089' },
  { title: 'Análisis de datos, nivel avanzado (159 h)', org: 'MinTIC, Universidad de Antioquia, Universidad de Caldas', date: b('Abril de 2025', 'April 2025') },
  { title: 'GeoAnalítica: Transforma datos en decisiones (21 h)', org: 'Esri Colombia', date: b('Julio de 2026', 'July 2026') },
  { title: 'Explorando desde el cielo con Teledetección y Drones (19 h)', org: 'Esri Colombia', date: b('Julio de 2026', 'July 2026') },
  { title: 'Foundations of Information Systems for Business', org: 'Howard University, Coursera', date: b('Julio de 2025', 'July 2025'), url: 'https://coursera.org/verify/IYJ1ZZSN6ERT' },
];
