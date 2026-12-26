import { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { team, capabilities, audiences, clients, site } from '../data/site.js';

const collage = [
  { cls: 'big', src: '/images/monuments/buddha.jpg', title: 'Bronze standing Buddha in a lake' },
  { cls: '', src: '/images/work/mini-temple.jpg', title: 'Lit temple miniature' },
  { cls: '', src: '/images/work/print-colour-tall.jpg', title: 'Tall statue printed in colourful parts' },
  { cls: 'tall', src: '/images/monuments/ayyappa.jpg', title: 'Lord Ayyappa statue in a temple courtyard' },
  { cls: '', src: '/images/work/brass-batch.jpg', title: 'Brass idols from one mould' },
  { cls: 'wide', src: '/images/work/mini-terrain-grey.jpg', title: 'Large terrain miniature before painting' },
  { cls: '', src: '/images/kantara-trophy-statue.jpg', title: 'Kantara trophy' },
  { cls: '', src: '/images/work/goddess-face.jpg', title: 'Goddess face, printed master' },
  { cls: 'tall', src: '/images/monuments/shivaji.jpg', title: 'Chhatrapati Shivaji on horseback' },
  { cls: '', src: '/images/work/trophies-gold.jpg', title: 'Gold finish trophies' },
  { cls: '', src: '/images/work/shiva-green.jpg', title: 'Shiva head fresh off the printer' },
  { cls: 'wide', src: '/images/monuments/thoranam.jpg', title: 'Kakatiya Thoranam with the national flag' },
  { cls: '', src: '/images/bronze-nandi-shiva-parvati.jpg', title: 'Shiva and Parvathi on Nandi, bronze' },
  { cls: '', src: '/images/work/statue-green.jpg', title: 'Life-size statue, printed' },
  { cls: '', src: '/images/work/horse-white.jpg', title: 'Horse, printed master' },
  { cls: '', src: '/images/work/relief-paint.jpg', title: 'Temple relief being painted' },
  { cls: '', src: '/images/work/ambedkar-gold-mini.jpg', title: 'Mini statue in gold finish' },
];

export default function AboutPage() {
  const [lbIndex, setLbIndex] = useState(null);
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }]} />
          <span className="eyebrow">About VigrahaShala</span>
          <h1>Preserve heritage. <span className="accent">Embrace technology.</span></h1>
          <p className="lede">
            VigrahaShala Private Limited is a sculpture studio and factory in Hyderabad. We sculpt digitally, 3D scan, 3D print,
            mould, cast and finish statues, from a 6 inch idol to a 100 foot monument.
          </p>
        </div>
      </section>

      <section className="collage" aria-label="Some of our work">
        <div className="wrap">
          <ul className="mosaic">
            {collage.map((c, idx) => (
              <li key={c.src} className={c.cls}>
                <button type="button" className="lb-trigger" style={{ height: '100%' }} onClick={() => setLbIndex(idx)} aria-label={`Enlarge: ${c.title}`}>
                  <img src={c.src} alt={c.title} width="600" height="600" loading="lazy" decoding="async" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="s-stats">
        <ul className="wrap">
          <li><b>100+</b><span>3D printers in our own farm</span></li>
          <li><b>55 ft</b><span>our tallest statue so far</span></li>
          <li><b>1,000s</b><span>of pieces delivered</span></li>
          <li><b>1,000</b><span>copies cast from one master</span></li>
          <li><b>In-house</b><span>sculpt, scan, print, mould, cast, finish</span></li>
        </ul>
      </section>

      <section className="section-tight">
        <div className="wrap story">
          <figure className="frame">
            <img src="/images/work/lakshmi-narayana.jpg" alt="Lakshmi Narayana idols, printed masters in our studio" width="900" height="1600" loading="lazy" decoding="async" />
          </figure>
          <div>
            <h2>In-house art and production, under one roof.</h2>
            <p>Traditional Indian sculpture and modern manufacturing, in one place. Our artists sculpt every piece digitally, you approve it on screen, and our own farm of printers, mould makers and finishers turns it into the real thing.</p>
            <p>We make one-of-a-kind statues and monuments, and batches of hundreds of the same piece: deity idols, leaders and heroes, busts, temple work, murals, film props and miniatures.</p>
            <div className="vision">
              <span className="eyebrow">Our vision</span>
              <p>To be India&apos;s leading sculpture studio: true to tradition, with the speed and scale of modern production.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section on-paper">
        <div className="wrap">
          <div className="section-head"><h2>Everything from sculpt to finish, in-house.</h2></div>
          <ol className="caps">
            {capabilities.map((c) => (
              <li key={c.id}><h3>{c.title}</h3><p>{c.short}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>The people behind the work.</h2></div>
          <div className="founder">
            <figure className="f-pic">
              <img src="/images/founder-kesava.webp" alt="Kesava Rao Goli, Founder and Director of VigrahaShala" width="900" height="1600" loading="lazy" decoding="async" />
            </figure>
            <div>
              <span className="eyebrow">Founder &amp; Director</span>
              <h3 className="f-name">Kesava Rao Goli</h3>
              <p className="role">Sculptor · Digital artist · Creative technologist</p>
              <p>Kesava comes from 3D art and the visual effects industry. He brings digital sculpting, 3D scanning and 3D printing to Indian sculpture, and leads a team of artists and makers who serve temples, governments, filmmakers and families.</p>
              <blockquote>“Art gives a creation its soul. Technology gives us the freedom to bring it to life, at any size.”</blockquote>
            </div>
          </div>
          <ul className="team">
            {team.filter((m) => m.name !== 'Kesava Rao Goli').map((m) => (
              <li key={m.name}>
                <span className="t-pic t-ini" aria-hidden="true">
                  {m.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                </span>
                <div><h3>{m.name}</h3><p>{m.role}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section on-paper">
        <div className="wrap">
          <div className="section-head">
            <h2>Who we work for.</h2>
            <p>Governments, temples, sculptors, film studios and families across India.</p>
          </div>
          <ul className="clients">
            {clients.map((c) => <li key={c.name}><b>{c.name}</b><span>{c.what}</span></li>)}
          </ul>
          <ul className="chips">
            {audiences.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap visit-split">
          <div>
            <h2>See the work in person.</h2>
            <p>Come and see finished pieces and work in progress at our Manikonda studio. Please call or WhatsApp before you visit.</p>
          </div>
          <div className="visit-info">
            <address>{site.address.lines.map((l) => <span key={l}>{l}</span>)}</address>
            <p className="phones">
              {site.phones.map((ph, i) => (
                <span key={ph.tel}>{i > 0 && ' · '}<a href={`tel:${ph.tel}`}>{ph.label}</a></span>
              ))}
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
              <a className="btn btn-ghost" href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
      <Lightbox items={collage} index={lbIndex} onClose={() => setLbIndex(null)} onSelect={setLbIndex} />
    </>
  );
}
