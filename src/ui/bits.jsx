import { useEffect, useRef, useState } from 'react';
import { whatsapp } from '../data/site.js';

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const paths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  play: 'M7 5v14l12-7z',
  pause: 'M8 5v14M16 5v14',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 8h16M4 16h16',
  phone: 'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  pin: 'M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.500C5 14.700 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  home: 'M3 11l9-7 9 7M5.500 9.500V20h13V9.500M10 20v-6h4v6',
  about: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.800 3.500 2.700 3.500 5.500',
  services: 'M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5',
  gallery: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M16 9.500a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  contact: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12.500h5',
  instagram: 'M7.500 3h9A4.500 4.500 0 0 1 21 7.500v9a4.500 4.500 0 0 1-4.500 4.500h-9A4.500 4.500 0 0 1 3 16.500v-9A4.500 4.500 0 0 1 7.500 3zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7v.010',
  sculptures: 'M12 8.500a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600zM7 17v-2.500C7 11.500 9 10.500 12 10.500s5 1 5 4V17M5 17h14M4 21h16v-4H4z',
  'film-props': 'M3 10h18v10H3zM3 10l1-4.500 17-2.500.500 3.500L3 10M8 5l2 3.500M13.500 4.200l2 3.500',
  '3d-printing': 'M4 21V4h16v17zM4 8h16M10 8v3l2 2 2-2V8M8 18h8M9.500 15.500h5',
  '3d-scanning': 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M2.500 12h19M12 7.500l4 2.200v4.600l-4 2.200-4-2.200V9.700z',
  moulds: 'M3 9h18v11H3zM8 9c0 5 1.500 7.500 4 7.500S16 14 16 9M9.500 3.500v2M12 2.500v3M14.500 3.500v2',
  turn: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',
};
export function Icon({ name, size = 20 }) {
  if (name === 'whatsapp') return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.300-.200-3.100.800.800-3-.200-.300A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.250-.130-1.460-.720-1.690-.800-.220-.090-.390-.130-.550.120-.160.250-.630.800-.780.970-.140.160-.290.180-.530.060-.250-.120-1.040-.380-1.980-1.220-.730-.650-1.230-1.460-1.370-1.710-.140-.250-.010-.380.110-.500.110-.110.250-.290.370-.440.120-.140.160-.250.250-.410.080-.160.040-.310-.020-.430-.060-.120-.550-1.330-.760-1.820-.200-.480-.400-.410-.550-.420h-.470c-.160 0-.430.060-.660.310-.220.250-.860.840-.860 2.050s.880 2.380 1.010 2.540c.120.160 1.740 2.650 4.210 3.720.590.250 1.050.400 1.410.520.590.190 1.130.160 1.550.100.470-.070 1.460-.600 1.660-1.170.210-.580.210-1.070.150-1.170-.060-.110-.220-.170-.470-.290z" /></svg>
  );
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export const Ask = ({ children, text, className = '' }) => (
  <a className={`btn red ${className}`} href={whatsapp(text)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />{children}</a>
);

// A silent film that loads when it comes on screen and plays only while a good part of it is seen. With reduced motion it stays a still picture.
export function Clip({ src, poster, pos, label, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    v.muted = true;
    if (calm()) { if (!poster) { v.preload = 'metadata'; v.src = `${src}#t=1`; } return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !v.src) { v.preload = 'auto'; v.src = src; }
      if (e.intersectionRatio > 0.4) v.play().catch(() => {}); else v.pause(); // few films at once keeps the 3D smooth
    }, { threshold: [0, 0.4, 0.45] });
    io.observe(v);
    return () => io.disconnect();
  }, [src, poster]);
  return <video ref={ref} className={className} poster={poster} muted loop playsInline preload="none" style={{ objectPosition: pos }} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} />;
}

// Children rise into place the first time they are seen.
export function Rise({ as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ref.current?.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rise ${className}`} {...rest} />;
}

// A canvas for one scene of the 3D statue. state is shared with the scene; children are shown until 3D is ready, or if it is not available.
export function Statue({ scene, state, className = '', children }) {
  const canvas = useRef(null);
  const box = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    let stop;
    let gone = false;
    state.still = calm();
    const lean = (e) => { state.lean = (e.clientX / window.innerWidth) * 2 - 1; state.leanY = (e.clientY / window.innerHeight) * 2 - 1; };
    if (!state.still) window.addEventListener('pointermove', lean, { passive: true });
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      try {
        const [engine, scenes] = await Promise.all([import('../gl/engine.js'), import('../gl/scenes.js')]);
        if (gone || !engine.can3D()) return;
        stop = await engine.show(canvas.current, scenes[scene], state, box.current);
        if (gone) stop(); else { setOn(true); state.onReady?.(); }
      } catch (err) { console.warn('3D could not start, so the picture stays.', err); }
    }, { rootMargin: '600px' });
    io.observe(box.current);
    return () => { gone = true; io.disconnect(); window.removeEventListener('pointermove', lean); stop?.(); };
  }, [scene, state]);
  return (
    <div className={`statue ${on ? 'on' : ''} ${className}`} aria-hidden="true">
      <canvas ref={canvas} />
      <div className="statue-box" ref={box}>{children}</div>
    </div>
  );
}

// Words of a heading rise and turn into place, one after another.
export const Words = ({ text }) => <>{text.split(' ').map((w, i) => <span key={i}><span className="word" style={{ '--i': i }}>{w}</span>{' '}</span>)}</>;
