import { useEffect, useRef, useState } from 'react';
import { steps } from '../data/steps.js';
import { Clip, Icon, Rise, calm } from './bits.jsx';
import { Film } from './Krishna.jsx';

export default function Making() {
  const root = useRef(null);
  const canvas = useRef(null);
  const [touring, setTouring] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    let stop;
    let gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('../gl/film.js').then((m) => m.warm()).catch(() => {}); // each film reports its own trouble
      import('../gl/filament.js').then((m) => { if (!gone) stop = m.filament(root.current, canvas.current, [...root.current.querySelectorAll('.step')], calm()); })
        .catch((err) => console.warn('The 3D filament could not start.', err));
    }, { rootMargin: '1600px' });
    io.observe(root.current);
    return () => { gone = true; io.disconnect(); stop?.(); };
  }, []);

  // "Watch it made" goes from step to step by itself. Any touch, wheel or key gives the page back.
  const end = () => { clearTimeout(timer.current); setTouring(false); };
  useEffect(() => {
    if (!touring) return undefined;
    const rows = [...root.current.querySelectorAll('.step')];
    const next = (i) => {
      if (i === rows.length) { end(); return; }
      rows[i].scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
      timer.current = setTimeout(next, 6500, i + 1);
    };
    next(0);
    const events = ['wheel', 'touchstart', 'keydown'];
    events.forEach((n) => window.addEventListener(n, end, { passive: true }));
    return () => { clearTimeout(timer.current); events.forEach((n) => window.removeEventListener(n, end)); };
  }, [touring]);

  return (
    <section className="making" ref={root} id="making">
      <canvas className="making-3d" ref={canvas} aria-hidden="true" />
      <div className="making-in">
        <Rise className="head center">
          <h2>How it's made</h2>
          <button type="button" className="btn line" onClick={() => setTouring(true)}><Icon name="play" size={16} />Watch all 7 steps</button>
        </Rise>
        <ol>
          {steps.map((s, i) => (
            <Rise as="li" className="step" key={s.title}>
              <Film step={i} />
              <div className="step-side" data-tilt>
                <div className="step-text">
                  <b aria-hidden="true">{i + 1}</b>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                </div>
                {s.photo
                  ? <img className="step-clip drift" src={s.photo} alt={s.alt} loading="lazy" style={{ objectPosition: s.pos, transformOrigin: s.pos, '--zoom': s.zoom || 1 }} />
                  : <Clip className="step-clip" src={`/videos/work/${s.clip}.mp4`} poster={`/videos/work/${s.clip}.jpg`} label={s.alt} />}
              </div>
            </Rise>
          ))}
        </ol>
      </div>
      {touring && <button type="button" className="btn red stop" onClick={end}><Icon name="pause" size={16} />Stop</button>}
    </section>
  );
}
