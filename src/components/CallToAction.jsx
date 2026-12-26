import { Link } from 'react-router-dom';
import { site } from '../data/site.js';

export default function CallToAction({
  title = 'Have an idol, statue or installation in mind?',
  body = 'Send a photo, sketch or drawing. We reply within one business day with an approach, a timeline and an estimate.',
}) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="inner on-night">
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="btn-row">
            <Link to="/contact" className="btn btn-primary">Start a project</Link>
            <a href={`https://wa.me/${site.whatsapp}`} className="link-arrow" target="_blank" rel="noopener noreferrer">
              WhatsApp us <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
