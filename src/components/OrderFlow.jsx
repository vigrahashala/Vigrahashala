import { useEffect, useRef, useState } from 'react';

const steps = [
  { t: 'Send a photo or an idea', b: 'A photo, a drawing or a few words on WhatsApp is enough to start.' },
  { t: 'We sculpt it in 3D', b: 'Our artists sculpt it digitally and send you views from every side.' },
  { t: 'You approve', b: 'Ask for changes until it is right. Nothing is made before your OK.' },
  { t: 'We make it', b: '3D printed, cast in bronze, brass or FRP, and finished by hand.' },
  { t: 'Delivered and installed', b: 'Transported and fixed on site, with photos at every stage.' },
];

export default function OrderFlow({ bronze, clay, installed }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef(null);

  // Wide screens: the step in the middle of the screen is the one shown.
  useEffect(() => {
    if (!window.matchMedia('(min-width: 901px)').matches) return undefined;
    const items = [...listRef.current.children];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(items.indexOf(e.target)); }),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Small screens: the steps play one after another until one is tapped.

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (paused || window.matchMedia('(min-width: 901px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % steps.length), 3200);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div
      className="of"
      style={{ '--bronze': `url('${bronze}')`, '--clay': `url('${clay}')` }}
    >
      <div
        className="stage"
        role="img"
        aria-label={`Order step ${active + 1}: ${steps[active].t}`}
      >
        <div className={`sc s0${active === 0 ? ' is-active' : ''}`}>
          <div className="phone">
            <div className="ph-top"><i /><b>VigrahaShala</b></div>
            <div className="chat">
              <div className="msg in pic"><span className="photo" /></div>
              <div className="msg in">Can you make this as a 9 ft bronze statue?</div>
              <div className="msg out">Yes. We will send you a 3D view first.</div>
            </div>
          </div>
        </div>
        <div className={`sc s1${active === 1 ? ' is-active' : ''}`}>
          <div className="screen">
            <div className="ui"><i /><i /><i /><span>Digital sculpt</span></div>
            <div className="floor" />
            <div className="fig clay" />
            <div className="fig wire" />
          </div>
        </div>
        <div className={`sc s2${active === 2 ? ' is-active' : ''}`}>
          <div className="screen light">
            <div className="ui"><i /><i /><i /><span>Your review</span></div>
            <div className="fig bronze" />
            <div className="ok"><span aria-hidden="true">✓</span> Approved</div>
          </div>
        </div>
        <div className={`sc s3${active === 3 ? ' is-active' : ''}`}>
          <div className="bay">
            <div className="frame-l" /><div className="frame-r" /><div className="rail" />
            <div className="fig ghost" />
            <div className="fig build" />
            <div className="fig build lines" />
            <div className="bed" />
          </div>
        </div>
        <div className={`sc s4${active === 4 ? ' is-active' : ''}`}>
          <div className="photo-big" style={{ backgroundImage: `url('${installed}')` }} />
          <div className="tag">Installed on site</div>
        </div>
      </div>

      <ol className="list" ref={listRef}>
        {steps.map((s, i) => (
          <li key={s.t}>
            <button
              type="button"
              aria-current={active === i ? 'step' : undefined}
              onClick={(e) => {
                setPaused(true);
                setActive(i);
                if (window.matchMedia('(min-width: 901px)').matches) e.currentTarget.scrollIntoView({ block: 'center', behavior: 'smooth' });
              }}
            >
              <b>{s.t}</b>
              <span>{s.b}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
