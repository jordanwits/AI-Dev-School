/*
  The logbook stamp badge: circular "LOGGED ✓ <date>". `animate` triggers the
  rubber-stamp entrance (used the moment a lesson is stamped).
*/
function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export default function Stamp({ date, animate = false, variant = "accent" }) {
  const cls = ["stamp", variant === "ok" ? "stamp-ok" : "", animate ? "stamp-animate" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={cls} role="img" aria-label={`Logged ${date ? formatDate(date) : ""}`.trim()}>
      <span className="stamp-word">LOGGED</span>
      <span className="stamp-check" aria-hidden="true">
        ✓
      </span>
      {date && <span className="stamp-date">{formatDate(date)}</span>}
    </span>
  );
}
