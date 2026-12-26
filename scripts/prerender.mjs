// Build-time static prerendering for React (JavaScript) + Cloudflare Pages.
// Generates real HTML for every route with unique <title>, <meta>, canonical, OG/Twitter,
// LCP image preload, valid JSON-LD structured data, and dynamic sitemap.xml.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site } from '../src/data/site.js';
import {
  getPrerenderRoutes,
  getSeoForPath,
  robotsContent,
  buildLocalBusinessLd,
  buildWebSiteLd,
  buildBreadcrumbLd,
  buildServiceLd,
  buildFaqLd,
  buildProductLd,
} from '../src/data/seo.js';
import { serviceFaqs } from '../src/data/serviceFaqs.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildHead(route) {
  const seo = getSeoForPath(route);
  const canonical = seo.path === '/' ? site.url : `${site.url}${seo.path}`;
  const ogImage = seo.image.startsWith('http') ? seo.image : `${site.url}${seo.image}`;
  const ldBlocks = [buildLocalBusinessLd()];

  if (seo.path === '/') ldBlocks.push(buildWebSiteLd());
  if (seo.breadcrumb) ldBlocks.push(buildBreadcrumbLd(seo.breadcrumb));
  if (seo.serviceName) {
    ldBlocks.push(
      buildServiceLd({
        name: seo.serviceName,
        description: seo.description,
        path: seo.path,
        image: seo.image,
      })
    );
  }
  if (serviceFaqs[seo.path]) {
    const faqLd = buildFaqLd(serviceFaqs[seo.path]);
    if (faqLd) ldBlocks.push(faqLd);
  }
  if (seo.product) {
    ldBlocks.push(buildProductLd(seo.product));
  }

  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    seo.keywords ? `<meta name="keywords" content="${escapeHtml(seo.keywords)}" />` : '',
    `<meta name="robots" content="${robotsContent(seo.noindex)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    seo.preloadImage ? `<link rel="preload" as="image" href="${escapeHtml(seo.preloadImage)}" fetchpriority="high" />` : '',
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:site_name" content="${escapeHtml(site.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    ...ldBlocks.map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`),
  ];

  return lines.filter(Boolean).join('\n    ');
}

// Pictures on the page, for Google Images. Skips the logo.
function pageImages(html) {
  const found = [...html.matchAll(/<img[^>]*\ssrc="(\/(?:images|videos)\/[^"]+)"/g)].map((m) => m[1]);
  return [...new Set(found)];
}

async function run() {
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
  const { render } = await import(pathToFileURL(ssrEntry).href);
  const routes = getPrerenderRoutes();
  const today = new Date().toISOString().slice(0, 10);
  const sitemapUrls = [];

  for (const route of routes) {
    const appHtml = render(route);

    const head = buildHead(route);
    const html = template.replace('<!--app-head-->', head).replace('<!--app-html-->', appHtml);

    let outFile;
    if (route === '/') outFile = path.join(distDir, 'index.html');
    else if (route === '/404') outFile = path.join(distDir, '404.html');
    else outFile = path.join(distDir, `${route.replace(/^\//, '')}.html`);

    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, html, 'utf-8');

    const seo = getSeoForPath(route);
    if (!seo.noindex && route !== '/404') {
      sitemapUrls.push({
        loc: route === '/' ? site.url : `${site.url}${route}`,
        lastmod: today,
        changefreq: seo.changefreq || 'monthly',
        priority: seo.priority || '0.7',
        images: pageImages(appHtml),
      });
    }
    console.log(`Prerendered: ${route} -> ${path.relative(distDir, outFile)}`);
  }

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...sitemapUrls.map(
      (u) =>
        `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n${u.images
          .map((src) => `    <image:image><image:loc>${site.url}${src}</image:loc></image:image>\n`)
          .join('')}  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`Generated sitemap.xml with ${sitemapUrls.length} URLs.`);

  // Clean up temporary SSR bundle so dist/ stays clean for Cloudflare Pages.
  await fs.rm(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
