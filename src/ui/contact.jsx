import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';
import { email, site, whatsapp } from '../data/site.js';
import { Icon } from './bits.jsx';

// What the visitor is looking at now: { id, title } of a service, or null. The contact buttons write their message from it.
let topic = null;
const readers = new Set();
export const setTopic = (next) => { topic = next; readers.forEach((f) => f()); };
export const clearTopic = (id) => { if (topic?.id === id) setTopic(null); };
export const useTopic = () => useSyncExternalStore((f) => { readers.add(f); return () => readers.delete(f); }, () => topic, () => null);

export const greeting = (title) => `Hello VigrahaShala, ${title ? `I would like to ask about: ${title}.` : 'I have an enquiry.'}`;
export const subject = (title) => (title ? `Enquiry: ${title}` : 'Enquiry from the website');

// Opens the visitor's email app with the message started. It also copies the address, for people who have no email app set up.
export function EmailLink({ about, body, className, children = site.email, ...rest }) {
  const now = useTopic();
  const title = about ?? now?.title;
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => navigator.clipboard?.writeText(site.email).then(() => {
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(setCopied, 2500, false);
  }).catch(() => {});
  return (
    <a className={className} href={email(subject(title), body || greeting(title))} onClick={copy} {...rest}>
      {children}<span className={`copied ${copied ? 'on' : ''}`} role="status">{copied && 'Address copied'}</span>
    </a>
  );
}

// The round button in the corner opens WhatsApp, call and email.
export function Dock({ away }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const now = useTopic();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const out = (e) => { if (!root.current.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); root.current.querySelector('.float').focus(); } };
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key); };
  }, [open]);
  return (
    <div className={`dock ${away ? 'away' : ''} ${open ? 'open' : ''}`} ref={root}>
      <button type="button" className="float" aria-expanded={open} aria-controls="dock" aria-label={open ? 'Close contact options' : 'Contact us'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'whatsapp'} size={28} /></button>
      <div className="dock-list" id="dock">
        {now && <p>About: {now.title}</p>}
        <a href={whatsapp(greeting(now?.title))} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp</a>
        <a href={`tel:${site.tel}`}><Icon name="phone" />Call</a>
        <EmailLink><Icon name="mail" />Email</EmailLink>
      </div>
    </div>
  );
}
