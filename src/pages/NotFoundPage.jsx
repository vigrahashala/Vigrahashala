import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-head">
      <div className="wrap">
        <span className="eyebrow">Page not found</span>
        <h1>This page is not here.</h1>
        <p className="lede">The link may be old, or the page has moved. Start again from the home page, or tell us what you need.</p>
        <div className="btn-row">
          <Link className="btn btn-primary" to="/">Go to home page</Link>
          <Link className="btn btn-ghost" to="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
