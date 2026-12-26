import { useEffect } from 'react';
import { site } from '../data/site.js';
import { robotsContent } from '../data/seo.js';

// Client-side metadata sync on SPA route transitions.
// Build-time prerender (scripts/prerender.mjs) writes the exact same tags into raw static HTML.
export default function SeoHead({ title, description, path = '/', image = '/images/bronze-nandi-shiva-parvati.jpg', noindex = false }) {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector, attr, key, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };
    const canonicalUrl = path === '/' ? site.url : `${site.url}${path}`;
    const ogImage = image.startsWith('http') ? image : `${site.url}${image}`;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    setMeta('meta[name="robots"]', 'name', 'robots', robotsContent(noindex));
  }, [title, description, path, image, noindex]);

  return null;
}
