import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { site } from '../data/site.js';
import { readBag, setBagQty, clearBag } from '../utils/cart.js';

export default function EnquiryPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const sync = () => setItems(readBag());
    sync();
    window.addEventListener('bag:change', sync);
    return () => window.removeEventListener('bag:change', sync);
  }, []);

  const waMessage = [
    'Hello VigrahaShala, I would like a quote for:',
    ...items.map((i) => `- ${i.qty}x ${i.name}${i.size ? ` (${i.size})` : ''}${i.finish ? ` — ${i.finish}` : ''}`),
  ].join('\n');
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Enquiry List', href: '/enquiry' }]} />
          <span className="eyebrow">Enquiry List</span>
          <h1>Your selected pieces</h1>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          {items.length === 0 ? (
            <div className="panel" style={{ padding: 32, background: 'var(--surface)', borderRadius: 'var(--r-lg)', border: '1px solid var(--line)' }}>
              <p>Your enquiry list is empty.</p>
              <div className="btn-row" style={{ marginTop: 16 }}>
                <Link className="btn btn-primary" to="/products">Browse products</Link>
                <Link className="btn btn-ghost" to="/contact">Send a custom brief</Link>
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 20 }}>
              <ul className="bag-list">
                {items.map((item, idx) => (
                  <li key={`${item.slug}-${item.size}-${item.finish}`}>
                    <img src={item.image} alt={item.name} width="80" height="80" />
                    <div>
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: 'var(--fs-small)', color: 'var(--text-2)' }}>
                        {[item.size, item.finish].filter(Boolean).join(' · ') || 'Standard'}
                      </div>
                    </div>
                    <div className="bag-qty">
                      <button type="button" aria-label="Decrease quantity" onClick={() => setBagQty(idx, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => setBagQty(idx, item.qty + 1)}>+</button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="btn-row">
                <a className="btn btn-primary" href={waHref} target="_blank" rel="noopener noreferrer">Send list on WhatsApp</a>
                <button type="button" className="btn btn-ghost" onClick={clearBag}>Clear list</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
