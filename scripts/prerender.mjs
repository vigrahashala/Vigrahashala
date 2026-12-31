// After the build: writes every page as ready HTML, so search engines and slow phones get the text at once.
import fs from 'node:fs';
import { pages, render, site } from '../dist-ssr/server.js';

const shell = fs.readFileSync('dist/index.html', 'utf8');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const write = (file, path, title, about, extra = '') => fs.writeFileSync(`dist/${file}`, shell
  .replace('<!--app-->', () => render(path))
  .replace('<!--head-->', () => `<title>${esc(title)}</title><meta name="description" content="${esc(about)}" />
    <meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(about)}" /><meta property="og:type" content="website" />
    <meta property="og:image" content="${site.url}/images/journey/finish.jpg" />${extra}`));

for (const p of pages) {
  write(p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`, p.path, p.title, p.about, `<link rel="canonical" href="${site.url}${p.path}" />`
    + (p.path === '/' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'LocalBusiness', name: site.name, url: site.url, telephone: site.tel, email: site.email, image: `${site.url}/images/journey/finish.jpg`, address: { '@type': 'PostalAddress', streetAddress: site.address[0], addressLocality: 'Hyderabad', addressRegion: 'Telangana', postalCode: '500089', addressCountry: 'IN' }, sameAs: [site.instagram] })}</script>` : ''));
}
write('404.html', '/404', 'Page not found | VigrahaShala', 'This page is not here.', '<meta name="robots" content="noindex" />');
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${site.url}${p.path}</loc></url>`).join('')}</urlset>\n`);
fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Wrote ${pages.length} pages, 404.html and sitemap.xml`);
