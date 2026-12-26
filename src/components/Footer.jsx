import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import UiIcon from './UiIcon.jsx';
import { site, showProducts } from '../data/site.js';
import { services, statuePages } from '../data/services.js';
import { categories } from '../data/products.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer on-night">
      <div className="wrap"><p className="f-tag">{site.tagline}</p></div>
      <div className={`wrap top${showProducts ? ' has-products' : ''}`}>
        <div className="brand">
          <Link to="/" className="f-home" aria-label="VigrahaShala home">
            <Logo size="lg" />
          </Link>
          <p>Sculpture design and making in Hyderabad, from miniatures to monuments.</p>
          <div className="f-social">
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <UiIcon name="whatsapp" size={18} />
              <span>WhatsApp</span>
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              <UiIcon name="instagram" size={18} />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="f-col">
          <h2>Services</h2>
          <ul>
            {[...services, ...statuePages].map((s) => (
              <li key={s.href}><Link to={s.href}>{s.label}</Link></li>
            ))}
          </ul>
        </div>

        {showProducts && (
          <div className="f-col">
            <h2>Products</h2>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}><Link to={`/products/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
        )}

        <div className="f-col f-company">
          <h2>Company</h2>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/services">All services</Link></li>
            {showProducts && <li><Link to="/products">All products</Link></li>}
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>

        <div className="f-contact">
          <h2>Talk to us</h2>
          <ul>
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`}>
                  <span className="f-ico"><UiIcon name="phone" size={16} /></span>
                  <span>{p.label}</span>
                </a>
              </li>
            ))}
            {site.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`}>
                  <span className="f-ico"><UiIcon name="mail" size={16} /></span>
                  <span>{email}</span>
                </a>
              </li>
            ))}
            <li className="f-visit">
              <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">
                <span className="f-ico"><UiIcon name="mapPin" size={16} /></span>
                <span>
                  <span className="f-address">
                    {site.address.lines.map((l) => <span key={l}>{l}</span>)}
                  </span>
                  <b>Get directions</b>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap base">
        <span>© {year} {site.legalName}</span>
        <span className="legal">
          <Link to="/terms">Terms of use</Link>
          <Link to="/privacy">Privacy policy</Link>
        </span>
      </div>
    </footer>
  );
}
