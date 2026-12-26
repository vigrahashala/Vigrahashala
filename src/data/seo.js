// Centralized On-Page & Technical SEO metadata and JSON-LD builders.
// Used identically by both the browser (SeoHead component) and scripts/prerender.mjs.
import { site, showProducts, indexProducts } from './site.js';
import { categories, products } from './products.js';

export function buildLocalBusinessLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#organization`,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    logo: `${site.url}/icon-512.png`,
    image: `${site.url}/images/bronze-nandi-shiva-parvati.jpg`,
    description: site.description,
    telephone: site.phones[0].tel,
    email: site.emails[0],
    areaServed: 'IN',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.address.mapUrl,
    founder: { '@type': 'Person', name: 'Kesava Rao Goli' },
    sameAs: [site.instagram],
  };
}

export function buildWebSiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    alternateName: site.legalName,
    url: site.url,
    inLanguage: 'en-IN',
    publisher: { '@id': `${site.url}/#organization` },
  };
}

export function buildBreadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.href === '/' ? site.url : `${site.url}${item.href}`,
    })),
  };
}

export function buildServiceLd({ name, description, path, image }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${site.url}${path}`,
    image: `${site.url}${image}`,
    serviceType: name,
    areaServed: { '@type': 'Country', name: 'India' },
    provider: { '@id': `${site.url}/#organization` },
  };
}

export function buildFaqLd(faqs) {
  if (!faqs || !faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.title,
      acceptedAnswer: { '@type': 'Answer', text: f.body },
    })),
  };
}

export function buildProductLd(product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((src) => `${site.url}${src}`),
    material: product.materials,
    brand: { '@type': 'Brand', name: site.name },
    url: `${site.url}/product/${product.slug}`,
    ...(product.price != null
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: product.price,
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
  };
}

// Lets Google show long text snippets and large pictures from our pages.
export const robotsContent = (noindex) =>
  noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

export const routeSeo = {
  '/': {
    title: 'VigrahaShala — Sculptures, Statues & 3D Printing Hyderabad',
    description: 'Custom bronze statues, temple idols, monuments, film props, 3D scanning and large-format 3D printing on our 100+ printer farm in Manikonda, Hyderabad.',
    keywords: '3D printing Hyderabad, 3D printing company in Hyderabad, 3D print farm, large 3D printing, statue makers in Hyderabad, custom statues, bronze statues, temple idols, monuments, sculpture studio Hyderabad',
    image: '/images/monuments/ekalavya-wide.jpg',
    preloadImage: '/images/monuments/ekalavya-wide.jpg',
    priority: '1.0',
    changefreq: 'weekly',
  },
  '/services': {
    title: 'Sculpture, 3D Printing & Casting Services · VigrahaShala',
    description: 'All VigrahaShala services on one page: custom sculptures and statues, film props, 3D printing, 3D scanning, moulds and batch casting in Hyderabad.',
    keywords: '3D printing services Hyderabad, bulk 3D printing, 3D modelling, 3D scanning, statue making, mould making, bronze casting, FRP casting, sculpture services Hyderabad',
    image: '/images/monuments/shivaji-wide.jpg',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/custom': {
    title: 'Custom Statues, Busts & Sculptures Hyderabad · VigrahaShala',
    description: 'Custom busts, devotional idols and monumental statues from 6 inch to 100 ft in bronze, brass, aluminium, FRP, resin or wood — crafted in Hyderabad.',
    keywords: 'custom statue makers Hyderabad, custom sculptures, bust from photo, memorial bust, family statue, mini statue',
    image: '/images/monuments/shivaji-wide.jpg',
    preloadImage: '/images/monuments/shivaji-wide.jpg',
    serviceName: 'Custom Sculptures, Idols & Statues',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Sculptures & Statues', href: '/custom' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/film-props': {
    title: 'Film Props, Miniatures & Trophies Studio · VigrahaShala',
    description: 'Hero props, weapons, set statues, temple miniatures and premiere trophies for films & OTT. Modeled from one picture, 3D printed and hand painted in Hyderabad.',
    keywords: 'film props makers Hyderabad, movie props, miniature makers, premiere trophies, prop weapons, set statues',
    image: '/images/work/kantara-wide.jpg',
    preloadImage: '/images/work/kantara-wide.jpg',
    serviceName: 'Film Props, Miniatures & Trophies',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Film & Props', href: '/film-props' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/3d-printing': {
    title: '3D Printing Service in Hyderabad, Any Size · VigrahaShala',
    description: '100+ FDM and 15 resin 3D printers in Hyderabad. Large monuments in sections and fine resin detail, printed fast day & night and finished by hand.',
    keywords: '3D printing service in Hyderabad, 3D printing company in Hyderabad, 3D print farm, bulk 3D printing, production 3D printing, large format 3D printing, large scale 3D printing, statue 3D printing, life-size 3D printing, FDM 3D printing, resin 3D printing, STL file printing, custom 3D printing, 3D printed trophies, 3D printed miniatures, architectural model 3D printing, 3D printed masters for casting',
    image: '/images/work/farm-wide.jpg',
    preloadImage: '/images/work/farm-wide.jpg',
    serviceName: 'Large-Format & Resin 3D Printing',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: '3D Printing', href: '/3d-printing' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/3d-scanning': {
    title: '3D Scanning Services in Hyderabad · VigrahaShala',
    description: 'EinScan Pro HD colour 3D scanning in Hyderabad for idols, temple carvings, portraits and monuments, with in-house auto-alignment and clean-up.',
    keywords: '3D scanning services in Hyderabad, idol scanning, temple 3D scanning, statue scanning, 3D scan of a person, scan to 3D print',
    image: '/images/work/scan-hanuman.jpg',
    preloadImage: '/images/work/scan-hanuman.jpg',
    serviceName: '3D Scanning & Digital Reconstruction',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: '3D Scanning', href: '/3d-scanning' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/moulds': {
    title: 'Silicone Moulds, FRP & Bronze Batch Casting · VigrahaShala',
    description: 'Silicone & FRP moulds and casting in FRP, resin, POP, bronze, brass and aluminium in Hyderabad. From one master to 2–1,000+ identical pieces.',
    keywords: 'silicone mould makers Hyderabad, mould making, resin casting, POP casting, batch casting, statue copies',
    image: '/images/work/ambedkar-batch.jpg',
    preloadImage: '/images/work/ambedkar-batch.jpg',
    serviceName: 'Silicone Moulds & Batch Casting',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Moulds & Casting', href: '/moulds' }],
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/bronze-statues': {
    title: 'Bronze Statue Makers in Hyderabad · VigrahaShala',
    description: 'Custom bronze statues in Hyderabad, from memorial busts to road circle monuments. Sculpted from your photos, lost-wax cast and finished by hand.',
    keywords: 'bronze statue makers in Hyderabad, bronze statue, bronze bust, bronze casting Hyderabad, memorial statue, lost-wax casting, statue sculptors',
    image: '/videos/work/bronze-busts.jpg',
    preloadImage: '/videos/work/bronze-busts.jpg',
    serviceName: 'Bronze Statues & Busts',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Bronze Statues', href: '/bronze-statues' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/frp-statues': {
    title: 'FRP & Fibre Statue Makers in Hyderabad · VigrahaShala',
    description: 'FRP and fibreglass statues made in Hyderabad. Light, strong and lower in cost than bronze, in natural colour, gold, marble or bronze look.',
    keywords: 'FRP statue makers in Hyderabad, fibre statue makers, fiber statue, fibreglass statue, FRP sculpture, life-size statue, FRP murals',
    image: '/images/ganesha-statue.jpg',
    preloadImage: '/images/ganesha-statue.jpg',
    serviceName: 'FRP & Fibre Statues',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'FRP & Fibre Statues', href: '/frp-statues' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/temple-idols': {
    title: 'Temple & God Idol Makers in Hyderabad · VigrahaShala',
    description: 'Custom temple and home idols from 6 inch to 30 ft in brass, bronze, FRP, resin or wood. Made to traditional proportions in Hyderabad, with your approval.',
    keywords: 'temple idol makers in Hyderabad, God idols, brass idols, bronze idols, custom Ganesha idol, deity statues, puja room idols',
    image: '/images/work/lakshmi-narayana.jpg',
    preloadImage: '/images/work/lakshmi-narayana.jpg',
    serviceName: 'Temple & God Idols',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Temple & God Idols', href: '/temple-idols' }],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/about': {
    title: 'About VigrahaShala — Hyderabad Sculpture Studio & Founder',
    description: 'Founded by sculptor and digital artist Kesava Rao Goli, VigrahaShala unites traditional Indian sculpture with 3D scanning, 100+ 3D printers and casting.',
    keywords: 'VigrahaShala, Kesava Rao Goli, Hyderabad sculptor, sculpture company Hyderabad, digital sculptor',
    image: '/images/founder-kesava.webp',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }],
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/contact': {
    title: 'Contact & Get a Quote · VigrahaShala Hyderabad',
    description: 'Commission an idol, statue, mural, prop, 3D print or 3D scan. Visit Manikonda, Hyderabad, call, WhatsApp or send your brief for a reply within one business day.',
    keywords: '3D printing quote Hyderabad, 3D printing cost, 3D printing price in Hyderabad, bulk 3D printing order, print my STL file, 3D printing in Manikonda, 3D printing company contact, custom 3D print order, 3D scanning quote, statue quote, statue makers in Manikonda, VigrahaShala contact',
    image: '/images/temple-model-night-2.jpg',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }],
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/privacy': {
    title: 'Privacy Policy · VigrahaShala',
    description: 'How Vigrahashala Private Limited collects, uses, stores and protects personal data, and how to request deletion.',
    image: '/images/bronze-nandi-shiva-parvati.jpg',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Privacy Policy', href: '/privacy' }],
    priority: '0.3',
    changefreq: 'yearly',
  },
  '/terms': {
    title: 'Terms of Use · VigrahaShala',
    description: 'Terms and conditions for using vigrahashala.com and ordering custom sculptures, prints, scans and castings.',
    image: '/images/bronze-nandi-shiva-parvati.jpg',
    breadcrumb: [{ name: 'Home', href: '/' }, { name: 'Terms of Use', href: '/terms' }],
    priority: '0.3',
    changefreq: 'yearly',
  },
  '/products': {
    title: 'Product Catalogue · VigrahaShala',
    description: 'Browse devotional idols, signature bronzes, busts, temple miniatures, collectibles and architectural reliefs crafted in Hyderabad.',
    image: '/images/bronze-nandi-shiva-parvati.jpg',
    noindex: !indexProducts,
    priority: '0.7',
    changefreq: 'weekly',
  },
  '/enquiry': {
    title: 'Enquiry List · VigrahaShala',
    description: 'Review your selected sculptures and send a combined enquiry to our Hyderabad studio.',
    image: '/images/bronze-nandi-shiva-parvati.jpg',
    noindex: true,
  },
  '/404': {
    title: 'Page Not Found · VigrahaShala',
    description: 'The requested page could not be found on vigrahashala.com.',
    image: '/images/bronze-nandi-shiva-parvati.jpg',
    noindex: true,
  },
};

export function getPrerenderRoutes() {
  const base = ['/', '/services', '/custom', '/film-props', '/3d-printing', '/3d-scanning', '/moulds', '/bronze-statues', '/frp-statues', '/temple-idols', '/about', '/contact', '/privacy', '/terms'];
  const catalogue = showProducts
    ? ['/products', '/enquiry', ...categories.map((c) => `/products/${c.slug}`), ...products.map((p) => `/product/${p.slug}`)]
    : [];
  return [...base, ...catalogue, '/404'];
}

export function getSeoForPath(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (routeSeo[clean]) return { path: clean, ...routeSeo[clean] };
  if (clean.startsWith('/products/')) {
    const slug = clean.split('/')[2];
    const cat = categories.find((c) => c.slug === slug);
    if (cat) {
      return {
        path: clean,
        title: `${cat.name} · VigrahaShala Catalogue`,
        description: cat.blurb,
        image: cat.image,
        noindex: !indexProducts,
        breadcrumb: [
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products' },
          { name: cat.name, href: clean },
        ],
      };
    }
  }
  if (clean.startsWith('/product/')) {
    const slug = clean.split('/')[2];
    const prod = products.find((p) => p.slug === slug);
    if (prod) {
      return {
        path: clean,
        title: `${prod.name} · VigrahaShala`,
        description: prod.description,
        image: prod.images[0],
        noindex: !indexProducts,
        product: prod,
        breadcrumb: [
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products' },
          { name: prod.name, href: clean },
        ],
      };
    }
  }
  return { path: '/404', ...routeSeo['/404'] };
}
