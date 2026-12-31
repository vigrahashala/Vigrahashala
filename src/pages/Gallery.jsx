import { useRef, useState } from 'react';
import { gallery, kinds } from '../data/work.js';
import { Ask, Icon } from '../ui/bits.jsx';

export default function Gallery() {
  const [kind, setKind] = useState('');
  const [at, setAt] = useState(0);
  const box = useRef(null);
  const shown = gallery.filter((g) => !kind || g.of === kind);
  const now = shown[at];
  const step = (by) => setAt((at + by + shown.length) % shown.length);
  return (
    <div className="wrap page-top">
      <h1>Our work</h1>
      <div className="chips" role="group" aria-label="Show only">
        {[{ id: '', label: 'All' }, ...kinds].map((k) => <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => { setKind(k.id); setAt(0); }}>{k.label}</button>)}
      </div>
      <div className="wall" key={kind}>
        {shown.map((g, i) => (
          <button key={g.src} type="button" onClick={() => { setAt(i); box.current.showModal(); }}><img src={g.src} alt={g.title} loading={i < 6 ? 'eager' : 'lazy'} /><span>{g.title}</span></button>
        ))}
      </div>
      <dialog ref={box} className="viewer" aria-label={now?.title} onClick={(e) => e.target === box.current && box.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {now && <figure><img src={now.src} alt="" /><figcaption>{now.title}<Ask className="small" text={`Hello VigrahaShala, I would like something like this: ${now.title}.`}>Ask for one like this</Ask></figcaption></figure>}
        <button type="button" className="round prev" aria-label="Previous" onClick={() => step(-1)}><Icon name="arrow" /></button>
        <button type="button" className="round next" aria-label="Next" onClick={() => step(1)}><Icon name="arrow" /></button>
        <button type="button" className="round shut" aria-label="Close" onClick={() => box.current.close()}><Icon name="close" /></button>
      </dialog>
    </div>
  );
}
