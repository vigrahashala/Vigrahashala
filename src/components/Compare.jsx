// A small comparison table: `head` is the column titles, each row starts with its label.
export default function Compare({ title, lede, head, rows }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><h2>{title}</h2>{lede && <p>{lede}</p>}</div>
        <div className="compare">
          <table>
            <thead><tr><td />{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map(([label, ...cells]) => (
                <tr key={label}><th scope="row">{label}</th>{cells.map((c, i) => <td key={head[i]}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
