import { useEffect } from 'react';
import { services } from '../data/services.js';
import { Ask, Clip, Icon, Rise } from '../ui/bits.jsx';
import { EmailLink, clearTopic, greeting, setTopic } from '../ui/contact.jsx';
import { Copies, Finale } from '../ui/sections.jsx';
import StatueStory from '../ui/StatueStory.jsx';

export default function Services() {
  // The service in the middle of the screen is what the contact buttons talk about.
  useEffect(() => {
    const io = new IntersectionObserver((seen) => {
      seen.filter((e) => !e.isIntersecting).forEach((e) => clearTopic(e.target.id));
      seen.filter((e) => e.isIntersecting).forEach((e) => { const { id, title } = services.find((s) => s.id === e.target.id); setTopic({ id, title }); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    document.querySelectorAll('.service').forEach((s) => io.observe(s));
    return () => { io.disconnect(); setTopic(null); };
  }, []);
  return (
    <>
      <StatueStory />
      <div className="wrap list" id="list">
        <nav className="chips" aria-label="Services">{services.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</nav>
      </div>
      {services.map((s) => (
        <section key={s.id} id={s.id} className="service">
          <div className="service-film"><Clip src={s.wide?.src || s.video} poster={s.wide?.poster || s.poster} pos={s.wide?.pos || s.pos} />
            <Rise className="wrap"><h2>{s.title}</h2><p>{s.line}</p><div className="row"><Ask text={greeting(s.title)}>Ask about this</Ask><EmailLink className="btn line" about={s.title}><Icon name="mail" />Email</EmailLink></div></Rise>
          </div>
          <ul className="offers" tabIndex={0} aria-label={`${s.title}: kinds of work`}>
            {s.offers.map((o) => (
              <li key={o.title}><img src={o.img} alt={o.alt} style={{ objectPosition: o.pos }} loading="lazy" /><strong>{o.title}</strong>{o.tag && <span>{o.tag}</span>}</li>
            ))}
          </ul>
        </section>
      ))}
      <Copies />
      <Finale />
    </>
  );
}
