import { useRef } from 'react';
import UiIcon from './UiIcon.jsx';

// A row of tall photos that scrolls sideways: swipe, trackpad, keyboard or the two buttons.
export default function StatueRail({ items, onOpen }) {
  const rail = useRef(null);
  const bar = useRef(null);

  const move = (dir) => rail.current.scrollBy({ left: dir * rail.current.clientWidth * 0.7, behavior: 'smooth' });
  const onScroll = () => {
    const el = rail.current;
    bar.current.style.setProperty('--p', el.scrollLeft / (el.scrollWidth - el.clientWidth));
  };

  return (
    <>
      <ul className="rail" ref={rail} onScroll={onScroll}>
        {items.map((m, i) => (
          <li key={m.name} className={m.w > m.h ? 'is-wide' : undefined}>
            <button type="button" className="lb-trigger" onClick={() => onOpen(i)} aria-label={`View larger: ${m.name}`}>
              <span className="frame">
                <img src={m.img} alt={m.alt} loading="lazy" decoding="async" width={m.w} height={m.h} />
              </span>
              <b>{m.name}</b>
              <span>{m.place}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="wrap rail-foot">
        <p className="mon-note">Bronze views made from our own sculpting models, shown in sample settings.</p>
        <span className="rail-bar" ref={bar} aria-hidden="true"><i /></span>
        <div className="rail-btns">
          <button type="button" onClick={() => move(-1)} aria-label="Previous statues"><UiIcon name="arrowRight" size={20} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next statues"><UiIcon name="arrowRight" size={20} /></button>
        </div>
      </div>
    </>
  );
}
