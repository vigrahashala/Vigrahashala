import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { site } from '../data/site.js';

export default function PrivacyPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Privacy Policy', href: '/privacy' }]} />
          <span className="eyebrow">Legal</span>
          <h1>Privacy policy</h1>
          <p className="lede">How {site.legalName} handles your personal data.</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap prose">
          <h2>What we collect</h2>
          <ul>
            <li><strong>Your email address</strong>, when you sign in to your account.</li>
            <li><strong>Your name, phone number, city and message</strong>, when you send an enquiry or use the contact form.</li>
            <li><strong>How you use the site</strong>: pages you visit and links you press, with the time, your screen size and the page you came from. If you are signed in, this is linked to your email.</li>
          </ul>
          <p>We do not collect payment card details.</p>

          <h2>Why we use it</h2>
          <ul>
            <li>To let you sign in to your account.</li>
            <li>To reply to your enquiry with quotes, updates and delivery details.</li>
            <li>To understand what people look for, fix problems and prevent misuse.</li>
          </ul>
          <p>We do not sell or rent your data, and we do not send marketing emails unless you ask us to.</p>

          <h2>Who else handles it</h2>
          <ul>
            <li><strong>Supabase</strong> stores sign-in accounts, the enquiries you send and activity records.</li>
            <li><strong>WhatsApp</strong> or our email provider carries enquiries you send.</li>
            <li><strong>Cloudflare</strong> hosts this website.</li>
          </ul>
          <p>Your browser also keeps your enquiry list, sign-in and a random visitor number on your own device.</p>

          <h2>How long we keep it</h2>
          <p>We keep your account while you use it, and enquiry records for as long as needed for orders, accounts and tax rules.</p>

          <h2>Your rights</h2>
          <p>
            You can ask to see, correct or delete your data, or withdraw your consent, at any time. Write to{' '}
            <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a> and we will act within 30 days.
          </p>

          <h2>Grievance officer</h2>
          <p>
            Kesava Rao Goli, Director · <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a> · {site.phones[0].label}
            <br />
            {site.address.lines.join(', ')}
          </p>
        </div>
      </section>
    </>
  );
}
