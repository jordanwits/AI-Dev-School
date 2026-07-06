// Console output for the JS sandbox — entries with a level dot each.
export default function Console({ entries, running }) {
  return (
    <div className="sandbox-console screen" aria-live="polite">
      <div className="console-bar">
        <span className="console-label">Console</span>
        {running && <span className="console-running">running…</span>}
      </div>
      <div className="console-body">
        {entries.length === 0 && !running && (
          <p className="console-empty">Press RUN to see output.</p>
        )}
        {entries.map((e, i) => (
          <div key={i} className={`console-line console-${e.level}`}>
            <span className={`console-dot dot-${e.level}`} aria-hidden="true" />
            <span className="console-text">{e.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
