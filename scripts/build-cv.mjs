// Genera los dos PDF del CV y la imagen de Open Graph a partir del sitio compilado.
import { readFileSync } from 'node:fs';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const server = await preview({ root: '.', server: { port: 4399 } });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  for (const [lang, path] of [['ES', '/cv/'], ['EN', '/en/cv/']]) {
    await page.goto(`http://localhost:4399${path}`, { waitUntil: 'networkidle' });
    await page.pdf({ path: `public/cv/Nicolas-Mendoza-CV-${lang}.pdf`, preferCSSPageSize: true, tagged: true });
  }
  const photo = readFileSync('src/assets/Nicolas-Mendoza.jpg').toString('base64');
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto('http://localhost:4399/404.html', { waitUntil: 'networkidle' });
  await page.evaluate((src) => {
    document.body.innerHTML = `<div style="display:flex;align-items:center;gap:70px;height:630px;padding:0 75px">
      <div style="flex:1"><p style="font:600 82px/1.02 var(--font-display);letter-spacing:-.035em">Nicolás Mendoza Soriano</p>
      <p style="margin-top:32px;font:500 34px/1.3 var(--font-sans);color:var(--color-glow)">Data Engineer<br>Applied Machine Learning &amp; AI</p></div>
      <img src="${src}" style="width:430px;height:430px;border-radius:56px"></div>`;
  }, `data:image/jpeg;base64,${photo}`);
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'public/og.png' });
} finally {
  await browser.close();
  await server.stop();
}
