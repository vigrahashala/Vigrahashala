import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { productBySlug, categoryBySlug, formatPrice } from '../data/products.js';
import { addToBag } from '../utils/cart.js';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? productBySlug(slug) : null;
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(product?.sizes?.[0] || '');
  const [finish, setFinish] = useState(product?.finishes?.[0] || '');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <NotFoundPage />;
  const cat = categoryBySlug(product.category);

  function handleAdd() {
    addToBag({
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      size: size || undefined,
      finish: finish || undefined,
      qty: Number(qty) || 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  }

  return (
    <section className="section-tight">
      <div className="wrap">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Products', href: '/products' },
            ...(cat ? [{ name: cat.name, href: `/products/${cat.slug}` }] : []),
            { name: product.name, href: `/product/${product.slug}` },
          ]}
        />

        <div className="pd-grid" style={{ marginTop: 24 }}>
          <div className="pd-gallery">
            <figure className="frame">
              <img src={product.images[imgIdx]} alt={product.name} width="800" height="1000" fetchPriority="high" />
            </figure>
            {product.images.length > 1 && (
              <div className="pd-thumbs">
                {product.images.map((src, i) => (
                  <button
                    type="button"
                    key={src}
                    className={i === imgIdx ? 'is-active' : undefined}
                    onClick={() => setImgIdx(i)}
                    aria-label={`Show image ${i + 1}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pd-info">
            {product.badge && <span className="o-tag">{product.badge}</span>}
            <h1>{product.name}</h1>
            <p className="lede">{formatPrice(product.price)}</p>
            <p>{product.description}</p>
            <p><strong>Materials:</strong> {product.materials}</p>

            <div className="pd-opts">
              {product.sizes?.length > 0 && (
                <label>
                  Size
                  <select value={size} onChange={(e) => setSize(e.target.value)}>
                    {product.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
              )}
              {product.finishes?.length > 0 && (
                <label>
                  Finish
                  <select value={finish} onChange={(e) => setFinish(e.target.value)}>
                    {product.finishes.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </label>
              )}
              <label>
                Quantity
                <input type="number" min="1" max="1000" value={qty} onChange={(e) => setQty(e.target.value)} />
              </label>
            </div>

            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={handleAdd}>
                {added ? 'Added to enquiry list' : 'Add to enquiry list'}
              </button>
              <Link className="btn btn-ghost" to="/enquiry">View enquiry list</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
