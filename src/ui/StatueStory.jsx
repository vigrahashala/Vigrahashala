import { useEffect, useRef, useState } from 'react';
import { Icon, Statue, calm } from './bits.jsx';
import { StartProject } from './Project.jsx';

// One statue goes through everything we do. Each word plays its part of the story, one after another, or when it is pressed.
const stages = [
  { word: 'Scan', time: 4.6, film: '/videos/scan-hanuman.mp4' },
  { word: 'Sculpt', time: 4.2 },
  { word: 'Print', time: 5.6, film: '/videos/farm-studio.mp4' },
  { word: 'Cast', time: 5, still: '/images/studio/service-bronze-casting.jpg' },
  { word: 'Install', time: 7, film: '/videos/shivaji-junction.mp4', full: true },
];

export default function StatueStory() {
  const root = useRef(null);
  const state = useRef({ yaw: 0.5, stage: 0, u: 0 }).current;
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const paused_ = useRef(false);
  paused_.current = paused;

  const go = (i, u = 0) => { state.stage = i; state.u = u; setStage(i); };

  useEffect(() => {
    if (calm()) { setPaused(true); go(3, 1); }
    let raf = 0;
    let last = 0;
    let ready = false;
    state.onReady = () => { ready = true; };
    const wait = setTimeout(() => { ready = true; }, 5000); // go on without 3D if it never comes
    const tick = (now) => {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      if (ready && !paused_.current) {
        state.u += dt / stages[state.stage].time;
        if (state.u >= 1) go((state.stage + 1) % stages.length);
      }
      root.current.style.setProperty('--u', Math.min(state.u, 1).toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      root.current?.querySelectorAll('video').forEach((v) => (e.isIntersecting && v.classList.contains('on') && !calm() ? v.play().catch(() => {}) : v.pause()));
      if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    io.observe(root.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(wait); };
  }, []);

  // The film of this stage plays from its start; the next one is fetched while this one is on.
  useEffect(() => {
    const films = [...root.current.querySelectorAll('video')];
    films.forEach((v) => {
      const mine = Number(v.dataset.stage);
      if (mine === stage) {
        if (!v.src) v.src = v.dataset.src;
        v.muted = true;
        v.currentTime = 0;
        if (!calm()) v.play().catch(() => {});
      } else {
        if (mine === (stage + 1) % stages.length && !v.src) { v.preload = 'auto'; v.src = v.dataset.src; }
        if (!v.paused) setTimeout(() => { if (state.stage !== mine) v.pause(); }, 900);
      }
    });
  }, [stage]);

  const pick = (i) => { go(i, calm() ? 0.98 : 0); };

  return (
    <section className={`hero ${stages[stage].full ? 'is-full' : ''}`} ref={root}>
      <div className="hero-films" aria-hidden="true">
        {stages.map((s, i) => (s.film
          ? <video key={s.word} data-stage={i} data-src={s.film} className={`${i === stage ? 'on' : ''} ${s.full ? 'full' : ''}`} muted loop playsInline preload="none" />
          : s.still && <img key={s.word} src={s.still} alt="" className={i === stage ? 'on' : ''} loading="lazy" />))}
      </div>
      <Statue scene="forge" state={state} className="hero-statue"><img src="/images/3d/shivaji.webp" alt="" fetchPriority="high" /></Statue>
      <div className="hero-text">
        <h1>What we do</h1>
        <ol>
          {stages.map((s, i) => (
            <li key={s.word}>
              <button type="button" className={i === stage ? 'on' : ''} aria-pressed={i === stage} onClick={() => pick(i)}>{s.word}</button>
            </li>
          ))}
        </ol>
        <div className="row">
          <StartProject />
          <a className="btn line" href="#list">Five services</a>
          <button type="button" className="round quiet" aria-label={paused ? 'Play the story' : 'Pause the story'} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} /></button>
        </div>
      </div>
    </section>
  );
}
