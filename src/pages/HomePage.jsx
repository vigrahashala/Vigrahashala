import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroStatue from '../components/HeroStatue.jsx';
import ScaleLine from '../components/ScaleLine.jsx';
import StatueRail from '../components/StatueRail.jsx';
import OrderFlow from '../components/OrderFlow.jsx';
import Lightbox from '../components/Lightbox.jsx';
import UiIcon from '../components/UiIcon.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Faq from '../components/Faq.jsx';
import { site, showProducts, monuments, batches } from '../data/site.js';
import { products, formatPrice } from '../data/products.js';
import { serviceFaqs } from '../data/serviceFaqs.js';

const heroClips = ['/videos/ekalavya-junction.mp4', '/videos/shivaji-junction.mp4', '/videos/rajiv-circle.mp4'];

const services = [
  { href: '/custom', img: '/images/monuments/alluri.jpg', title: 'Sculptures & statues', body: 'Idols, busts, monuments, murals and temple models.' },
  { href: '/film-props', img: '/images/kantara-trophy-statue.jpg', title: 'Film props & miniatures', body: 'Hero props, set statues, miniatures and premiere trophies.' },
  { href: '/3d-printing', img: '/images/work/farm-bench.jpg', title: '3D printing', body: 'Life-size figures in sections and fine resin detail.' },
  { href: '/3d-scanning', img: '/images/work/scan-hanuman.jpg', title: '3D scanning', body: 'Capture an idol or a person, then restore, resize or reproduce.' },
];

const heroPoints = [
  { title: 'Any size', body: 'Miniature to monument' },
  { title: 'Any finish', body: 'Bronze, brass, FRP, resin' },
  { title: 'You approve first', body: 'See the sculpt on screen' },
  { title: 'One studio', body: 'Sculpt, scan, print, cast' },
];

const reasons = [
  { kind: 'Art', img: '/images/why/art-sculptors.jpg', pos: 'center 30%', alt: 'Sculptors refining facial and ornament detail in the studio', title: 'Shaped by sculptors', body: 'Every face, hand and ornament is shaped by our sculptors and checked against traditional proportions before anything is made.' },
  { kind: 'Engineering', img: '/images/why/eng-digital.jpg', pos: 'center 40%', alt: 'Digital 3D sculpture previewed on screen before production', title: 'Designed on the computer first', body: 'You see the statue from every side and approve it before we make it. A change takes minutes, not weeks.' },
  { kind: 'Engineering', img: '/images/why/eng-parts.jpg', pos: 'center 40%', alt: 'Sectioned large-scale 3D printed parts ready for assembly', title: 'Built to stand for decades', body: 'We plan the sections, the inner steel frame, the wall thickness and the base, so a large statue is strong and safe.' },
  { kind: 'Art', img: '/images/why/art-finish.jpg', pos: 'center 40%', alt: 'Hand-finishing and patination of a bronze sculpture', title: 'Finished by hand', body: 'Bronze, brass, FRP or resin, with patina, gold or hand paint. From a 6 inch idol to a 100 foot monument.' },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const layer0Ref = useRef(null);
  const layer1Ref = useRef(null);
  const [front, setFront] = useState(-1);
  const [lbIndex, setLbIndex] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    const layers = [layer0Ref.current, layer1Ref.current].filter(Boolean);
    if (calm || layers.length !== 2) return;

    let clipIdx = 0;
    let activeIdx = 0;
    let destroyed = false;

    const show = (i) => {
      if (destroyed) return;
      const targetIdx = activeIdx === 0 && i === 0 && !layers[0].src ? 0 : 1 - activeIdx;
      const v = layers[targetIdx];
      v.preload = 'auto';
      v.src = heroClips[i];
      v.load();
      v.addEventListener(
        'canplay',
        () => {
          if (destroyed) return;
          v.play()
            .then(() => {
              if (destroyed) return;
              activeIdx = targetIdx;
              clipIdx = i;
              setFront(targetIdx);
            })
            .catch(() => {});
        },
        { once: true }
      );
    };

    const onEnd = () => show((clipIdx + 1) % heroClips.length);
    layers.forEach((v) => v.addEventListener('ended', onEnd));

    const kick = () => show(0);
    if (document.readyState === 'complete') kick();
    else window.addEventListener('load', kick, { once: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        const current = layers[activeIdx];
        if (!current || !current.src || current.ended) return;
        if (entry.isIntersecting) current.play().catch(() => {});
        else current.pause();
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) io.observe(heroRef.current);

    return () => {
      destroyed = true;
      window.removeEventListener('load', kick);
      layers.forEach((v) => v.removeEventListener('ended', onEnd));
      io.disconnect();
    };
  }, []);

  const featured = products.slice(0, 4);
  const [biggest, ...otherBatches] = batches;

  return (
    <>
      <section className="hero on-night">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>
              <span><i>Statues that </i></span>
              <span><i>stand for </i></span>
              <span><i>generations.</i></span>
            </h1>
            <p className="lede">
              From a 6 inch idol to a 100 foot monument. Sculpted digitally, 3D printed, cast and finished by hand in our Hyderabad studio.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/contact">
                <span>Start a project</span>
                <UiIcon name="arrowRight" size={17} />
              </Link>
              <a className="btn btn-ghost" href="#monuments">See our monuments</a>
            </div>
          </div>
          <HeroStatue />
        </div>
        <ul className="wrap hero-points">
          {heroPoints.map((pt) => <li key={pt.title}><b>{pt.title}</b><span>{pt.body}</span></li>)}
        </ul>
      </section>

      <ScaleLine />

      <section className="mon on-night" id="monuments">
        <div className="film" ref={heroRef}>
          <div className="film-frame">
            <img
              src="/images/monuments/ekalavya-wide.jpg"
              alt="Bronze statue of Ekalavya drawing his bow, on a pedestal in the middle of a busy road junction"
              width="2000"
              height="1116"
              loading="lazy"
              decoding="async"
            />
            <video ref={layer0Ref} className={front === 0 ? 'on' : undefined} muted playsInline preload="none" aria-hidden="true" />
            <video ref={layer1Ref} className={front === 1 ? 'on' : undefined} muted playsInline preload="none" aria-hidden="true" />
          </div>
        </div>
        <div className="wrap">
          <div className="section-head">
            <h2>Monuments and public statues.</h2>
            <p>Leaders, heroes and deities for road circles, parks, stadiums and new townships.</p>
          </div>
        </div>
        <StatueRail items={monuments} onOpen={setLbIndex} />
      </section>

      <section className="section on-paper">
        <div className="wrap">
          <div className="section-head"><h2>What we make.</h2></div>
          <ul className="svc-rows">
            {services.map((sv) => (
              <li key={sv.href}>
                <Link to={sv.href}>
                  <b>{sv.title}</b>
                  <span>{sv.body}</span>
                  <img src={sv.img} alt="" width="320" height="400" loading="lazy" decoding="async" />
                  <UiIcon name="arrowRight" size={28} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Made to order, start to finish.</h2>
            <p>How an order goes, from your first message to the statue standing in its place.</p>
          </div>
          <OrderFlow
            bronze="/images/explain/nehru.webp"
            clay="/images/explain/nehru-clay.webp"
            installed="/images/monuments/nehru.jpg"
          />
        </div>
      </section>

      {showProducts && (
        <section className="section on-paper">
          <div className="wrap">
            <div className="section-head"><h2>Featured pieces</h2></div>
            <ul className="prod-grid">
              {featured.map((p) => (
                <li key={p.slug} className="prod-card">
                  <Link to={`/product/${p.slug}`}>
                    <span className="frame">
                      <img src={p.images[0]} alt={p.name} width="640" height="800" loading="lazy" decoding="async" />
                    </span>
                    <div className="p-body">
                      {p.badge && <span className="p-badge">{p.badge}</span>}
                      <h3>{p.name}</h3>
                      <span className="p-price">{formatPrice(p.price)}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="view-all">
              <Link className="link-arrow" to="/products">See all products <span aria-hidden="true">›</span></Link>
            </div>
          </div>
        </section>
      )}

      <section className="section many">
        <div className="wrap">
          <div className="section-head">
            <h2>One statue, or a thousand.</h2>
            <p>From one master we make the mould and cast as many pieces as you need. Some batches we have made:</p>
          </div>
          <ul className="batches">
            <li className="is-big"><b>{biggest.n}</b><span>{biggest.name}</span></li>
            {otherBatches.map((b) => <li key={b.name}><b>{b.n}</b><span>{b.name}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="duo" aria-labelledby="duo-title">
        <h2 id="duo-title" className="wrap">Sculptors and engineers, under one roof.</h2>
        {[
          { kind: 'Art', title: 'The art', body: 'The skill of sculptors who know our tradition.' },
          { kind: 'Engineering', title: 'The engineering', body: '3D scanning, digital sculpting, structural planning and our own farm of 100+ printers that turn that art into a statue of any size.' },
        ].map((side) => (
          <div key={side.kind} className={`duo-side${side.kind === 'Art' ? '' : ' on-night'}`}>
            <h3>{side.title}</h3>
            <p>{side.body}</p>
            {reasons.filter((r) => r.kind === side.kind).map((r) => (
              <article key={r.title} className="duo-item">
                <figure className="frame">
                  <img src={r.img} alt={r.alt} width="640" height="800" loading="lazy" decoding="async" style={{ objectPosition: r.pos }} />
                </figure>
                <h4>{r.title}</h4>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        ))}
      </section>

      <Testimonials />

      <Faq items={serviceFaqs['/']} title="Frequently asked questions" />

      <section className="visit on-night">
        <img
          src="/images/temple-model-night-2.jpg"
          alt="Illuminated Sri Venkateswara temple scale model crafted at VigrahaShala"
          loading="lazy"
          decoding="async"
          width="1600"
          height="1066"
        />
        <div className="visit-copy">
            <h2>See the work in person.</h2>
            <p>Walk through our Manikonda studio: statues in progress, the printer farm and finished pieces. Please call or WhatsApp before you visit.</p>
            <address>
              {site.address.lines.map((l) => <span key={l}>{l}</span>)}
            </address>
            <p className="phones">
              {site.phones.map((ph, i) => (
                <span key={ph.tel}>
                  {i > 0 && <span aria-hidden="true"> · </span>}
                  <a href={`tel:${ph.tel}`}>{ph.label}</a>
                </span>
              ))}
            </p>
            <div className="btn-row">
              <a className="btn btn-wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <UiIcon name="whatsapp" size={18} />
                <span>WhatsApp us</span>
              </a>
              <a className="btn btn-ghost" href={site.address.mapUrl} target="_blank" rel="noopener noreferrer">
                <UiIcon name="mapPin" size={17} />
                <span>Get directions</span>
              </a>
            </div>
        </div>
      </section>

      <Lightbox items={monuments} index={lbIndex} onClose={() => setLbIndex(null)} onSelect={setLbIndex} />
    </>
  );
}
