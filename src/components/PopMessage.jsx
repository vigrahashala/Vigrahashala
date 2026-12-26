import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import UiIcon from './UiIcon.jsx';
import { site } from '../data/site.js';
import { tipFor } from '../data/tips.js';

const WAIT = 8000;
const CLOSED = 'vs-tips-closed';
let closedNow = false;

function tipsClosed() {
  try { return closedNow || window.sessionStorage.getItem(CLOSED) === '1'; } catch { return closedNow; }
}
function closeTips() {
  closedNow = true;
  try { window.sessionStorage.setItem(CLOSED, '1'); } catch { /* private mode: closed until reload */ }
}

// One small card, bottom left. Most urgent first: no internet, piece added to the list, tip for this page.
export default function PopMessage() {
  const { pathname } = useLocation();
  const [offline, setOffline] = useState(false);
  const [added, setAdded] = useState(null);
  const [tip, setTip] = useState(null);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    const off = () => setOffline(true);
    const on = () => setOffline(false);
    window.addEventListener('offline', off);
    window.addEventListener('online', on);
    return () => {
      window.removeEventListener('offline', off);
      window.removeEventListener('online', on);
    };
  }, []);

  useEffect(() => {
    let timer;
    const onAdd = (e) => {
      setAdded(e.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setAdded(null), WAIT);
    };
    window.addEventListener('bag:add', onAdd);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('bag:add', onAdd);
    };
  }, []);

  useEffect(() => {
    setAdded(null);
    setTip(null);
    const next = tipFor(pathname);
    if (!next || tipsClosed()) return undefined;
    const timer = setTimeout(() => setTip(next), WAIT);
    return () => clearTimeout(timer);
  }, [pathname]);

  // The tip steps aside for the height slider and the footer, so it never covers their controls.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setQuiet(seen.size > 0);
    });
    document.querySelectorAll('.size, .site-footer').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const endTips = () => { closeTips(); setTip(null); };

  let card = null;
  if (offline) {
    card = (
      <div className="pop is-alert" key="offline">
        <span className="pop-ico"><UiIcon name="info" size={20} /></span>
        <div>
          <b>Your internet is off</b>
          <p>You can still call us.</p>
          <a className="btn btn-primary" href={`tel:${site.phones[0].tel}`}><UiIcon name="phone" />{site.phones[0].label}</a>
        </div>
        <button type="button" className="pop-x" onClick={() => setOffline(false)} aria-label="Close message"><UiIcon name="close" /></button>
      </div>
    );
  } else if (added) {
    card = (
      <div className="pop is-ok" key="added">
        <span className="pop-ico"><UiIcon name="check" size={20} /></span>
        <div>
          <b>Added to your list</b>
          <p>{added.name}</p>
          <Link className="btn btn-primary" to="/enquiry">View list</Link>
        </div>
        <button type="button" className="pop-x" onClick={() => setAdded(null)} aria-label="Close message"><UiIcon name="close" /></button>
      </div>
    );
  } else if (tip && !quiet) {
    card = (
      <div className="pop" key="tip">
        <img className="pop-ico" src="/brand/logo-mark.png" alt="" />
        <div>
          <b>{tip.title}</b>
          <p>{tip.body}</p>
          <a className="btn btn-wa" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(tip.wa)}`} target="_blank" rel="noopener noreferrer" onClick={endTips}>
            <UiIcon name="whatsapp" />{tip.action}
          </a>
        </div>
        <button type="button" className="pop-x" onClick={endTips} aria-label="Close message"><UiIcon name="close" /></button>
      </div>
    );
  }

  return <div className="pop-slot" role="status">{card}</div>;
}
