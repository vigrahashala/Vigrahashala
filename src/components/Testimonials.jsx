import { clients } from '../data/site.js';
import { testimonials } from '../data/testimonials.js';

export default function Testimonials() {
  const hasQuotes = testimonials.length > 0;
  return (
    <section className="section on-paper" id="clients">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Happy customers</span>
          <h2>{hasQuotes ? 'What our clients say.' : 'Who we work for.'}</h2>
          <p>Governments, temples, sculptors, film studios and families across India.</p>
        </div>
        {hasQuotes && (
          <ul className="quotes">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption><b>{t.name}</b><span>{t.what}</span></figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
        <ul className="clients">
          {clients.map((c) => <li key={c.name}><b>{c.name}</b><span>{c.what}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
