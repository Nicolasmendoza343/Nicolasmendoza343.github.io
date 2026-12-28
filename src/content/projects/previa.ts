import { b } from '../../lib/i18n';
import type { Project } from './types';

const repo = 'https://github.com/Nicolasmendoza343/ecommerce-risk-intelligence';

export const previa: Project = {
  slug: 'previa',
  name: b('PrevIA', 'PrevIA'),
  tagline: b('Qué pedidos revisar primero antes de que lleguen tarde', 'Which orders to check first, before they arrive late'),
  summary: b(
    'Un equipo de logística no alcanza a revisar todos los pedidos. PrevIA los ordena por riesgo de retraso, y revisando solo el 20 % en el momento del despacho aparecen 68 de cada 100 retrasos.',
    'A logistics team cannot review every order. PrevIA ranks them by risk of delay, and reviewing just 20% at dispatch surfaces 68 out of every 100 late deliveries.'),
  note: b('Proyecto académico de cinco personas, evaluado con datos históricos.', 'A five-person academic project, evaluated on historical data.'),
  stack: ['Python', 'scikit-learn', 'XGBoost', 'BigQuery', 'Terraform', 'GitHub Actions', 'Streamlit'],
  links: [
    { label: b('Aplicación', 'Application'), url: 'https://ecommerce-risk-intelligence-platform-obl.streamlit.app' },
    { label: b('Repositorio', 'Repository'), url: repo },
    { label: b('Notebook', 'Notebook'), url: `${repo}/blob/main/notebooks/riesgo_retraso_pedidos.ipynb` },
  ],
  sections: [
    { title: b('El problema', 'The problem'), body: [
      b('Casi 7 de cada 100 pedidos de Olist, un marketplace brasileño, llegaron después de la fecha prometida. Quien compra lo nota, y quien opera no puede revisar cada envío. La pregunta es a cuáles mirar primero.',
        'Almost 7 in every 100 orders on Olist, a Brazilian marketplace, arrived after the promised date. Buyers notice, and operators cannot check every shipment. The question is which ones to look at first.')] },
    { title: b('Prueba los modelos', 'Try the models'), body: [
      b('Elige cuántos pedidos alcanzaría a revisar el equipo. La gráfica muestra qué parte de los 672 retrasos de la prueba habría encontrado cada modelo.',
        'Choose how many orders the team could review. The chart shows what share of the 672 late deliveries in the test set each model would have found.')], widget: 'risk-lab' },
    { title: b('Los datos', 'The data'), body: [
      b('Usamos el dataset público de Olist: 99.441 pedidos entre 2016 y 2018, repartidos en 9 tablas. Un script los descarga de Kaggle y los carga como texto en la capa raw de BigQuery. Después, SQL les pone tipos y nombres en silver y arma en gold la tabla que lee la aplicación.',
        'We used Olist’s public dataset: 99,441 orders between 2016 and 2018, spread over 9 tables. A script downloads them from Kaggle and loads them as text into BigQuery’s raw layer. SQL then sets types and names in silver, and builds in gold the table the app reads.')] },
    { title: b('Lo que mostró la exploración', 'What the exploration showed'), list: [
      b('El pedido típico llega 12 días antes de lo prometido, así que un retraso es la excepción.', 'The typical order arrives 12 days ahead of the promised date, so a delay is the exception.'),
      b('La tasa de retraso cambia mucho con el tiempo: de poco más del 1 % en junio de 2018 a cerca del 19 % en marzo del mismo año.', 'The delay rate shifts a lot over time: from just over 1% in June 2018 to about 19% in March of the same year.'),
      b('El 71 % de los artículos sale de São Paulo, y por eso la distancia entró como variable.', '71% of items ship from São Paulo, which is why distance became a feature.')] },
    { title: b('Del pedido al modelo', 'From order to model'), widget: 'arch-ml' },
    { title: b('Validación en el tiempo', 'Validation over time'), body: [
      b('Entrenamos con 77.866 pedidos hasta mayo de 2018 y probamos con los 18.603 de junio a agosto. No separamos al azar, porque el modelo siempre va a predecir pedidos posteriores a los que vio. Los hiperparámetros se eligieron con cuatro cortes por fecha dentro del entrenamiento.',
        'We trained on 77,866 orders up to May 2018 and tested on the 18,603 from June to August. We did not split at random, because the model will always predict orders that come after the ones it saw. Hyperparameters were chosen with four date-based splits inside the training period.')] },
    { title: b('Comparación de los modelos', 'Model comparison'), body: [
      b('Cada métrica cuenta una parte de la historia. Con tan pocos retrasos, la precisión es baja en los tres modelos y conviene leerla junto con el recall.',
        'Each metric tells part of the story. With so few delays, precision is low for all three models and is best read alongside recall.')], widget: 'metrics' },
    { title: b('Decisiones técnicas', 'Technical decisions'), list: [
      b('Recomendamos la regresión logística. En la validación los tres modelos quedaron a menos de 0,01 de Average Precision, y es la más fácil de explicar.', 'We recommended logistic regression. In validation the three models were within 0.01 Average Precision of each other, and it is the easiest to explain.'),
      b('La fecha de entrega nunca entra como variable, y los datos del despacho solo los usa el modelo que predice en ese momento.', 'The delivery date is never a feature, and dispatch data is used only by the model that predicts at that moment.'),
      b('La aplicación muestra una prioridad y no un porcentaje, porque balancear las clases infla la probabilidad.', 'The app shows a priority rather than a percentage, because class balancing inflates the probability.')] },
    { title: b('Infraestructura y despliegue', 'Infrastructure and deployment'), widget: 'arch-infra' },
    { title: b('Qué hice yo y qué hizo el equipo', 'What I did and what the team did'), body: [
      b('Me encargué de la ingesta y las capas en BigQuery, Terraform, los workflows de GitHub Actions, la evaluación de los modelos y la conexión de la aplicación con los datos y los modelos.',
        'I was responsible for ingestion and the BigQuery layers, Terraform, the GitHub Actions workflows, model evaluation, and connecting the app to the data and models.'),
      b('Las páginas de inicio, de modelos y de comparación de la aplicación las programó otra integrante. Los resultados y las conclusiones son del grupo: Laura Sarmiento Solarte, Jose Gonzales Flores, Fredy Caballero Quintero, Jeisson Cordoba Marin y yo.',
        'Another team member built the app’s home, model and comparison pages. The results and conclusions belong to the group: Laura Sarmiento Solarte, Jose Gonzales Flores, Fredy Caballero Quintero, Jeisson Cordoba Marin and me.')] },
    { title: b('Limitaciones', 'Limitations'), list: [
      b('Es una evaluación histórica. Saber cuántos retrasos se pueden evitar exigiría probarlo en una operación real.', 'This is a historical evaluation. Knowing how many delays could be prevented would require a trial in a live operation.'),
      b('De cada 100 pedidos en prioridad alta al despachar, solo 13 llegan tarde.', 'Out of every 100 orders marked high priority at dispatch, only 13 arrive late.'),
      b('Los datos terminan en 2018, así que habría que entrenar de nuevo con pedidos recientes.', 'The data ends in 2018, so the models would need retraining on recent orders.')] },
    { title: b('Lo que aprendí', 'What I learned'), body: [
      b('La mejora más grande no vino de un modelo más complejo sino de un dato mejor. Al saber cuánto tardó el vendedor en despachar, la regresión logística pasó de encontrar 34 a 68 de cada 100 retrasos.',
        'The biggest gain came from better data, not from a more complex model. Once we knew how long the seller took to dispatch, logistic regression went from finding 34 to 68 out of every 100 delays.')] },
  ],
};
