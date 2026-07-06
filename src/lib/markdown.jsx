/*
  A tiny renderer for the markdown subset defined in docs/CONTENT-SCHEMA.md.
  Returns React elements — never dangerouslySetInnerHTML, no markdown library.

  Block grammar (line-oriented): ## / ### headings, - / 1. lists (flat, no
  nesting), > blockquotes, blank-line-separated paragraphs. Code fences are
  NOT parsed here except when `allowFences` is set (mission steps only).
  Inline grammar: **bold**, *italic*, `code`, [text](https://url).
*/
import { Fragment } from "react";

let keySeq = 0;
const nextKey = () => `md-${keySeq++}`;

// --- Inline parsing: returns an array of strings / React elements. ---
export function renderInline(text) {
  if (text == null) return null;
  const out = [];
  let rest = String(text);

  // Ordered by precedence. Each pattern captures its inner content.
  const patterns = [
    { re: /`([^`]+)`/, render: (m) => <code key={nextKey()} className="md-code">{m[1]}</code> },
    { re: /\*\*([^*]+)\*\*/, render: (m) => <strong key={nextKey()}>{renderInline(m[1])}</strong> },
    { re: /\*([^*]+)\*/, render: (m) => <em key={nextKey()}>{renderInline(m[1])}</em> },
    {
      re: /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/,
      render: (m) => (
        <a key={nextKey()} href={m[2]} target="_blank" rel="noopener noreferrer">
          {m[1]}
        </a>
      ),
    },
  ];

  // Walk the string, always taking the earliest-matching pattern next.
  while (rest.length) {
    let best = null;
    for (const p of patterns) {
      const m = p.re.exec(rest);
      if (m && (best === null || m.index < best.m.index)) best = { p, m };
    }
    if (!best) {
      out.push(rest);
      break;
    }
    if (best.m.index > 0) out.push(rest.slice(0, best.m.index));
    out.push(best.p.render(best.m));
    rest = rest.slice(best.m.index + best.m[0].length);
  }
  return out;
}

// --- Block parsing --- returns an array of React elements.
export function renderMarkdown(src, { allowFences = false } = {}) {
  if (!src) return null;
  const lines = String(src).replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  const isBlank = (l) => l.trim() === "";

  while (i < lines.length) {
    const line = lines[i];

    if (isBlank(line)) {
      i++;
      continue;
    }

    // Fenced code — only when explicitly allowed (mission steps).
    if (allowFences && line.trim().startsWith("```")) {
      const fence = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        fence.push(lines[i]);
        i++;
      }
      i++; // consume closing fence
      blocks.push({ type: "fence", code: fence.join("\n") });
      continue;
    }

    // Headings
    const h = /^(#{2,3})\s+(.*)$/.exec(line);
    if (h) {
      blocks.push({ type: h[1].length === 2 ? "h2" : "h3", text: h[2] });
      i++;
      continue;
    }

    // Blockquote — consume consecutive `>` lines.
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "quote", text: quote.join(" ") });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Paragraph — accumulate until a blank line or a block-starting line.
    const para = [line];
    i++;
    while (
      i < lines.length &&
      !isBlank(lines[i]) &&
      !/^(#{2,3}\s|>|\s*[-*]\s|\d+\.\s|```)/.test(lines[i])
    ) {
      para.push(lines[i]);
      i++;
    }
    blocks.push({ type: "p", text: para.join(" ") });
  }

  return blocks.map((b) => renderBlock(b));
}

function renderBlock(b) {
  const key = nextKey();
  switch (b.type) {
    case "h2":
      return (
        <h2 key={key} className="md-h2">
          {renderInline(b.text)}
        </h2>
      );
    case "h3":
      return (
        <h3 key={key} className="md-h3">
          {renderInline(b.text)}
        </h3>
      );
    case "quote":
      return (
        <blockquote key={key} className="md-quote">
          {renderInline(b.text)}
        </blockquote>
      );
    case "ul":
      return (
        <ul key={key} className="md-ul">
          {b.items.map((it) => (
            <li key={nextKey()}>{renderInline(it)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={key} className="md-ol">
          {b.items.map((it) => (
            <li key={nextKey()}>{renderInline(it)}</li>
          ))}
        </ol>
      );
    case "fence":
      // Rendered by the caller-provided fence renderer where needed; the
      // default is a plain screen mini-block. Mission wires its own copy UI.
      return (
        <pre key={key} className="md-fence">
          <code>{b.code}</code>
        </pre>
      );
    default:
      return (
        <p key={key} className="md-p">
          {renderInline(b.text)}
        </p>
      );
  }
}

// Split markdown into structured blocks without rendering — used by Mission
// to intercept fenced snippets and wrap them in copy-blocks.
export function parseBlocks(src, { allowFences = false } = {}) {
  if (!src) return [];
  const lines = String(src).replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  const isBlank = (l) => l.trim() === "";
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) { i++; continue; }
    if (allowFences && line.trim().startsWith("```")) {
      const fence = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) { fence.push(lines[i]); i++; }
      i++;
      blocks.push({ type: "fence", code: fence.join("\n") });
      continue;
    }
    // Everything non-fence is grouped as a text run up to the next fence/blank.
    const run = [line];
    i++;
    while (i < lines.length && !isBlank(lines[i]) && !(allowFences && lines[i].trim().startsWith("```"))) {
      run.push(lines[i]);
      i++;
    }
    blocks.push({ type: "text", text: run.join("\n") });
  }
  return blocks;
}

// Convenience wrapper component.
export function Markdown({ children, allowFences = false }) {
  return <Fragment>{renderMarkdown(children, { allowFences })}</Fragment>;
}
