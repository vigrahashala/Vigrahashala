import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { categories, products, categoryBySlug, formatPrice } from '../data/products.js';

export default function ProductsPage() {
  const { category } = useParams();
  const activeCat = category ? categoryBySlug(category) : null;
  const visible = activeCat ? products.filter((p) => p.category === activeCat.slug) : products;

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs
            items={
              activeCat
                ? [
                    { name: 'Home', href: '/' },
                    { name: 'Products', href: '/products' },
                    { name: activeCat.name, href: `/products/${activeCat.slug}` },
                  ]
                : [
                    { name: 'Home', href: '/' },
                    { name: 'Products', href: '/products' },
                  ]
            }
          />
          <span className="eyebrow">Catalogue</span>
          <h1>{activeCat ? activeCat.name : 'All products'}</h1>
          <p className="lede">
            {activeCat ? activeCat.blurb : 'Sample catalogue items built from studio works. Add pieces to your enquiry list for a quote.'}
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          <nav className="cat-pills" aria-label="Product categories">
            <Link to="/products" aria-current={!activeCat ? 'page' : undefined}>All</Link>
            {categories.map((c) => (
              <Link key={c.slug} to={`/products/${c.slug}`} aria-current={activeCat?.slug === c.slug ? 'page' : undefined}>
                {c.name}
              </Link>
            ))}
          </nav>

          <ul className="prod-grid">
            {visible.map((p) => (
              <li key={p.slug} className="prod-card">
                <Link to={`/product/${p.slug}`}>
                  <span className="frame">
                    <img src={p.images[0]} alt={p.name} width="640" height="800" loading="lazy" decoding="async" />
                  </span>
                  <div className="p-body">
                    {p.badge && <span className="p-badge">{p.badge}</span>}
                    <h3>{p.name}</h3>
                    <span className="p-price">{formatPrice(p.price)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
