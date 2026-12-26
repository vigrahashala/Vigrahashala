import UiIcon from './UiIcon.jsx';
import { site } from '../data/site.js';

export default function WhatsAppFloat() {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    'Hello VigrahaShala, I would like to enquire about a sculpture.'
  )}`;
  return (
    <a className="wa-float" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <span className="wa-label" aria-hidden="true">Chat on WhatsApp</span>
      <span className="wa-btn" aria-hidden="true">
        <UiIcon name="whatsapp" size={26} />
      </span>
    </a>
  );
}
