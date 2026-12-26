import { useEffect, useState } from 'react';
import { monuments } from '../data/site.js';

// Each statue has a clay sculpt and a finished bronze view of the same pose.
const statues = ['Ekalavya', 'Jawaharlal Nehru', 'Madhusudan Reddy'].map((name, i) => ({
  ...monuments.find((m) => m.name === name),
  file: `/images/explain/${['ekalavya', 'nehru', 'madhusudan'][i]}`,
}));

export default function HeroStatue() {
  const [on, setOn] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (picked || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => setOn((n) => (n + 1) % statues.length), 7500);
    return () => window.clearInterval(id);
  }, [picked]);

  return (
    <div className="hs">
      <div className="hs-stage">
        <svg className="hs-ring" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="190" pathLength="720" />
        </svg>
        <div className="hs-disc" aria-hidden="true" />
        {statues.map((s, i) => (
          <div key={s.name} className={`hs-fig${on === i ? ' is-on' : ''}`} aria-hidden={on !== i}>
            <img className="clay" src={`${s.file}-clay.webp`} alt="" decoding="async" />
            <img className="bronze" src={`${s.file}.webp`} alt={`${s.name}, bronze statue`} decoding="async" fetchPriority={i === 0 ? 'high' : undefined} />
            <i className="scan" aria-hidden="true" />
          </div>
        ))}
        <div className="hs-plinth">
          <b>{statues[on].name}</b>
          <span>{statues[on].place}</span>
        </div>
      </div>
      <div className="hs-pick" role="group" aria-label="Choose a statue">
        {statues.map((s, i) => (
          <button key={s.name} type="button" aria-pressed={on === i} onClick={() => { setOn(i); setPicked(true); }}>
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
