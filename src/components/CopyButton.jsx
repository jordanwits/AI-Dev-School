/*
  Copy-to-clipboard button. Copies the raw text, flips to "copied" for 1.2s.
  Falls back to a hidden textarea + execCommand when the async API is absent.
*/
import { useEffect, useRef, useState } from "react";
import { IconCopy, IconCheck } from "./Icons.jsx";

export default function CopyButton({ text, label = "Copy", className = "" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1200);
    } catch {
      /* clipboard blocked — silently no-op */
    }
  }

  return (
    <button
      type="button"
      className={`copy-btn ${className}`}
      onClick={copy}
      aria-label={copied ? "Copied" : label}
    >
      {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
      <span>{copied ? "copied" : label}</span>
    </button>
  );
}
