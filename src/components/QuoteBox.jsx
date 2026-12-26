import { Link } from 'react-router-dom';
import { site } from '../data/site.js';

export default function QuoteBox({
  items,
  service,
  waText,
  title = 'Send us your requirement.',
  note = 'Photos and files are easiest on WhatsApp. We reply within one business day with an approach, a timeline and an estimate.',
}) {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}`;
  return (
    <section className="qb">
      <div className="wrap">
        <div className="quote">
          <div>
            <span className="q-eyebrow">Start here</span>
            <h2>{title}</h2>
            <p className="q-note">{note}</p>
            <div className="q-cta">
              <a className="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">
                Send on WhatsApp
              </a>
              <Link className="link-arrow" to={`/contact?service=${encodeURIComponent(service)}`}>
                Use the quote form <span aria-hidden="true">›</span>
              </Link>
            </div>
          </div>
          <div className="q-list">
            <h3>What to send</h3>
            <ul className="checks">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
