// Lightweight post-build SEO verifier: checks every prerendered HTML file and media path.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPrerenderRoutes } from '../src/data/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function run() {
  const routes = getPrerenderRoutes();
  let issues = 0;

  for (const route of routes) {
    const file =
      route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.replace(/^\//, '')}.html`;
    const full = path.join(distDir, file);
    if (!(await exists(full))) {
      console.error(`MISSING HTML: ${file}`);
      issues++;
      continue;
    }
    const html = await fs.readFile(full, 'utf-8');
    const checks = [
      ['title', /<title>.+?<\/title>/],
      ['description', /<meta name="description" content=".+?"/],
      ['canonical', /<link rel="canonical" href="https:\/\/www\.vigrahashala\.com/],
      ['og:image', /<meta property="og:image" content="https:\/\/www\.vigrahashala\.com/],
      ['json-ld', /<script type="application\/ld\+json">/],
    ];
    for (const [label, re] of checks) {
      if (!re.test(html)) {
        console.error(`FAIL [${route}] missing ${label}`);
        issues++;
      }
    }

    const is404 = route === '/404';
    if (is404 && !/noindex,\s*nofollow/.test(html)) {
      console.error(`FAIL [${route}] 404 page missing noindex, nofollow`);
      issues++;
    }

    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    if (!is404 && h1Count !== 1) {
      console.error(`FAIL [${route}] expected 1 <h1>, found ${h1Count}`);
      issues++;
    }
  }

  const sitemapExists = await exists(path.join(distDir, 'sitemap.xml'));
  if (!sitemapExists) {
    console.error('MISSING sitemap.xml');
    issues++;
  }

  if (issues > 0) {
    console.error(`SEO check finished with ${issues} issue(s).`);
    process.exit(1);
  }
  console.log(`SEO check PASSED for all ${routes.length} routes + sitemap.xml!`);
}

run();
