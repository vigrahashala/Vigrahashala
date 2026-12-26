export default function Explainer({ img, title, side = true }) {
  const steps = [
    { t: 'Scan', b: 'Light sweeps over the idol or person. Nothing touches the surface.' },
    { t: 'Points', b: 'Millions of measured points record the true shape.' },
    { t: 'Model', b: 'The points become a clean 3D model to restore, resize or reproduce.' },
  ];
  return (
    <div className={`ex ex-scanning${side ? ' side' : ''}`} style={{ '--img': `url('${img}')` }}>
      <div className="stage" role="img" aria-label="How 3D scanning works: light sweeps the object, points are recorded, and points become a clean 3D surface.">
        <div className="fit">
          <div className="layer ghost" />
          <div className="layer dots" />
          <div className="layer mesh" />
          <div className="layer final ex-final-anim" />
          <div className="beam" />
        </div>
        <span className="plinth" />
      </div>
      <div className="ex-copy">
        {title && <h3>{title}</h3>}
        <ol>
          {steps.map((s) => (
            <li key={s.t}><b>{s.t}</b><span>{s.b}</span></li>
          ))}
        </ol>
      </div>
    </div>
  );
}
