import { useEffect, useRef, useState } from 'react';
import { monuments } from '../data/work.js';
import { Ask, Clip, Icon, Rise, Statue, calm } from './bits.jsx';
import { EmailLink } from './contact.jsx';

// Scrolling turns one statue into a thousand.
export function Copies() {
  const root = useRef(null);
  const out = useRef(null);
  const state = useRef({ target: 0 }).current;
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const b = root.current.getBoundingClientRect();
      state.target = calm() ? 1 : Math.min(Math.max(-b.top / (b.height - window.innerHeight) * 1.25, 0), 1);
      out.current.textContent = (state.count || 1).toLocaleString('en-IN');
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(tick); });
    io.observe(root.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section className="copies" ref={root}>
      <div className="copies-in">
        <Statue scene="army" state={state} className="copies-3d" />
        <div className="copies-text">
          <h2>One mould.<br /><b ref={out} aria-hidden="true">1</b><span className="sr">Up to 1,000</span> made.</h2>
        </div>
      </div>
    </section>
  );
}

const others = monuments.filter((m) => !m.img.includes('shivaji')); // Shivaji is on the Services page

// Monuments stand round the visitor on the inside of a ring, in 3D. It turns by itself; drag it, or press a card to turn that one over.
export function Monuments() {
  const ring = useRef(null);
  const [paused, setPaused] = useState(false);
  const [back, setBack] = useState(-1);
  const state = useRef({ at: 0, speed: 0, held: false, over: false, moved: 0, to: null }).current;
  state.paused = paused || back >= 0;
  useEffect(() => {
    const cards = [...ring.current.children];
    const n = cards.length;
    const still = calm();
    let raf = 0;
    let last = 0;
    const place = () => {
      const pitch = cards[0].offsetWidth + 22;
      const angle = window.innerWidth < 900 ? 0.24 : 0.19;
      const radius = pitch / angle;
      cards.forEach((c, i) => {
        const d = ((((i - state.at) % n) + n + n / 2) % n) - n / 2; // how many cards from the middle
        const a = d * angle;
        const far = Math.abs(d);
        c.style.transform = `translate3d(${(Math.sin(a) * radius).toFixed(1)}px, 0, ${((1 - Math.cos(a)) * radius).toFixed(1)}px) rotateY(${(-a).toFixed(4)}rad)`;
        c.style.opacity = Math.min(Math.max(n / 2 - far, 0) * 2, 1);
        c.style.visibility = far > n / 2 - 0.05 ? 'hidden' : '';
      });
    };
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (state.to !== null) {
        const gap = ((((state.to - state.at) % n) + n + n / 2) % n) - n / 2;
        state.at += gap * Math.min(dt * 6, 1);
        if (Math.abs(gap) < 0.004) state.to = null;
      } else if (!state.held) {
        const want = still || state.paused || state.over ? 0 : 0.22;
        state.speed += (want - state.speed) * Math.min(dt * 2.4, 1);
        state.at += state.speed * dt;
      }
      place();
      raf = requestAnimationFrame(tick);
    };
    place();
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(tick); } });
    io.observe(ring.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const down = (e) => { Object.assign(state, { held: true, moved: 0, x: e.clientX, time: e.timeStamp, speed: 0, to: null }); };
  const move = (e) => {
    if (!state.held) return;
    const by = -(e.clientX - state.x) / (ring.current.firstChild.offsetWidth + 22);
    state.moved += Math.abs(e.clientX - state.x);
    if (state.moved > 6 && !ring.current.hasPointerCapture(e.pointerId)) ring.current.setPointerCapture(e.pointerId);
    state.speed = Math.min(Math.max(by / Math.max((e.timeStamp - state.time) / 1000, 0.008), -5), 5);
    Object.assign(state, { at: state.at + by, x: e.clientX, time: e.timeStamp });
  };
  const up = () => { state.held = false; };
  return (
    <section className="parade">
      <Rise className="head wrap"><h2>Standing in cities today</h2>
        <button type="button" className="round quiet" aria-label={paused ? 'Turn the ring' : 'Stop the ring'} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} /></button>
      </Rise>
      <div className="ring-view">
        <div className="ring" ref={ring} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerEnter={(e) => { state.over = e.pointerType === 'mouse'; }} onPointerLeave={() => { state.over = false; }}>
          {others.map((m, i) => (
            <button key={m.name} type="button" className={`flip ${back === i ? 'back' : ''}`} aria-label={`${m.name}. ${m.place}`}
              onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) state.to = i; }}
              onClick={() => { if (state.moved > 6) return; state.to = i; setBack(back === i ? -1 : i); }}>
              <span className="flip-in">
                <span className="face"><img src={m.img} alt="" loading="lazy" draggable="false" /><strong>{m.name}</strong></span>
                <span className="face rear">
                  <span className="size">{m.place.split(' · ')[0]}</span>
                  <strong>{m.name}</strong>
                  {m.place.includes(' · ') && <span>{m.place.split(' · ')[1]}</span>}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Finale() {
  return (
    <section className="finale">
      <Clip src="/videos/rajiv-circle.mp4" poster="/images/monuments/rajiv.jpg" pos="center 30%" />
      <Rise className="wrap"><h2>Send a photo.<br />We'll make the statue.</h2><div className="row"><Ask>Send it on WhatsApp</Ask><EmailLink className="btn line"><Icon name="mail" />Email it</EmailLink></div></Rise>
    </section>
  );
}
