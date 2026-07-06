/*
  Odometer digits that roll vertically when the value changes. Each digit is a
  reel of 0–9 translated to the current digit; CSS transitions the roll.
*/
import { useEffect, useState } from "react";

function Digit({ value }) {
  // value is a single character 0–9. Reel offset = -value em.
  const n = Number(value);
  return (
    <span className="odometer-digit" aria-hidden="true">
      <span className="odometer-reel" style={{ transform: `translateY(-${n}em)` }}>
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
}

export default function Odometer({ value, className = "" }) {
  const str = String(value);
  // Digits render at 0 for one frame, then take their real value so the
  // mount transition rolls. Re-scheduling on every effect run keeps this
  // correct under StrictMode's dev double-mount (the first frame is
  // cancelled by cleanup, the second one lands).
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <span className={`odometer ${className}`}>
      {/* Accessible plain number; reels are decorative. */}
      <span className="sr-only">{str}</span>
      {str.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <Digit key={i} value={ready ? ch : "0"} />
        ) : (
          <span key={i} aria-hidden="true">
            {ch}
          </span>
        )
      )}
    </span>
  );
}
