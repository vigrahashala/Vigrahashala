export default function Faq({ items, title = 'Good to know' }) {
  return (
    <section className="section">
      <div className="wrap faq">
        <div className="section-head"><h2>{title}</h2></div>
        <div className="qa">
          {items.map((f) => (
            <details key={f.title}>
              <summary>{f.title}</summary>
              <p>{f.body}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
