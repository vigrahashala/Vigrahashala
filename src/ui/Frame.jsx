import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { pages, site } from '../data/site.js';
import { Icon, calm } from './bits.jsx';
import Footer from './Footer.jsx';
import { ProjectPopup } from './Project.jsx';
import { Dock, EmailLink, useTopic } from './contact.jsx';

export const Logo = () => <Link className="logo" to="/"><img src="/brand/logo-mark-240.png" alt="" width="240" height="219" />VigrahaShala</Link>;

// The top bar, header and footer that every page shares.
export default function Frame() {
  const { pathname, hash } = useLocation();
  const topic = useTopic();
  const [open, setOpen] = useState(false);
  const up = useRef(null);
  const [away, setAway] = useState(false); // scrolled past the first screen
  const [down, setDown] = useState(false); // still reading downwards
  // Cards marked data-tilt lean towards the pointer in 3D and catch a little light.
  useEffect(() => {
    if (calm() || !window.matchMedia('(hover: hover)').matches) return undefined;
    let now = null;
    const lean = (e) => {
      const card = e.target.closest?.('[data-tilt]');
      if (now && now !== card) ['--rx', '--ry'].forEach((v) => now.style.removeProperty(v));
      now = card;
      if (!card) return;
      const b = card.getBoundingClientRect();
      const [x, y] = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height];
      card.style.setProperty('--ry', `${((x - 0.5) * 9).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
      card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    };
    document.addEventListener('pointermove', lean, { passive: true });
    return () => document.removeEventListener('pointermove', lean);
  }, []);
  useEffect(() => {
    let last = window.scrollY;
    const look = () => {
      const y = window.scrollY;
      const end = y + window.innerHeight > document.documentElement.scrollHeight - 200;
      if (end || Math.abs(y - last) > 6) { setDown(!end && y > last); last = y; }
      setAway(window.scrollY > window.innerHeight * 0.7);
      up.current.style.setProperty('--p', window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1));
    };
    look();
    window.addEventListener('scroll', look, { passive: true });
    return () => window.removeEventListener('scroll', look);
  }, []);
  useEffect(() => {
    setOpen(false);
    document.title = pages.find((p) => p.path === pathname)?.title || 'Page not found | VigrahaShala';
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView(); else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <a href={site.map} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={15} />Manikonda, Hyderabad</a>
        <span>
          <a href={`tel:${site.tel}`}><Icon name="phone" size={15} />{site.phone}</a>
          <EmailLink><Icon name="mail" size={15} />{site.email}</EmailLink>
        </span>
      </div>
      <header className={open ? 'open' : ''}>
        <Logo />
        <nav id="menu" aria-label="Main">
          {pages.map((p) => <NavLink key={p.path} to={p.path} end>{p.label}</NavLink>)}
        </nav>
        <Link className="btn red small" to={topic ? `/contact?about=${topic.id}` : '/contact'}>Get a quote</Link>
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={26} /></button>
        <i className="read" />
      </header>
      <main id="main"><Outlet /></main>
      <Footer />
      <button ref={up} type="button" className={`up ${away ? 'away' : ''} ${down ? 'down' : ''} ${pathname === '/contact' ? 'low' : ''}`} aria-label="Go to the top" onClick={() => { window.scrollTo({ top: 0 }); document.querySelector('.logo').focus({ preventScroll: true }); }}><Icon name="up" size={22} /></button>
      <ProjectPopup />
      {pathname !== '/contact' && <Dock away={away} />}
    </>
  );
}
