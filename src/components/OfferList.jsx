import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function OfferList({ items }) {
  const hasAnyPic = items.some((x) => x.img);
  return (
    <ul className="offers">
      {items.map((o) => (
        <li key={o.title} className={o.img || hasAnyPic ? 'has-pic' : undefined}>
          {o.img ? (
            <figure className="frame">
              <img
                src={o.img}
                alt={o.alt || o.title}
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
                style={o.pos ? { objectPosition: o.pos } : undefined}
              />
            </figure>
          ) : hasAnyPic ? (
            <figure className="frame icon-frame"><Icon name={o.icon || 'statue'} size={64} /></figure>
          ) : (
            <span className="o-icon"><Icon name={o.icon || 'statue'} /></span>
          )}
          {o.tag && <span className="o-tag">{o.tag}</span>}
          <h3>{o.title}</h3>
          <p>{o.body}</p>
          {o.link && (
            <Link className="link-arrow" to={o.link.href}>
              {o.link.label} <span aria-hidden="true">›</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
