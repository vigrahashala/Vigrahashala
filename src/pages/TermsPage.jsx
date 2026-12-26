import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { site } from '../data/site.js';

export default function TermsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Terms of Use', href: '/terms' }]} />
          <span className="eyebrow">Legal</span>
          <h1>Terms of use</h1>
          <p className="lede">These terms apply to {site.url.replace('https://', '')}.</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap prose">
          <h2>Your account</h2>
          <p>One account is for one person. Keep your sign-in email safe, and tell us if you think someone else has used your account. We may suspend accounts that are misused.</p>
          <h2>Quotes and orders</h2>
          <p>Pieces are made to order. Prices, sizes, finishes and delivery times are confirmed in writing in your quote before work starts. Photos on this site show past work; handmade pieces vary slightly.</p>
          <h2>Website content</h2>
          <p>Photos, sculpture designs and text on this site are © {site.legalName}. Please ask before using them.</p>
          <h2>Contact</h2>
          <p>Questions: <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a> or {site.phones[0].label}.</p>
        </div>
      </section>
    </>
  );
}
