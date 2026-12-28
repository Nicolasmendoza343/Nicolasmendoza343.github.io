# nicolasmendoza343.github.io

Portafolio de Nicolás Mendoza Soriano, Data Engineer. Está en español e inglés, y se publica en
**https://nicolasmendoza343.github.io/**

Usa Astro, TypeScript y Tailwind CSS. El resultado es HTML estático en GitHub Pages, sin servidor ni
APIs.

## Correrlo en el computador

Con Node.js 24:

```bash
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre el sitio en `localhost:4321` y lo actualiza al guardar |
| `npm test` | Revisa los tipos, compila y comprueba los enlaces internos |
| `npm run links -- --external` | Comprueba también los enlaces externos, después de compilar |
| `npm run cv` | Vuelve a generar los PDF del CV y la imagen para redes. Necesita Google Chrome y un `npm run build` previo |

## Dónde se cambia cada cosa

Todo el texto está en `src/content/`, separado del diseño. Cada texto se escribe con
`b('español', 'inglés')`, y si falta un idioma, `npm test` falla.

| Archivo | Contenido |
| --- | --- |
| `site.ts` | Datos de contacto, presentación y textos de la interfaz |
| `career.ts` | Experiencia, estudios y cursos |
| `skills.ts` | Habilidades y dónde se han usado |
| `architectures.ts` | Las estaciones de los tres diagramas |
| `projects/` | Un archivo por proyecto |

Los datos de las gráficas están en `src/data/`. `evaluacion.json` es una copia del archivo del
repositorio de PrevIA, y los dos CSV son los datos sintéticos de Campaign Reporting QA.

Si cambia la experiencia, las habilidades o la formación, hay que correr `npm run build` y
`npm run cv` para que el PDF quede igual al sitio.

## Agregar un proyecto

1. Copiar `src/content/projects/campaign.ts` con otro nombre y cambiar su contenido. El `slug` define la dirección.
2. Agregarlo a la lista de `src/content/projects/index.ts`. El primero de la lista es el destacado.

La página en los dos idiomas, la entrada en el inicio y el mapa del sitio se crean solas.

## Publicar

Cada pull request corre las pruebas. Al llegar a `main`, el workflow `deploy.yml` las repite y publica
el sitio.
