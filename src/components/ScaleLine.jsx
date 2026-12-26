import { useEffect, useRef, useState } from 'react';
import UiIcon from './UiIcon.jsx';
import { site } from '../data/site.js';

const MIN = 0.5; // 6 inch
const MAX = 100;
const PERSON = 5.6;
const statues = [
  { name: 'Buddha', img: '/images/explain/buddha.webp', w: 303, h: 700 },
  { name: 'Ekalavya', img: '/images/explain/ekalavya.webp', w: 424, h: 700 },
  { name: 'Nehru', img: '/images/explain/nehru.webp', w: 379, h: 700 },
];
const stops = [[0.5, '6 inch'], [2, '2 ft'], [6, '6 ft'], [16, '16 ft'], [55, '55 ft'], [100, '100 ft']];

// The slider runs from 0 to 1; each step multiplies the height, so small sizes get as much room as big ones.
const toFt = (v) => MIN * (MAX / MIN) ** v;
const toV = (ft) => Math.log(ft / MIN) / Math.log(MAX / MIN);

function label(ft) {
  if (ft >= 10) return `${Math.round(ft)} ft`;
  const inches = Math.round(ft * 12);
  if (inches < 12) return `${inches} inch`;
  return inches % 12 ? `${Math.floor(inches / 12)} ft ${inches % 12} in` : `${inches / 12} ft`;
}

function use(ft) {
  if (ft < 1.5) return 'For a puja room, a desk or a gift.';
  if (ft < 4) return 'For a home, an office or a school.';
  if (ft < 8) return 'Around life size.';
  if (ft < 25) return 'For a road circle, a park or a temple.';
  if (ft < 54) return 'A landmark you can see from far away.';
  if (ft < 57) return 'As tall as our tallest statue so far.';
  return 'Made in sections and joined on site.';
}

export default function ScaleLine() {
  const [v, setV] = useState(toV(16));
  const [who, setWho] = useState(0);
  const box = useRef(null);
  const frame = useRef(0);
  const touched = useRef(false);

  const glide = (from, to, ms) => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(Math.max((t - t0) / ms, 0), 1);
      setV(from + (to - from) * (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2));
      if (p < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  // The first time it is seen, the statue grows from 6 inch to 16 ft by itself, unless a size was already chosen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (!touched.current) glide(0, toV(16), 3600);
    }, { threshold: 0.45 });
    io.observe(box.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);

  const ft = toFt(v);
  const s = statues[who];
  const view = Math.max(ft, 6.8); // feet that fit in the picture
  const size = label(ft);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello VigrahaShala, I'd like a quote for a ${size} statue.`)}`;

  return (
    <section className="size" ref={box} aria-labelledby="size-title">
      <div className="size-sky" style={{ '--statue': ft / view, '--you': PERSON / view, '--world': 6.8 / view, '--tree': 38 / view, '--far': Math.min(Math.max((ft - 20) / 14, 0), 1), '--r': s.w / s.h }}>
        <div className="wrap size-head">
          <h2 id="size-title">How tall should it stand?</h2>
          <p className="size-ft">{size}</p>
          <p>{use(ft)}</p>
        </div>
        <div className="size-scene" aria-hidden="true">
          <div className="size-sun">
            <img src="/brand/logo-mark.png" alt="" loading="lazy" decoding="async" />
            <b>VigrahaShala</b>
          </div>
          <svg className="size-hills" viewBox="0 0 1200 160" preserveAspectRatio="none">
            <path d="M0 160V96C90 60 170 70 260 92S430 40 540 62S700 104 800 84S960 30 1060 58S1160 88 1200 74V160Z" fill="#E0BE78" />
            <path d="M0 160V126C120 104 230 122 340 128S560 98 680 116S900 138 1010 118S1140 108 1200 120V160Z" fill="#CDA65C" />
          </svg>
          {['a', 'b', 'c'].map((t) => (
            <svg key={t} className={`size-palm is-${t}`} viewBox="0 0 120 200">
              <path d="M57 200C60 150 56 100 62 56L67 56C63 100 66 150 65 200Z" />
              <path d="M64 58C50 34 26 30 8 46C28 42 46 46 64 58ZM64 58C52 48 28 54 18 76C34 62 48 58 64 58ZM64 58C78 32 104 30 116 48C98 42 80 46 64 58ZM64 58C80 48 102 58 108 80C94 64 80 58 64 58ZM64 58C58 34 66 14 84 8C74 24 70 40 64 58ZM64 58C54 40 42 16 28 14C42 26 52 42 64 58Z" />
            </svg>
          ))}
          <img className="size-statue" src={s.img} alt="" width={s.w} height={s.h} loading="lazy" decoding="async" />
          <span className="size-rule"><b>{size}</b></span>
          <svg className="size-you" viewBox="0 0 70 180">
            <path d="M35 2C29.800 2 26.500 6 26.500 11.800C26.500 17 28.600 21.300 31.200 23.300L30.800 28.500C25 31.500 15.500 31.500 13 39.500C10.500 48 10.300 60 9.300 69C8.600 76 7 83 8.200 90C9 94.500 12.600 95 13.600 90.500C14.400 84 15.800 77 17 70L20.300 52C21.300 62 21.600 70 20.600 80C19.300 98 20.400 117 21.700 137C22.300 149 21.800 160 21 169C20.600 173.500 17 175.500 16.200 178.500H30C30.800 169 31 157 31.800 145L35 103L38.200 145C39 157 39.200 169 40 178.500H53.800C53 175.500 49.400 173.500 49 169C48.200 160 47.700 149 48.300 137C49.600 117 50.700 98 49.400 80C48.400 70 48.700 62 49.700 52L53 70C54.200 77 55.600 84 56.400 90.500C57.400 95 61 94.500 61.800 90C63 83 61.400 76 60.700 69C59.700 60 59.500 48 57 39.500C54.500 31.500 45 31.500 39.200 28.500L38.800 23.300C41.400 21.300 43.500 17 43.500 11.800C43.500 6 40.200 2 35 2Z" />
          </svg>
          <span className="size-youtag">You</span>
        </div>
      </div>

      <div className="size-ground on-night">
        <div className="wrap">
          <label className="sr-only" htmlFor="size-range">Statue height</label>
          <input
            id="size-range"
            type="range"
            min="0"
            max="1"
            step="0.001"
            value={v}
            aria-valuetext={size}
            style={{ '--v': v }}
            onChange={(e) => { touched.current = true; cancelAnimationFrame(frame.current); setV(Number(e.target.value)); }}
          />
          <div className="size-stops">
            {stops.map(([h, text]) => (
              <button key={h} type="button" style={{ '--v': toV(h) }} aria-pressed={Math.abs(v - toV(h)) < 0.004} onClick={() => { touched.current = true; glide(v, toV(h), 1100); }}>{text}</button>
            ))}
          </div>
          <div className="size-foot">
            <div className="hs-pick" role="group" aria-label="Choose a statue">
              {statues.map((x, i) => <button key={x.name} type="button" aria-pressed={who === i} onClick={() => setWho(i)}>{x.name}</button>)}
            </div>
            <a className="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">
              <UiIcon name="whatsapp" size={18} />
              <span>Ask the price for {size}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
