import { b } from '../lib/i18n';

export const site = {
  url: 'https://nicolasmendoza343.github.io',
  name: 'Nicolás Mendoza Soriano',
  email: 'slenderguerrero@gmail.com',
  github: 'https://github.com/Nicolasmendoza343',
  linkedin: 'https://www.linkedin.com/in/nicolas-mendoza-soriano-063646293',
};

export const ui = {
  role: b('Data Engineer | Applied Machine Learning & AI', 'Data Engineer | Applied Machine Learning & AI'),
  description: b(
    'Portafolio de Nicolás Mendoza Soriano, ingeniero físico y Data Engineer en Google Cloud: pipelines, calidad de datos y modelos predictivos.',
    'Portfolio of Nicolás Mendoza Soriano, engineering physicist and Data Engineer on Google Cloud: pipelines, data quality and predictive models.'),
  skip: b('Ir al contenido', 'Skip to content'),
  menu: b('Menú', 'Menu'),
  mainNav: b('Principal', 'Main'),
  switchTo: b('Read this site in English', 'Ver el sitio en español'),
  nav: [
    ['inicio', b('Inicio', 'Home')],
    ['sobre-mi', b('Sobre mí', 'About')],
    ['experiencia', b('Experiencia', 'Experience')],
    ['proyectos', b('Proyectos', 'Projects')],
    ['arquitectura', b('Arquitectura', 'Architecture')],
    ['habilidades', b('Habilidades', 'Skills')],
    ['formacion', b('Formación', 'Education')],
    ['contacto', b('Contacto', 'Contact')],
  ] as const,
  cv: b('Descargar CV', 'Download CV'),
  hero: {
    intro: b(
      'Construyo los pipelines que llevan datos dispersos hasta tablas en las que se puede confiar, y entreno modelos que ayudan a decidir qué mirar primero. Soy ingeniero físico y trabajo sobre Google Cloud.',
      'I build the pipelines that turn scattered data into tables people can trust, and I train models that help decide what to look at first. I am an engineering physicist working on Google Cloud.'),
    projects: b('Ver proyectos', 'See projects'),
    contact: b('Contacto', 'Contact'),
    alt: b('Retrato ilustrado de Nicolás Mendoza', 'Illustrated portrait of Nicolás Mendoza'),
    flow: [b('Registros crudos', 'Raw records'), b('Tablas confiables', 'Trusted tables'), b('Modelo', 'Model'), b('Orden de prioridad', 'Ranked by priority')],
    flowAlt: b(
      'Animación: registros desordenados se organizan en tablas, pasan por un modelo y salen ordenados por prioridad.',
      'Animation: scattered records are organised into tables, pass through a model and come out ranked by priority.'),
  },
  about: {
    title: b('De la física a los datos', 'From physics to data'),
    body: [
      b('Estudié Ingeniería Física en la Universidad Nacional de Colombia. Ahí aprendí a desconfiar de una medida hasta saber cómo se tomó, y esa costumbre es la que más uso hoy: antes de publicar una cifra, la comparo con la fuente de la que salió.',
        'I studied Engineering Physics at Universidad Nacional de Colombia. There I learned to distrust a measurement until I knew how it was taken, and that is the habit I use most today: before publishing a figure, I check it against the source it came from.'),
      b('Desde enero de 2026 trabajo como Data Engineer. Automatizo la llegada de los datos, los modelo por capas en BigQuery y los entrego en tableros que cuadran con los reportes de origen.',
        'Since January 2026 I have worked as a Data Engineer. I automate how data arrives, model it in layers in BigQuery and deliver it in dashboards that reconcile with the original reports.'),
      b('Mi acercamiento al machine learning empezó en la universidad, en un proyecto de aprendizaje de máquina cuántico. Hoy sigo ese camino con la Especialización en Inteligencia Artificial de la CUN, donde construimos PrevIA.',
        'My path into machine learning began at university, in a quantum machine learning project. I am continuing it through a postgraduate specialization in Artificial Intelligence at CUN, where my team built PrevIA.'),
    ],
    interestsTitle: b('Lo que me interesa', 'What I care about'),
    interests: [
      b('Machine learning', 'Machine learning'),
      b('Inteligencia artificial aplicada', 'Applied artificial intelligence'),
      b('Ingeniería de datos', 'Data engineering'),
      b('Automatización', 'Automation'),
      b('Aplicaciones industriales', 'Industrial applications'),
      b('Tecnología aeroespacial', 'Aerospace technology'),
    ],
  },
  experience: { title: b('Experiencia', 'Experience'), now: b('Actualidad', 'Present') },
  projects: {
    title: b('Proyectos', 'Projects'),
    open: b('Leer el caso completo', 'Read the full case'),
    back: b('Todos los proyectos', 'All projects'),
    next: b('Siguiente proyecto', 'Next project'),
    links: b('Enlaces del proyecto', 'Project links'),
  },
  architecture: {
    title: b('Arquitecturas que puedes recorrer', 'Architectures you can walk through'),
    intro: b('Elige un diagrama y toca cada estación para ver qué hace, qué recibe, qué entrega y cómo se valida.',
      'Pick a diagram and select each station to see what it does, what goes in, what comes out and how it is validated.'),
    fields: { what: b('Qué hace', 'What it does'), tech: b('Tecnología', 'Technology'), solves: b('Qué resuelve', 'What it solves'), io: b('Entra y sale', 'In and out'), check: b('Cómo se valida', 'How it is validated') },
  },
  skills: {
    title: b('Habilidades', 'Skills'),
    intro: b('Cada herramienta dice dónde la he usado, en lugar de un porcentaje.', 'Each tool shows where I have used it, instead of a percentage.'),
    levels: { work: b('En el trabajo', 'At work'), study: b('En proyectos académicos', 'In academic projects'), learning: b('Aprendiendo', 'Learning') },
    all: b('Todas', 'All'),
    filter: b('Filtrar por uso', 'Filter by use'),
  },
  education: {
    title: b('Formación', 'Education'),
    courses: b('Cursos y certificados', 'Courses and certificates'),
    verify: b('Verificar', 'Verify'),
    languages: b('Idiomas', 'Languages'),
    languageList: b('Español nativo. Inglés intermedio (B1).', 'Native Spanish. Intermediate English (B1).'),
  },
  contact: {
    title: b('Hablemos', 'Let’s talk'),
    body: b('Si quieres conversar sobre un proyecto de datos o de machine learning, escríbeme al correo.', 'If you would like to talk about a data or machine learning project, send me an email.'),
    location: b('Colombia', 'Colombia'),
    copy: b('Copiar correo', 'Copy email'),
    copied: b('Correo copiado', 'Email copied'),
  },
  footer: b('Hecho con Astro y publicado con GitHub Actions.', 'Built with Astro and published with GitHub Actions.'),
  source: b('Código del sitio', 'Site source code'),
  notFound: { title: b('Esta página no existe', 'This page does not exist'), back: b('Volver al inicio', 'Back to home') },
};
