import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { authEnabled, currentUser, getSupabase } from '../utils/supabase.js';
import '../styles/admin.css';

export default function AccountPage() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(authEnabled);

  useEffect(() => {
    if (!authEnabled) return;
    currentUser().then((u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  async function sendLink(e) {
    e.preventDefault();
    const sb = await getSupabase();
    if (!sb) return;
    const { error } = await sb.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/account` },
    });
    setMsg(error ? error.message : 'Check your email for the sign-in link.');
  }

  async function googleSignIn() {
    const sb = await getSupabase();
    if (!sb) return;
    await sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/account` },
    });
  }

  async function signOut() {
    const sb = await getSupabase();
    await sb?.auth.signOut();
    setUser(null);
  }

  return (
    <section className="admin">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="eyebrow">Account</p>
            <h1>{user ? 'Your account' : 'Sign in'}</h1>
          </div>
          {user && <button type="button" className="btn btn-ghost" onClick={signOut}>Sign out</button>}
        </div>

        {!authEnabled ? (
          <div className="panel">
            <h2>Sign-in is not configured in this local build.</h2>
            <p>Add your own dev <code>PUBLIC_SUPABASE_URL</code> and <code>PUBLIC_SUPABASE_ANON_KEY</code> in <code>.env</code> (never commit secrets or write test data to the live Supabase project).</p>
            <Link className="link-arrow" to="/contact">Go to contact form →</Link>
          </div>
        ) : loading ? (
          <div className="state">Loading account…</div>
        ) : user ? (
          <div className="panel">
            <h2>Signed in as {user.email}</h2>
            <p>Your commissions and enquiry history connect through Supabase once RLS policies are enabled for your dev project.</p>
          </div>
        ) : (
          <div className="panel">
            <form onSubmit={sendLink} style={{ display: 'grid', gap: 14 }}>
              <label>
                Email address
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </label>
              <div className="btn-row">
                <button type="submit" className="btn btn-primary">Email me a sign-in link</button>
                <button type="button" className="btn btn-ghost" onClick={googleSignIn}>Continue with Google</button>
              </div>
              {msg && <p>{msg}</p>}
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
