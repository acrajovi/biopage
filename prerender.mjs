/**
 * Prerender del sitio BIO. Se ejecuta después de los dos builds de Vite.
 * Toma el index.html generado y sustituye el <div id="root"> vacío por el
 * HTML real de cada ruta, de modo que Google y AdSense reciban contenido
 * sin ejecutar JS.
 *
 * La lista de rutas y sus metadatos vive en src/content/routes.ts y se
 * exporta desde el bundle SSR, así no hay dos fuentes de verdad.
 */
import fs from 'node:fs';
import path from 'node:path';
import { render, routes, notFoundRoute } from './dist-ssr/entry-server.js';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const SITE = 'https://bio.com.py';

const escapeHtml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const fileFor = (routePath) =>
  routePath === '/' ? 'index.html' : `${routePath.replace(/^\//, '')}index.html`;

const replaceOnce = (html, regex, value, label) => {
  if (!regex.test(html)) {
    throw new Error(`No se encontró el bloque ${label} en index.html`);
  }
  return html.replace(regex, value);
};

const countText = (html) =>
  html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim().length;

const buildPage = (route) => {
  const canonical = `${SITE}${route.path}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  let html = template.replace(
    '<div id="root"></div>',
    () => `<div id="root">${render(route.path)}</div>`,
  );

  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, 'title');
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${description}" />`,
    'description',
  );
  html = replaceOnce(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`,
    'canonical',
  );
  html = replaceOnce(
    html,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${route.type}" />`,
    'og:type',
  );
  html = replaceOnce(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`,
    'og:url',
  );
  html = replaceOnce(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${title}" />`,
    'og:title',
  );
  html = replaceOnce(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${description}" />`,
    'og:description',
  );
  html = replaceOnce(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${title}" />`,
    'twitter:title',
  );
  html = replaceOnce(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${description}" />`,
    'twitter:description',
  );

  if (route.noindex) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '');
    html = replaceOnce(
      html,
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      '<meta name="robots" content="noindex, follow" />',
      'robots',
    );
  }

  if (route.schema.length > 0) {
    const schemaTags = route.schema
      .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
      .join('\n  ');
    html = html.replace('</head>', `  ${schemaTags}\n</head>`);
  }

  return html;
};

for (const route of routes) {
  const html = buildPage(route);
  const out = path.join(DIST, fileFor(route.path));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerender ${route.path} -> ${fileFor(route.path)} (${countText(html)} chars de texto)`);
}

// 404 real: se sirve con ErrorDocument y no se indexa.
const notFoundHtml = buildPage(notFoundRoute);
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml);
console.log(`prerender ${notFoundRoute.path} -> 404.html (${countText(notFoundHtml)} chars de texto)`);

const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = routes
  .map((route) => {
    const isDetail =
      route.path.startsWith('/servicios/') ||
      route.path.startsWith('/proyectos/') ||
      route.path.startsWith('/recursos/');
    const priority = route.path === '/' ? '1.0' : isDetail ? '0.7' : '0.6';
    const changefreq = route.type === 'article' ? 'monthly' : route.path === '/' ? 'weekly' : 'monthly';
    return [
      '  <url>',
      `    <loc>${SITE}${route.path}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

fs.rmSync(SSR_DIR, { recursive: true, force: true });
console.log(`prerender completado: ${routes.length} rutas + 404; dist-ssr eliminado`);
