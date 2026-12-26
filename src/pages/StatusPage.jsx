import { Link } from 'react-router-dom';
import { authEnabled } from '../utils/supabase.js';
import '../styles/admin.css';

export default function StatusPage() {
  return (
    <section className="admin">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="eyebrow">Client Status · noindex</p>
            <h1>Project status</h1>
          </div>
          <Link className="btn btn-ghost" to="/contact">Contact studio</Link>
        </div>

        <div className="panel">
          <h2>Track your sculpture commission</h2>
          <p>
            {authEnabled
              ? 'Open the private status link shared by the VigrahaShala studio team to view stage photos and leave feedback.'
              : 'Client status lookup connects to Supabase (client_status.sql) once your dev environment keys are configured in .env.'}
          </p>
          <p>Note: <code>public/_headers</code> preserves <code>microphone=(self)</code> so voice feedback notes continue working when enabled.</p>
        </div>
      </div>
    </section>
  );
}
