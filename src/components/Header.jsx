import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import UiIcon from './UiIcon.jsx';
import { nav, site, showProducts } from '../data/site.js';
import { services, statuePages } from '../data/services.js';
import { bagCount } from '../utils/cart.js';

const navMeta = {
  '/': { icon: 'home', desc: 'Sculptures, monuments & studio' },
  '/products': { icon: 'grid', desc: 'Browse studio catalogue pieces' },
  '/services': { icon: 'layers', desc: 'Sculptures, props, printing, scanning & moulds' },
  '/about': { icon: 'info', desc: 'Our team, story & Manikonda studio' },
  '/contact': { icon: 'mail', desc: 'Call, WhatsApp or send your brief' },
};

export default function Header() {
  const { pathname } = useLocation();
  const clean = pathname.replace(/\/$/, '') || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [count, setCount] = useState(0);

  const isActive = (href) =>
    href === '/'
      ? clean === '/'
      : clean === href || clean.startsWith(`${href}/`) || (href === '/products' && clean.startsWith('/product')) || (href === '/services' && [...services, ...statuePages].some((s) => s.href === clean));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sync = () => setCount(bagCount());
    sync();
    window.addEventListener('bag:change', sync);
    return () => window.removeEventListener('bag:change', sync);
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`site-header on-night${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap bar">
        <Link to="/" className="home" aria-label="VigrahaShala home">
          <Logo sub />
        </Link>

        <nav className="links" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link to={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="right">
          {showProducts && (
            <Link className="quiet bag" to="/enquiry" aria-current={isActive('/enquiry') ? 'page' : undefined}>
              <UiIcon name="bag" size={16} />
              <span>List</span>
              {count > 0 && <span className="count">{count}</span>}
            </Link>
          )}
          <Link className="btn btn-primary cta" to="/contact">
            <span>Get a quote</span>
            <UiIcon name="arrowRight" size={16} className="cta-arrow" />
          </Link>
          <a
            className="mobile-wa-btn"
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <UiIcon name="whatsapp" size={20} />
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Dimmed backdrop scrim for mobile drawer */}
      <div
        className={`mobile-scrim${open ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

      <div id="mobile-menu" className={`mobile${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-scroll">
          <p className="mobile-label">Explore</p>
          <ul className="mobile-nav">
            {nav.map((n) => {
              const meta = navMeta[n.href] || { icon: 'compass', desc: '' };
              return (
                <li key={n.href}>
                  <Link to={n.href} aria-current={isActive(n.href) ? 'page' : undefined} tabIndex={open ? 0 : -1}>
                    <span className="m-ico"><UiIcon name={meta.icon} size={18} /></span>
                    <span className="m-copy">
                      <b>{n.label}</b>
                      {meta.desc && <span>{meta.desc}</span>}
                    </span>
                    <UiIcon name="chevronRight" size={18} className="m-chev" />
                  </Link>
                </li>
              );
            })}
            {showProducts && (
              <li>
                <Link to="/enquiry" aria-current={isActive('/enquiry') ? 'page' : undefined} tabIndex={open ? 0 : -1}>
                  <span className="m-ico"><UiIcon name="bag" size={18} /></span>
                  <span className="m-copy">
                    <b>Enquiry list{count > 0 ? ` (${count})` : ''}</b>
                    <span>Review selected catalogue items</span>
                  </span>
                  <UiIcon name="chevronRight" size={18} className="m-chev" />
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div className="m-actions">
          <Link to="/contact" className="btn btn-primary" tabIndex={open ? 0 : -1}>
            <span>Get a quote</span>
            <UiIcon name="arrowRight" size={16} />
          </Link>
          <div className="m-row">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="btn btn-wa"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              <UiIcon name="whatsapp" size={18} />
              <span>WhatsApp</span>
            </a>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost" tabIndex={open ? 0 : -1}>
              <UiIcon name="phone" size={17} />
              <span>Call studio</span>
            </a>
          </div>
          <p className="m-loc">
            <UiIcon name="mapPin" size={14} />
            <span>Manikonda, Hyderabad · Reply within 1 business day</span>
          </p>
        </div>
      </div>
    </header>
  );
}
