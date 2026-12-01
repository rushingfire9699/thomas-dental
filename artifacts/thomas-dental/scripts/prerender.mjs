import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Router } from 'wouter';
import { createServer } from 'vite';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const artifactDirectory = path.resolve(scriptDirectory, '..');
const outputDirectory = path.join(artifactDirectory, 'dist/public');
const indexPath = path.join(outputDirectory, 'index.html');
const allowIndexing = process.env.VERCEL_ENV === 'production';

if (!process.env.PORT) {
  process.env.PORT = '19038';
}
if (!process.env.BASE_PATH) {
  process.env.BASE_PATH = '/';
}

const vite = await createServer({
  configFile: path.join(artifactDirectory, 'vite.config.ts'),
  appType: 'custom',
  server: { middlewareMode: true },
});

try {
  const [{ default: App }, { sitePages }, seo] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/lib/site-pages.ts'),
    vite.ssrLoadModule('/src/lib/seo.ts'),
  ]);
  const baseHtml = await readFile(indexPath, 'utf8');
  const emittedPaths = new Set();
  const sitemapEntries = [];

  for (const page of sitePages) {
    if (emittedPaths.has(page.path)) {
      throw new Error(`Duplicate public route in site page registry: ${page.path}`);
    }
    emittedPaths.add(page.path);

    const appMarkup = renderToString(
      createElement(
        Router,
        { ssrPath: page.path },
        createElement(App),
      ),
    );
    const pageHtml = buildHtml(
      baseHtml,
      page.path,
      appMarkup,
      seo,
      allowIndexing,
    );
    assertPageHtml(pageHtml, page.path, page.title, allowIndexing);

    const pageDirectory =
      page.path === '/'
        ? outputDirectory
        : path.join(outputDirectory, page.path.replace(/^\/|\/$/g, ''));
    await mkdir(pageDirectory, { recursive: true });
    await writeFile(path.join(pageDirectory, 'index.html'), pageHtml);

    sitemapEntries.push(
      `  <url><loc>${escapeXml(seo.getCanonicalUrl(page.path))}</loc><priority>${page.priority.toFixed(1)}</priority></url>`,
    );
  }

  const notFoundMarkup = renderToString(
    createElement(
      Router,
      { ssrPath: '/__not_found__' },
      createElement(App),
    ),
  );
  const notFoundHtml = buildHtml(
    baseHtml,
    '/__not_found__',
    notFoundMarkup,
    seo,
    allowIndexing,
  );
  assertPageHtml(
    notFoundHtml,
    '/__not_found__',
    'Page not found | Thomas Dental',
    false,
  );
  if (!notFoundHtml.includes('noindex, follow')) {
    throw new Error('The generated 404 page must be marked noindex.');
  }
  await writeFile(path.join(outputDirectory, '404.html'), notFoundHtml);

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n');
  if (!sitemap.startsWith('<?xml version="1.0"')) {
    throw new Error('Generated sitemap is not XML.');
  }
  await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap);

  const robots = allowIndexing
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${seo.preferredSiteOrigin}/sitemap.xml`,
        '',
      ].join('\n')
    : ['User-agent: *', 'Disallow: /', ''].join('\n');
  await writeFile(path.join(outputDirectory, 'robots.txt'), robots);

  console.log(
    `Prerendered ${sitePages.length} public pages (${allowIndexing ? 'indexable production build' : 'noindex non-production build'}), a 404 page, and sitemap.xml.`,
  );
} finally {
  await vite.close();
}

function buildHtml(template, route, appMarkup, seo, allowIndexing) {
  if (!template.includes('<!-- SEO:START -->')) {
    throw new Error('index.html is missing its SEO metadata placeholder.');
  }

  return template
    .replace(
      /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/,
      seo.createSeoHeadMarkup(route, allowIndexing),
    )
    .replace('<div id="root"></div>', `<div id="root">${appMarkup}</div>`);
}

function assertPageHtml(html, route, expectedTitle, allowIndexing) {
  const headingCount = (html.match(/<h1(?:\s|>)/g) ?? []).length;
  if (headingCount !== 1) {
    throw new Error(`${route} must render exactly one H1; found ${headingCount}.`);
  }
  if (!html.includes(`<title>${expectedTitle}</title>`)) {
    throw new Error(`${route} did not render its expected title.`);
  }
  if (!html.includes('rel="canonical"')) {
    throw new Error(`${route} is missing its canonical URL.`);
  }
  const expectedRobots = allowIndexing ? 'index, follow' : 'noindex, follow';
  if (!html.includes(`name="robots" content="${expectedRobots}"`)) {
    throw new Error(`${route} has incorrect robots directives.`);
  }
  if (!html.includes('id="structured-data" type="application/ld+json"')) {
    throw new Error(`${route} is missing JSON-LD structured data.`);
  }
  if (!/<div id="root">[\s\S]*<\/div>/.test(html)) {
    throw new Error(`${route} rendered an empty root container.`);
  }
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
