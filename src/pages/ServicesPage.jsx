import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import CallToAction from '../components/CallToAction.jsx';
import OfferList from '../components/OfferList.jsx';
import UiIcon from '../components/UiIcon.jsx';
import { services } from '../data/services.js';

export default function ServicesPage() {
  const [active, setActive] = useState(services[0].id);
  const barRef = useRef(null);

  // Highlight the section that is currently under the jump bar.
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = services[0].id;
      services.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // On phones the bar scrolls sideways: keep the highlighted link in view.
  useEffect(() => {
    const bar = barRef.current;
    const link = bar?.querySelector('[aria-current]');
    if (link) bar.scrollTo({ left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }]} />
          <span className="eyebrow">Services</span>
          <h1>Everything we make, <span className="accent">under one roof.</span></h1>
          <p className="lede">
            Sculptures and statues, film props, 3D printing, 3D scanning, moulds and casting, all done in our Hyderabad studio.
          </p>
        </div>
      </section>

      <nav className="svc-jump" aria-label="Services on this page">
        <ul className="wrap" ref={barRef}>
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
                <UiIcon name={s.icon} size={16} />
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section svc-block${i % 2 === 0 ? ' on-paper' : ''}`}>
          <div className="wrap">
            <div className="section-head">
              <h2>{s.title}</h2>
              <p>{s.lede}</p>
              <div className="btn-row">
                <Link className="btn btn-primary" to={`/contact?service=${encodeURIComponent(s.enquireAs)}`}>Get a quote</Link>
                <Link className="link-arrow" to={s.href}>
                  More about {s.title} <span aria-hidden="true">›</span>
                </Link>
              </div>
            </div>
            <OfferList items={s.offers} />
          </div>
        </section>
      ))}

      <CallToAction title="Not sure which service you need?" />
    </>
  );
}
