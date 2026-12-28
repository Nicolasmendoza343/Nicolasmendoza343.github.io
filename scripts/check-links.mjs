// Revisa que los enlaces y anclas internos de dist/ existan. Con --external también consulta los externos.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const pages = globSync('dist/**/*.html');
const ids = new Map(pages.map((p) => [p.replaceAll('\\', '/'), new Set([...readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const errors = [];
const external = new Set();

for (const [page] of ids) {
  const html = readFileSync(page, 'utf8');
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = raw.replaceAll('&amp;', '&');
    if (/^https?:/.test(url)) { external.add(url); continue; }
    if (/^(mailto:|data:)/.test(url)) continue;
    const [path, hash] = url.split('#');
    let file = path ? join('dist', decodeURI(path)).replaceAll('\\', '/') : page;
    if (path.endsWith('/')) file += 'index.html';
    if (!existsSync(file)) errors.push(`${page}: no existe ${url}`);
    else if (hash && ids.has(file) && !ids.get(file).has(hash)) errors.push(`${page}: no existe el ancla ${url}`);
  }
}

if (process.argv.includes('--external')) {
  const own = 'https://nicolasmendoza343.github.io/';
  await Promise.all([...external].filter((u) => !u.startsWith(own) || u.includes('portfolio-')).map(async (url) => {
    // LinkedIn responde 999 a cualquier cliente automático.
    if (url.includes('linkedin.com')) return;
    try {
      const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
      if (res.status >= 400) errors.push(`${url}: ${res.status}`);
    } catch (e) { errors.push(`${url}: ${e.message}`); }
  }));
}

console.log(`${pages.length} páginas, ${external.size} enlaces externos, ${errors.length} errores`);
errors.forEach((e) => console.error(e));
process.exit(errors.length ? 1 : 0);
