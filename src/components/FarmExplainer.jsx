const colours = ['#C9874A', '#8A4F1D', '#D9A066', '#6E5B4A', '#B9773D', '#E3B985', '#9C6A3C', '#7D8A96', '#C49A6C', '#A45E2A', '#5F6E7A', '#D2A679'];
const parts = Array.from({ length: 24 }, (_, i) => ({ i, c: colours[i % colours.length] }));
const figPath = 'M50 6c9 0 15 7 15 16s-6 17-15 17-15-8-15-17S41 6 50 6zM34 44h32c8 0 13 6 14 13l6 58c1 6-3 10-8 10-4 0-7-3-8-7l-3-34v170c0 7-5 11-11 11s-10-4-10-11V160h-2v100c0 7-4 11-10 11s-11-4-11-11V90l-3 34c-1 4-4 7-8 7-5 0-9-4-8-10l6-58c1-7 6-13 14-13z';

export default function FarmExplainer() {
  return (
    <div className="fx" role="region" aria-label="How a print farm works: one statue is cut into parts, printed in parallel on 100+ printers, then joined">
      <ol className="fx-steps">
        <li>
          <svg viewBox="0 0 100 280" className="fig" aria-hidden="true"><path d={figPath} fill="#D9D4CC" /></svg>
          <b>1. Your statue</b><span>The full-size 3D model</span>
        </li>
        <li>
          <svg viewBox="0 0 100 280" className="fig" aria-hidden="true">
            <defs><clipPath id="fxc"><path d={figPath} /></clipPath></defs>
            <g clipPath="url(#fxc)">
              {Array.from({ length: 6 }, (_, r) =>
                Array.from({ length: 2 }, (_, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 50}
                    y={r * 47}
                    width="50"
                    height="47"
                    fill={colours[(r * 2 + c) % colours.length]}
                    className="cut"
                    style={{ '--d': `${(r * 2 + c) * 0.08}s` }}
                  />
                ))
              )}
            </g>
            <g stroke="#fff" strokeWidth="2" clipPath="url(#fxc)">
              {[47, 94, 141, 188, 235].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} />)}
              <line x1="50" x2="50" y1="0" y2="280" />
            </g>
          </svg>
          <b>2. Cut into parts</b><span>Each part fits one printer</span>
        </li>
        <li className="farm-grid">
          <ul className="printers" aria-hidden="true">
            {parts.map((p) => (
              <li key={p.i} style={{ '--c': p.c, '--d': `${(p.i % 12) * 0.12}s` }}><i /></li>
            ))}
          </ul>
          <b>3. All print at once</b><span>Every printer makes its own part</span>
        </li>
        <li>
          <svg viewBox="0 0 100 280" className="fig" aria-hidden="true">
            <defs>
              <linearGradient id="fxb" x1="0" x2="1">
                <stop offset="0" stopColor="#5A3517" />
                <stop offset=".5" stopColor="#B9773D" />
                <stop offset="1" stopColor="#4A2B12" />
              </linearGradient>
            </defs>
            <path d={figPath} fill="url(#fxb)" />
          </svg>
          <b>4. Joined &amp; finished</b><span>One statue, ready to deliver</span>
        </li>
      </ol>

      <div className="fx-time">
        <p className="fx-ex">Example: a 6 ft statue needs about 1,400 hours of printing.</p>
        <div className="bar"><span className="lab">One printer</span><span className="track"><span className="fill slow" /></span><b>about 2 months</b></div>
        <div className="bar"><span className="lab">Our farm</span><span className="track"><span className="fill fast" /></span><b>2 to 3 days</b></div>
      </div>
    </div>
  );
}
