import data from '../data/evaluacion.json';
import { b } from './i18n';

export const evaluation = data;
export const LATE = 672;
export const moments = [
  { id: 'al_comprar', label: b('Al comprar', 'At purchase') },
  { id: 'al_despachar', label: b('Al despachar', 'At dispatch') },
] as const;
export const models = [
  { id: 'Regresión logística', label: b('Regresión logística', 'Logistic regression'), color: 'var(--color-teal)' },
  { id: 'XGBoost', label: b('XGBoost', 'XGBoost'), color: 'var(--color-blue)' },
  { id: 'Red neuronal', label: b('Red neuronal', 'Neural network'), color: 'var(--color-violet)' },
] as const;
