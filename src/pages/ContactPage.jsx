import { useEffect, useState } from 'react';
import { useLocation, useSearchParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import UiIcon from '../components/UiIcon.jsx';
import { site, showProducts } from '../data/site.js';
import { authEnabled, currentUser, saveEnquiry } from '../utils/supabase.js';

const formKey = import.meta.env?.PUBLIC_WEB3FORMS_KEY || '';
const saves = Boolean(formKey || authEnabled);

const hints = {
  '': 'Subject, where it will be placed, finish, quantity, any references…',
  'A product from the catalogue': 'Which piece, the size and finish you want, and how many…',
  'Sculpture or statue': 'Deity or person, size, where it will stand, finish, how many pieces, your deadline…',
  'Bronze statue': 'Who it is of, the height, where it will stand, how many pieces, your deadline…',
  'FRP statue': 'Who or what it is of, the height, indoors or outdoors, the finish, how many pieces…',
  'Temple or home idol': 'Which deity, the height, the material, for a temple or a home, how many…',
  'Film prop or miniature': 'What the props or miniatures are, sizes, how many, and your shoot date…',
  '3D printing': 'What you want printed, the size, how many, and the finish you need…',
  '3D scanning': 'What you want scanned, its size, where it is, and what the scan is for…',
  'Moulds or casting': 'What you want copied, its size, how many copies and the material…',
  'Not sure yet': 'Tell us what you have in mind and we will suggest the best way to make it…',
};

const waBase = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello VigrahaShala, I have an enquiry.')}`;

const quick = [
  {
    title: 'WhatsApp',
    body: 'Fastest. Send photos and files.',
    action: 'Chat now',
    href: waBase,
    icon: 'whatsapp',
    tone: 'wa',
    badge: 'Fastest',
    external: true,
  },
  {
    title: 'Call',
    body: site.phones[0].label,
    action: 'Call now',
    href: `tel:${site.phones[0].tel}`,
    icon: 'phone',
    tone: 'accent',
  },
  {
    title: 'Email',
    body: site.emails[0],
    action: 'Write to us',
    href: `mailto:${site.emails[0]}`,
    icon: 'mail',
    tone: 'accent',
  },
  {
    title: 'Visit',
    body: 'Manikonda, Hyderabad',
    action: 'Get directions',
    href: site.address.mapUrl,
    icon: 'mapPin',
    tone: 'accent',
    external: true,
  },
];

const reachOptions = [
  { value: 'WhatsApp', icon: 'whatsapp' },
  { value: 'Phone call', icon: 'phone' },
  { value: 'Email', icon: 'mail' },
];

const nextSteps = [
  { title: 'We reply', body: 'Within one business day, with questions or a first idea.' },
  { title: 'Approach & estimate', body: 'Size, material, finish, timeline and cost, agreed with you.' },
  { title: 'You approve', body: 'Nothing is made until you are happy with the plan.' },
];

export default function ContactPage() {
  const [params] = useSearchParams();
  const { hash, key } = useLocation();
  const [service, setService] = useState('');
  const [email, setEmail] = useState('');
  const [reach, setReach] = useState(reachOptions[0].value);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    const pre = params.get('service');
    if (pre && pre in hints) setService(pre);
    const how = params.get('reach');
    if (reachOptions.some((r) => r.value === how)) setReach(how);
  }, [params]);

  // Links to #brief open at the form, also when the visitor is already on this page.
  useEffect(() => {
    if (hash === '#brief') document.getElementById('brief').scrollIntoView({ behavior: 'instant' });
  }, [hash, key]);

  useEffect(() => {
    if (!authEnabled) return;
    currentUser().then((u) => {
      if (u?.email) setEmail((prev) => prev || u.email);
    });
  }, []);

  async function handleCopy(value, key) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? '' : curr)), 2000);
    } catch {
      // Clipboard unavailable in restricted browser context — ignore silently.
    }
  }

  const hideMaterial = service === '3D scanning';

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (hideMaterial) data.delete('material');
    if (data.get('botcheck')) return;

    const val = (k) => String(data.get(k) || '').trim();
    const lines = ['Hello VigrahaShala, new enquiry:'];
    for (const [k, v] of data.entries()) {
      if (v && !['subject', 'botcheck'].includes(k)) {
        lines.push(`${k === 'reach' ? 'Reach me by' : k[0].toUpperCase() + k.slice(1)}: ${v}`);
      }
    }
    const buildWa = (ref) =>
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent((ref ? [`${lines[0]} (${ref})`, ...lines.slice(1)] : lines).join('\n'))}`;

    if (!authEnabled && !formKey) {
      const waUrl = buildWa(null);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setResult({ kind: 'ok', text: 'WhatsApp opened with your enquiry. Press send there.', wa: waUrl, waLabel: 'Open WhatsApp again' });
      return;
    }

    setSubmitting(true);
    const details = {};
    for (const k of ['size', 'material', 'timeline', 'reach']) {
      if (val(k)) details[k] = val(k);
    }

    const ref = await saveEnquiry({
      kind: 'contact',
      name: val('name'),
      phone: val('phone'),
      email: val('email'),
      city: val('city'),
      service: val('service'),
      details,
      message: val('message'),
    });

    let sent = false;
    if (formKey) {
      try {
        data.set('access_key', formKey);
        if (ref) data.set('subject', `New enquiry ${ref} from vigrahashala.com`);
        const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
        const json = await res.json();
        sent = Boolean(json.success);
      } catch {
        sent = false;
      }
    }

    const user = authEnabled ? await currentUser() : null;
    setSubmitting(false);

    if (ref || sent) {
      form.reset();
      setService('');
      setReach(reachOptions[0].value);
      setResult({
        kind: 'ok',
        text: ref
          ? `Thank you. Your enquiry ${ref} has reached the studio. We reply within one business day.`
          : 'Thank you. Your enquiry has reached the studio. We reply within one business day.',
        wa: buildWa(ref),
        waLabel: 'Send photos on WhatsApp',
        track: Boolean(ref && user),
      });
    } else {
      setResult({
        kind: 'err',
        text: 'We could not send that from the website. Please send it on WhatsApp instead.',
        wa: buildWa(ref),
        waLabel: 'Send on WhatsApp',
      });
    }
  }

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }]} />
          <span className="eyebrow">Contact</span>
          <h1>Let&apos;s bring your idea <span className="accent">to form.</span></h1>
          <p className="lede">
            Share photos, sketches or drawings and a few details. We reply within one business day with an approach, timeline and estimate.
          </p>
        </div>
      </section>

      <section className="section-tight quick-wrap">
        <ul className="wrap quick">
          {quick.map((q) => (
            <li key={q.title}>
              <a
                className={`quick-card${q.tone === 'wa' ? ' is-wa' : ''}`}
                href={q.href}
                target={q.external ? '_blank' : undefined}
                rel={q.external ? 'noopener noreferrer' : undefined}
              >
                <div className="quick-top">
                  <span className={`quick-ico${q.tone === 'wa' ? ' is-wa' : ''}`}>
                    <UiIcon name={q.icon} size={22} />
                  </span>
                  {q.badge && <span className="quick-badge">{q.badge}</span>}
                </div>
                <b>{q.title}</b>
                <span>{q.body}</span>
                <em>
                  <span>{q.action}</span>
                  <UiIcon name={q.external ? 'external' : 'arrowRight'} size={15} className="q-arrow" />
                </em>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-tight">
        <div className="wrap contact-layout">
          <form id="brief" className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="f-head">
              <div className="f-head-row">
                <span className="f-ico">
                  <UiIcon name="message" size={20} />
                </span>
                <div>
                  <h2>Send your brief</h2>
                  <p>Fields marked <span className="req">*</span> are needed. The rest help us quote faster.</p>
                </div>
              </div>
              <span className="reply-pill">
                <UiIcon name="clock" size={14} />
                <span>Replies in 1 business day</span>
              </span>
            </div>
            <input type="hidden" name="subject" value="New enquiry from vigrahashala.com" />
            <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" />

            <div className="row">
              <label>
                <span>Name <span className="req">*</span></span>
                <input name="name" required autoComplete="name" placeholder="Your full name" />
              </label>
              <label>
                <span>Phone / WhatsApp <span className="req">*</span></span>
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[+0-9 ()-]{10,}"
                  title="A phone number with at least 10 digits"
                  placeholder="+91 98765 43210"
                />
              </label>
            </div>

            <div className="row">
              <label>
                <span>Email{reach === 'Email' && <> <span className="req">*</span></>}</span>
                <input
                  name="email"
                  type="email"
                  required={reach === 'Email'}
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label>
                <span>City</span>
                <input name="city" autoComplete="address-level2" placeholder="Hyderabad, Bengaluru…" />
              </label>
            </div>

            <fieldset className="reach">
              <legend>Best way to reach you</legend>
              <div className="pills">
                {reachOptions.map((r) => (
                  <label className="pill" key={r.value}>
                    <input type="radio" name="reach" value={r.value} checked={reach === r.value} onChange={() => setReach(r.value)} />
                    <span>
                      <UiIcon name={r.icon} size={16} />
                      <span>{r.value}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="row">
              <label>
                <span className="lbl-ico"><UiIcon name="layers" size={14} />What do you need?</span>
                <select name="service" value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="">Choose one</option>
                  {showProducts && <option>A product from the catalogue</option>}
                  <option>Sculpture or statue</option>
                  <option>Bronze statue</option>
                  <option>FRP statue</option>
                  <option>Temple or home idol</option>
                  <option>Film prop or miniature</option>
                  <option>3D printing</option>
                  <option>3D scanning</option>
                  <option>Moulds or casting</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>
                <span className="lbl-ico"><UiIcon name="ruler" size={14} />Approximate size</span>
                <select name="size" defaultValue="">
                  <option value="">Choose one</option>
                  <option>Miniature (under 30 cm)</option>
                  <option>Tabletop (30 cm – 1 m)</option>
                  <option>Life-size (1 – 2.5 m)</option>
                  <option>Monumental (above 2.5 m)</option>
                </select>
              </label>
            </div>

            <div className="row">
              <label hidden={hideMaterial}>
                <span className="lbl-ico"><UiIcon name="shield" size={14} />Material</span>
                <select name="material" defaultValue="">
                  <option value="">Choose one</option>
                  <option>Bronze / brass</option>
                  <option>FRP / fibreglass</option>
                  <option>Resin / 3D print</option>
                  <option>CNC foam</option>
                  <option>Wood / POP</option>
                  <option>Open to suggestion</option>
                </select>
              </label>
              <label>
                <span className="lbl-ico"><UiIcon name="calendar" size={14} />Timeline</span>
                <select name="timeline" defaultValue="">
                  <option value="">Choose one</option>
                  <option>Urgent (under 2 weeks)</option>
                  <option>2 – 6 weeks</option>
                  <option>1 – 3 months</option>
                  <option>Flexible</option>
                </select>
              </label>
            </div>

            <label>
              <span>Tell us about the project <span className="req">*</span></span>
              <textarea name="message" rows="5" required placeholder={hints[service] || hints['']} />
            </label>

            <div className="note-box">
              <span className="note-ico"><UiIcon name="camera" size={18} /></span>
              <p className="note">Have photos, drawings or a 3D file? Send them on WhatsApp after submitting. It&apos;s the quickest way.</p>
            </div>

            <div className="submit-row">
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                <UiIcon name={saves ? 'send' : 'whatsapp'} size={18} />
                <span>{submitting ? 'Sending…' : saves ? 'Send enquiry' : 'Send enquiry on WhatsApp'}</span>
              </button>
              <span className="safe-hint">
                <UiIcon name="shield" size={15} />
                <span>Your brief stays private</span>
              </span>
            </div>

            <div className="form-status" role="status" aria-live="polite">
              {result && (
                <>
                  <p className={result.kind}>
                    <UiIcon name={result.kind === 'ok' ? 'check' : 'info'} size={18} />
                    <span>{result.text}</span>
                  </p>
                  <a className={`btn ${result.kind === 'ok' ? 'btn-ghost' : 'btn-primary'}`} href={result.wa} target="_blank" rel="noopener noreferrer">
                    <UiIcon name="whatsapp" size={18} />
                    <span>{result.waLabel}</span>
                  </a>
                  {result.track && (
                    <Link className="link-arrow" to="/account">
                      <span>Track it in your account</span>
                      <UiIcon name="arrowRight" size={16} />
                    </Link>
                  )}
                </>
              )}
            </div>
          </form>

          <aside className="contact-info">
            <div className="info-card">
              <h2>
                <UiIcon name="compass" size={15} />
                <span>What happens next</span>
              </h2>
              <ol>
                {nextSteps.map((n) => (
                  <li key={n.title}><b>{n.title}</b><span>{n.body}</span></li>
                ))}
              </ol>
            </div>

            <div className="info-card">
              <h2>
                <UiIcon name="mapPin" size={15} />
                <span>Studio</span>
              </h2>
              <figure className="frame studio-pic">
                <img src="/images/work/farm-row.jpg" alt="Rows of 3D printers at work in our Hyderabad studio" width="1200" height="675" loading="lazy" decoding="async" />
              </figure>
              <address>{site.address.lines.map((l) => <span key={l}>{l}</span>)}</address>
              <a className="link-arrow" href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">
                <span>Open in Google Maps</span>
                <UiIcon name="external" size={15} />
              </a>
              <p className="small visit-note">
                <UiIcon name="clock" size={14} />
                <span>Please call or WhatsApp before you visit.</span>
              </p>
            </div>

            <div className="info-card">
              <h2>
                <UiIcon name="phone" size={15} />
                <span>Call</span>
              </h2>
              <ul className="direct-list">
                {site.phones.map((p) => {
                  const key = `tel-${p.tel}`;
                  const copied = copiedKey === key;
                  return (
                    <li key={p.tel}>
                      <a className="big" href={`tel:${p.tel}`}>{p.label}</a>
                      <button
                        type="button"
                        className={`copy-btn${copied ? ' is-copied' : ''}`}
                        onClick={() => handleCopy(p.label, key)}
                        aria-label={copied ? `Copied ${p.label}` : `Copy ${p.label}`}
                        title={copied ? 'Copied!' : 'Copy number'}
                      >
                        <UiIcon name={copied ? 'check' : 'copy'} size={15} />
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="info-card">
              <h2>
                <UiIcon name="mail" size={15} />
                <span>Email</span>
              </h2>
              <ul className="direct-list">
                {site.emails.map((em) => {
                  const key = `em-${em}`;
                  const copied = copiedKey === key;
                  return (
                    <li key={em}>
                      <a className="big" href={`mailto:${em}`}>{em}</a>
                      <button
                        type="button"
                        className={`copy-btn${copied ? ' is-copied' : ''}`}
                        onClick={() => handleCopy(em, key)}
                        aria-label={copied ? `Copied ${em}` : `Copy ${em}`}
                        title={copied ? 'Copied!' : 'Copy email'}
                      >
                        <UiIcon name={copied ? 'check' : 'copy'} size={15} />
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="btn-row side-btns">
              <a className="btn btn-wa" href={waBase} target="_blank" rel="noopener noreferrer">
                <UiIcon name="whatsapp" size={18} />
                <span>WhatsApp us</span>
              </a>
              <a className="btn btn-ghost" href={site.instagram} target="_blank" rel="noopener noreferrer">
                <UiIcon name="instagram" size={18} />
                <span>Instagram</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
