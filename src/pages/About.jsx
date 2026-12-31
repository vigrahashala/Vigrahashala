import { clients, team } from '../data/site.js';
import { Clip, Rise } from '../ui/bits.jsx';
import { Finale } from '../ui/sections.jsx';

const facts = [['100+', 'FDM printers'], ['15', 'resin printers'], ['100 ft', 'tallest we take on']];
const floor = [['farm-1', 'Print farm'], ['grind-bronze', 'Bronze finishing'], ['relief-paint', 'Hand painting'], ['patina-horse', 'Patina']];

export default function About() {
  const [lead, ...others] = team;
  return (
    <>
      <section className="about-top"><Clip src="/videos/farm-studio.mp4" poster="/images/work/farm-wide.jpg" />
        <div className="wrap"><h1>Sculptors with a hundred printers</h1><dl>{facts.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl></div>
      </section>
      <section className="wrap"><Rise className="head"><h2>On our floor</h2></Rise>
        <Rise className="floor">{floor.map(([c, t]) => <figure key={c}><Clip src={`/videos/work/${c}.mp4`} poster={`/videos/work/${c}.jpg`} /><figcaption>{t}</figcaption></figure>)}</Rise>
      </section>
      <section className="wrap"><Rise className="team">
        <img src={lead.photo} alt={lead.name} loading="lazy" />
        <div><h2>The people</h2><ul>{[lead, ...others].map((p) => <li key={p.name}><strong>{p.name}</strong><span>{p.role}</span></li>)}</ul></div>
      </Rise></section>
      <section className="wrap clients"><Rise><h2>We've made work for</h2><ul>{clients.map((c) => <li key={c}>{c}</li>)}</ul></Rise></section>
      <Finale />
    </>
  );
}
