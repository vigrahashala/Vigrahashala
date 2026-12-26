import UiIcon from './UiIcon.jsx';
import { site } from '../data/site.js';

// Thin contact strip above the header. It scrolls away; the header below it stays.
export default function TopBar() {
  const phone = site.phones[0];
  const email = site.emails[0];
  return (
    <div className="topbar on-night">
      <div className="wrap">
        <a href={`tel:${phone.tel}`}>
          <UiIcon name="phone" size={14} />
          <span>{phone.label}</span>
        </a>
        <a href={`mailto:${email}`}>
          <UiIcon name="mail" size={14} />
          <span>{email}</span>
        </a>
      </div>
    </div>
  );
}
