import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items }) {
  if (!items || items.length < 2) return null;
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const last = idx === items.length - 1;
        return (
          <span key={item.href}>
            {idx > 0 && <span aria-hidden="true"> / </span>}
            {last ? <span aria-current="page">{item.name}</span> : <Link to={item.href}>{item.name}</Link>}
          </span>
        );
      })}
    </nav>
  );
}
