import { b, type Text } from '../lib/i18n';

export type Level = 'work' | 'study' | 'learning';
export interface Skill { name: string; level: Level; icon?: string }

const s = (name: string, level: Level, icon?: string): Skill => ({ name, level, icon });

export const skillGroups: { title: Text; skills: Skill[] }[] = [
  { title: b('Programación', 'Programming'), skills: [s('Python', 'work', 'python'), s('SQL', 'work'), s('JavaScript', 'work', 'javascript'), s('Bash', 'work', 'gnubash')] },
  { title: b('Ingeniería de datos', 'Data engineering'), skills: [s('Dataform', 'work'), s('ETL / ELT', 'work'), s('Medallion', 'work'), s('Parquet', 'work', 'apacheparquet'), s('BigLake', 'work'), s('Pub/Sub', 'work', 'googlepubsub'), s('Apache Spark', 'learning', 'apachespark'), s('Apache Airflow', 'learning', 'apacheairflow')] },
  { title: b('Computación en la nube', 'Cloud computing'), skills: [s('Google Cloud', 'work', 'googlecloud'), s('Cloud Run', 'work'), s('Cloud Storage', 'work', 'googlecloudstorage'), s('Cloud Functions', 'work'), s('Cloud Scheduler', 'work'), s('Secret Manager', 'work'), s('Cloud Monitoring', 'work')] },
  { title: b('Machine learning', 'Machine learning'), skills: [s('pandas', 'work', 'pandas'), s('scikit-learn', 'study', 'scikitlearn'), s('XGBoost', 'study'), s('Jupyter', 'study', 'jupyter')] },
  { title: b('Inteligencia artificial', 'Artificial intelligence'), skills: [s('Redes neuronales / Neural networks', 'study'), s('Quantum machine learning', 'study')] },
  { title: b('DevOps y MLOps', 'DevOps and MLOps'), skills: [s('Terraform', 'work', 'terraform'), s('GitLab CI/CD', 'work', 'gitlab'), s('Git', 'work', 'git'), s('Docker', 'work', 'docker'), s('Workload Identity Federation', 'work'), s('GitHub Actions', 'study', 'githubactions'), s('Kubernetes', 'learning', 'kubernetes')] },
  { title: b('Inteligencia de negocios', 'Business intelligence'), skills: [s('Looker Studio', 'work', 'looker'), s('Power BI (DAX)', 'work'), s('Google Sheets', 'work', 'googlesheets'), s('Apps Script', 'work', 'googleappsscript'), s('Streamlit', 'study', 'streamlit'), s('Plotly', 'study', 'plotly')] },
  { title: b('Bases de datos', 'Databases'), skills: [s('BigQuery', 'work', 'googlebigquery'), s('Firestore', 'work', 'firebase')] },
];
