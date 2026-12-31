import { Link } from 'react-router-dom';
import { pages, site, whatsapp } from '../data/site.js';
import { services } from '../data/services.js';
import { Icon } from './bits.jsx';
import { EmailLink } from './contact.jsx';

const Tile = ({ name }) => <i className="tile"><Icon name={name} /></i>;
const pageIcons = { '/': 'home', '/about': 'about', '/services': 'services', '/gallery': 'gallery', '/contact': 'contact' };
const out = { target: '_blank', rel: 'noopener noreferrer' };

export default function Footer() {
  // A warm light follows the pointer across the footer.
  const light = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`);
  };
  return (
    <footer onPointerMove={light}>
      <div className="foot">
        <nav aria-labelledby="f-talk" className="talk"><h2 id="f-talk">Talk to us</h2>
          <a href={`tel:${site.tel}`}><Tile name="phone" /><b>{site.phone}</b></a>
          <EmailLink><Tile name="mail" /><b>{site.email}</b></EmailLink>
          <a href={whatsapp()} {...out}><Tile name="whatsapp" />WhatsApp</a>
          <a href={site.instagram} {...out}><Tile name="instagram" />Instagram</a>
          <a href={site.map} {...out}><Tile name="pin" /><address>{site.address.map((l) => <span key={l}>{l}</span>)}</address></a>
        </nav>
        <nav aria-labelledby="f-do"><h2 id="f-do">Services</h2>{services.map((s) => <Link key={s.id} to={`/services#${s.id}`}><Tile name={s.id} />{s.title}</Link>)}</nav>
        <nav aria-labelledby="f-go"><h2 id="f-go">Pages</h2>{pages.map((p) => <Link key={p.path} to={p.path}><Tile name={pageIcons[p.path]} />{p.label}</Link>)}</nav>
      </div>
      <Link to="/" className="sign" aria-label="VigrahaShala, home">
        <img src="/brand/logo-mark.png" alt="" width="719" height="656" loading="lazy" />
        <span aria-hidden="true">{[...'igrahaShala'].map((c, i) => <b key={i}>{c}</b>)}</span>
      </Link>
      <p>© 2026 Vigrahashala Private Limited</p>
    </footer>
  );
}
