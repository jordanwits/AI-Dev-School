/*
  Prism core + the exact language set from DESIGN.md, loaded once.
  Import order matters: clike underpins javascript; javascript underpins jsx.
  Autoloader and default themes are deliberately NOT used — our theme is
  hand-written in styles/prism-theme.css.
*/
import Prism from "prismjs";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-json";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-diff";
import "prismjs/components/prism-csharp"; // gamedev course (C# scripts)
import "prismjs/components/prism-yaml"; // gamedev course (Unity assets, CI)

// Content langs map to Prism grammar names. Unknown langs render as plain text.
const LANG_ALIAS = {
  js: "javascript",
  jsx: "jsx",
  html: "markup",
  css: "css",
  json: "json",
  sql: "sql",
  bash: "bash",
  diff: "diff",
  csharp: "csharp",
  yaml: "yaml",
  text: null,
};

// Highlight a single line of source, returning HTML for that line's tokens.
// We tokenise per-line so line-level dimming/highlighting stays simple.
export function highlightLine(line, lang) {
  const grammarName = LANG_ALIAS[lang];
  if (!grammarName) return escapeHtml(line);
  const grammar = Prism.languages[grammarName];
  if (!grammar) return escapeHtml(line);
  return Prism.highlight(line, grammar, grammarName);
}

// Split code into lines, each highlighted independently.
export function highlightLines(code, lang) {
  return code.split("\n").map((line) => highlightLine(line, lang));
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default Prism;
