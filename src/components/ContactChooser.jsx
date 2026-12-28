import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import UiIcon from './UiIcon.jsx';
import { site } from '../data/site.js';
import { getSeoForPath } from '../data/seo.js';
import { services, statuePages } from '../data/services.js';

// mailto: and tel: links often do nothing on a computer with no email or calling app set up. This catches
// every such link on the site: phones open their own app, computers get a choice of ways to reach us.

// The service or product the visitor is looking at, if any.
function pageTopic() {
  const seo = getSeoForPath(window.location.pathname);
  return new URLSearchParams(window.location.search).get('service') || seo.serviceName || seo.product?.name;
}

// Our own enquiry form, with the reply method (and the service, where the page has one) already chosen.
function formLink(reach) {
  const { pathname, search } = window.location;
  const path = pathname.replace(/\/+$/, '');
  const service = new URLSearchParams(search).get('service')
    || [...services, ...statuePages].find((s) => s.href === path)?.enquireAs
    || (path.startsWith('/product/') ? 'A product from the catalogue' : '');
  return `/contact?${new URLSearchParams({ ...(service && { service }), reach })}#brief`;
}

function emailChoices(to) {
  const topic = pageTopic();
  const subject = topic ? `Enquiry: ${topic}` : 'Message from vigrahashala.com';
  const [t, s, b] = [to, subject, 'Hello VigrahaShala,\r\n\r\n'].map(encodeURIComponent);
  return {
    title: 'Email us',
    value: to,
    copyLabel: 'Copy address',
    copiedLabel: 'Address copied',
    appHref: `mailto:${to}?subject=${s}&body=${b}`,
    form: { label: 'Fill in our enquiry form', icon: 'message', to: formLink('Email') },
    web: [
      { label: 'Open in Gmail', icon: 'mail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${t}&su=${s}&body=${b}` },
      { label: 'Open in Outlook.com', icon: 'mail', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${t}&subject=${s}&body=${b}` },
    ],
  };
}

function phoneChoices(tel) {
  const topic = pageTopic();
  const text = `Hello VigrahaShala, I have an enquiry${topic ? ` about: ${topic}` : '.'}`;
  return {
    title: 'Call us',
    value: site.phones.find((p) => p.tel === tel)?.label || tel,
    copyLabel: 'Copy number',
    copiedLabel: 'Number copied',
    appHref: `tel:${tel}`,
    form: { label: 'Request a call back', icon: 'phone', to: formLink('Phone call') },
    web: [
      { label: 'Chat on WhatsApp', icon: 'whatsapp', href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` },
    ],
  };
}

export default function ContactChooser() {
  const [choices, setChoices] = useState(null);
  const [copied, setCopied] = useState(false);
  const dialog = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="mailto:"], a[href^="tel:"]');
      if (!link || link.closest('.contact-dialog')) return;
      e.preventDefault();
      const [, kind, target] = link.getAttribute('href').match(/^(mailto|tel):([^?]*)/);
      const next = (kind === 'tel' ? phoneChoices : emailChoices)(decodeURIComponent(target));
      if (window.matchMedia('(pointer: coarse)').matches) {
        window.location.href = next.appHref;
        return;
      }
      setCopied(false);
      setChoices(next);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (choices && !dialog.current.open) dialog.current.showModal();
  }, [choices]);

  if (!choices) return null;

  const close = () => dialog.current.close();

  async function copy() {
    try {
      await navigator.clipboard.writeText(choices.value);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address or number is still shown above to select by hand.
    }
  }

  return (
    <dialog
      ref={dialog}
      className="contact-dialog"
      aria-labelledby="contact-dialog-title"
      onClose={() => dialog.current?.open || setChoices(null)} // the close event is late: ignore it if already reopened
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="contact-box">
        <button type="button" className="contact-close" aria-label="Close" onClick={close}>
          <UiIcon name="close" size={20} />
        </button>
        <h2 id="contact-dialog-title">{choices.title}</h2>
        <p className="contact-value">{choices.value}</p>
        {choices.web.map((w, i) => (
          <a key={w.label} className={`btn ${i === 0 ? 'btn-primary' : 'btn-ghost'}`} href={w.href} target="_blank" rel="noopener noreferrer" onClick={close}>
            <UiIcon name={w.icon} />{w.label}
          </a>
        ))}
        <Link className="btn btn-ghost" to={choices.form.to} onClick={close}>
          <UiIcon name={choices.form.icon} />{choices.form.label}
        </Link>
        <button type="button" className="btn btn-ghost" onClick={copy}>
          <UiIcon name={copied ? 'check' : 'copy'} />
          <span aria-live="polite">{copied ? choices.copiedLabel : choices.copyLabel}</span>
        </button>
      </div>
    </dialog>
  );
}
