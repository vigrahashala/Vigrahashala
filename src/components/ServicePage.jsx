import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Breadcrumbs from './Breadcrumbs.jsx';
import Lightbox from './Lightbox.jsx';
import CallToAction from './CallToAction.jsx';
import Faq from './Faq.jsx';
import Explainer from './Explainer.jsx';
import OfferList from './OfferList.jsx';
import { site } from '../data/site.js';

export default function ServicePage({
  eyebrow,
  titleLead,
  titleAccent,
  lede,
  breadcrumb,
  image,
  imageAlt,
  imagePos,
  heroVideo,
  enquireAs,
  stats,
  groups = [],
  reel = [],
  reelTitle = 'Watch it being made.',
  reelLede,
  explainer,
  gallery = [],
  galleryTitle = 'From the workshop',
  galleryLede,
  steps = [],
  stepsTitle = 'How we work.',
  stepsLede,
  faqs = [],
  ctaTitle,
  children,
  endSlot,
}) {
  const heroVidRef = useRef(null);
  const [heroVidOn, setHeroVidOn] = useState(false);
  const [lbIndex, setLbIndex] = useState(null);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello VigrahaShala, I'd like to discuss: ${enquireAs}`)}`;

  useEffect(() => {
    if (!heroVideo || typeof window === 'undefined') return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    if (calm) return;

    const start = () => {
      const v = heroVidRef.current;
      if (!v || v.src) return;
      v.src = heroVideo;
      v.preload = 'auto';
      v.load();
      v.addEventListener('canplay', () => {
        v.play().then(() => setHeroVidOn(true)).catch(() => {});
      }, { once: true });
    };

    if (document.readyState === 'complete') start();
    else {
      window.addEventListener('load', start, { once: true });
      return () => window.removeEventListener('load', start);
    }
  }, [heroVideo]);

  useEffect(() => {
    if (!reel.length || typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    if (calm) return;
    const vids = [...document.querySelectorAll('.reel video')];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target;
          if (e.isIntersecting) {
            if (!el.src && el.dataset.src) {
              el.src = el.dataset.src;
              el.addEventListener('loadedmetadata', () => { el.playbackRate = 0.6; }, { once: true });
            }
            el.playbackRate = 0.6;
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { rootMargin: '120px' }
    );
    vids.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reel.length]);

  return (
    <>
      {heroVideo ? (
        <section className="s-full">
          <img
            className="sf-bg"
            src={image}
            alt={imageAlt}
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="sync"
            style={imagePos ? { objectPosition: imagePos } : undefined}
          />
          <video
            ref={heroVidRef}
            className={`sf-bg sf-vid${heroVidOn ? ' on' : ''}`}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            style={imagePos ? { objectPosition: imagePos } : undefined}
          />
          <div className="sf-shade" aria-hidden="true" />
          <div className="wrap sf-copy">
            <Breadcrumbs items={breadcrumb} />
            <span className="eyebrow">{eyebrow}</span>
            <h1>
              {titleLead} <span className="accent">{titleAccent}</span>
            </h1>
            <p className="lede">{lede}</p>
            <div className="btn-row">
              <Link className="btn btn-primary" to={`/contact?service=${encodeURIComponent(enquireAs)}`}>Get a quote</Link>
              <a className="link-arrow" href={wa} target="_blank" rel="noopener noreferrer">
                WhatsApp us <span aria-hidden="true">›</span>
              </a>
            </div>
          </div>
        </section>
      ) : (
        <section className="s-hero">
          <div className="wrap s-grid">
            <div className="s-copy">
              <Breadcrumbs items={breadcrumb} />
              <span className="eyebrow">{eyebrow}</span>
              <h1>
                {titleLead} <span className="accent">{titleAccent}</span>
              </h1>
              <p className="lede">{lede}</p>
              <div className="btn-row">
                <Link className="btn btn-primary" to={`/contact?service=${encodeURIComponent(enquireAs)}`}>Get a quote</Link>
                <a className="link-arrow" href={wa} target="_blank" rel="noopener noreferrer">
                  WhatsApp us <span aria-hidden="true">›</span>
                </a>
              </div>
            </div>
            <figure className="s-img frame">
              <img
                src={image}
                alt={imageAlt}
                width="960"
                height="1200"
                fetchPriority="high"
                decoding="sync"
                style={imagePos ? { objectPosition: imagePos } : undefined}
              />
            </figure>
          </div>
        </section>
      )}

      {stats && (
        <section className="s-stats">
          <ul className="wrap">
            {stats.map((st) => (
              <li key={st.n + st.label}><b>{st.n}</b><span>{st.label}</span></li>
            ))}
          </ul>
        </section>
      )}

      {groups.map((g) => {
        return (
          <section id={g.id} key={g.id} className="section on-paper">
            <div className="wrap">
              <div className="section-head"><h2>{g.title}</h2></div>
              <OfferList items={g.items} />
            </div>
          </section>
        );
      })}

      {reel.length > 0 && (
        <section className="section on-night">
          <div className="wrap">
            <div className="section-head">
              <h2>{reelTitle}</h2>
              {reelLede && <p>{reelLede}</p>}
            </div>
            <ul className="reel">
              {reel.map((r) => (
                <li key={r.src}>
                  <div className="r-frame">
                    <video
                      muted
                      loop
                      playsInline
                      preload="none"
                      data-src={r.src}
                      poster={r.src.replace(/\.mp4$/, '.jpg')}
                      aria-label={r.title}
                    />
                  </div>
                  <span>{r.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {explainer && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><h2>{explainer.title}</h2></div>
            <Explainer img={explainer.img} side />
          </div>
        </section>
      )}

      {children}

      {gallery.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>{galleryTitle}</h2>
              {galleryLede && <p>{galleryLede}</p>}
            </div>
            <ul className="gal">
              {gallery.map((g, idx) => (
                <li key={g.src + idx}>
                  <button type="button" className="lb-trigger" onClick={() => setLbIndex(idx)} aria-label={`Enlarge: ${g.title}`}>
                    <figure className="frame">
                      <img src={g.src} alt={g.title} width="640" height="800" loading="lazy" decoding="async" />
                    </figure>
                  </button>
                  <span>{g.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {steps.length > 0 && (
        <section className="section on-paper">
          <div className="wrap">
            <div className="section-head">
              <h2>{stepsTitle}</h2>
              {stepsLede && <p>{stepsLede}</p>}
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title} className={s.img || s.icon ? 'has-pic' : undefined}>
                  {s.img ? (
                    <figure className="frame">
                      <img
                        src={s.img}
                        alt={s.title}
                        width="640"
                        height="480"
                        loading="lazy"
                        decoding="async"
                        style={s.pos ? { objectPosition: s.pos } : undefined}
                      />
                    </figure>
                  ) : s.icon ? (
                    <figure className="frame icon-frame"><Icon name={s.icon} size={56} /></figure>
                  ) : null}
                  <span className="n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {faqs.length > 0 && <Faq items={faqs} />}

      {endSlot || <CallToAction title={ctaTitle} />}
      <Lightbox items={gallery} index={lbIndex} onClose={() => setLbIndex(null)} onSelect={setLbIndex} />
    </>
  );
}
