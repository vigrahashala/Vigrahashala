import { Link } from 'react-router-dom';
import { authEnabled } from '../utils/supabase.js';
import '../styles/admin.css';

export default function AdminPage({ mode = 'overview' }) {
  return (
    <section className="admin">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="eyebrow">Private Owner Area · noindex</p>
            <h1>{mode === 'projects' ? 'Admin Projects' : 'Studio Admin'}</h1>
          </div>
          <div className="btn-row">
            <Link className="btn btn-ghost" to={mode === 'projects' ? '/admin' : '/admin/projects'}>
              {mode === 'projects' ? 'Overview' : 'Projects'}
            </Link>
          </div>
        </div>

        <ul className="kpis">
          <li><span>Status</span><strong>{authEnabled ? 'Connected' : 'Local'}</strong></li>
          <li><span>Indexing</span><strong>Blocked</strong></li>
          <li><span>Auth</span><strong>Supabase</strong></li>
          <li><span>Bundle</span><strong>Lazy</strong></li>
        </ul>

        <div className="panel">
          <h2>Owner dashboard shell</h2>
          <p>
            This private route is excluded from <code>sitemap.xml</code>, disallowed in <code>robots.txt</code>, marked{' '}
            <code>noindex, nofollow</code>, and code-split separately from all public marketing pages.
          </p>
          <p>
            Connect your own dev Supabase project (with the SQL schemas from <code>vigrahashala-website/supabase/</code>) before
            enabling live enquiries, admin moderation, or client project status workflows.
          </p>
        </div>
      </div>
    </section>
  );
}
