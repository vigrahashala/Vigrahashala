import { useEffect, useRef, useState } from 'react';
import { steps } from '../data/steps.js';
import { Ask, Icon, Rise, Words, calm } from './bits.jsx';
import { EmailLink } from './contact.jsx';
import { StartProject } from './Project.jsx';

// A canvas showing one of the Krishna motion graphics from gl/film.js. The still picture stays until it can play.
// clear: only the statue, without its background, so the 3D halo can stand behind it.
// live: talks to the film while it plays (see play() in gl/film.js).
export function Film({ step, live, clear, still = step < 4 ? 'grey' : 'painted', className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    let stop;
    let gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('../gl/film.js').then((m) => m.play(ref.current, step, calm(), live)).then((end) => { if (gone) end(); else { stop = end; ref.current.classList.add('on'); } })
        .catch((err) => console.warn('The moving picture could not start.', err));
    }, { rootMargin: '700px' });
    io.observe(ref.current);
    return () => { gone = true; io.disconnect(); stop?.(); };
  }, [step, live]);
  return <div className={`film ${className}`} {...(!clear && { 'data-tilt': '' })} style={{ backgroundImage: `url(/images/finish/krishna-${still}.webp)` }}><canvas ref={ref} aria-hidden="true" {...(clear && { 'data-clear': '' })} /></div>;
}

// The turning gold arch behind Krishna and the stand below him, in 3D. It is left out where 3D is not available.
function Halo() {
  const ref = useRef(null);
  useEffect(() => {
    let stop;
    let gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('../gl/halo.js').then((m) => m.halo(ref.current, calm())).then((end) => { if (gone) end(); else { stop = end; ref.current.classList.add('on'); } })
        .catch((err) => console.warn('The 3D halo could not start.', err));
    }, { rootMargin: '500px' });
    io.observe(ref.current);
    return () => { gone = true; io.disconnect(); stop?.(); };
  }, []);
  return <canvas ref={ref} className="halo" aria-hidden="true" />;
}


// First screen: one Krishna is drawn, modelled, printed, joined, painted, checked and finished, over and over.
export function KrishnaHero() {
  const root = useRef(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const live = useRef({ reel: true, onStep: setStep, onTick: (u) => root.current?.style.setProperty('--u', u.toFixed(3)) }).current;
  live.paused = paused;
  useEffect(() => { if (calm()) { setPaused(true); setStep(6); } }, []);
  return (
    <section className="khero" ref={root} data-lean>
      <Halo />
      <Film step={0} live={live} clear still="painted" className="bare" />
      <div className="khero-text">
        <h1><Words text="We turn your idea into a statue" /></h1>
        <p>Sculptors and 3D printers in Hyderabad.</p>
        <div className="row"><StartProject /><a className="btn line" href="#making">See how</a></div>
      </div>
      <div className="reel">
        <ol>{steps.map((s, i) => (
          <li key={s.title}><button type="button" className={i === step ? 'on' : i < step ? 'done' : ''} aria-pressed={i === step} onClick={() => { setStep(i); live.first = i; live.go?.(i); }}><i /><span>{s.title}</span></button></li>
        ))}</ol>
        <button type="button" className="round quiet" aria-label={paused ? 'Play the story' : 'Pause the story'} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} /></button>
      </div>
    </section>
  );
}

export const KrishnaFinale = () => (
  <section className="make last" data-lean>
    <Halo />
    <Film step={6} clear className="bare" />
    <Rise className="wrap"><h2>Send a photo.<br />We'll make the statue.</h2>
      <div className="row"><Ask>Send it on WhatsApp</Ask><EmailLink className="btn line"><Icon name="mail" />Email it</EmailLink></div></Rise>
  </section>
);
