/*
  Inline stroke-style SVG glyphs — 16px default, currentColor, aria-hidden.
  No emoji anywhere in the UI chrome (DESIGN.md). Each is a small function so
  callers stay declarative: <IconTip />.
*/
function Svg({ children, size = 16, className, strokeWidth = 1.6 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

// tip = spark
export const IconTip = (p) => (
  <Svg {...p}>
    <path d="M12 3v3M12 18v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M3 12h3M18 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    <circle cx="12" cy="12" r="3.2" />
  </Svg>
);

// warning = triangle
export const IconWarn = (p) => (
  <Svg {...p}>
    <path d="M12 3.5 21 19H3L12 3.5Z" />
    <path d="M12 10v4" />
    <circle cx="12" cy="16.6" r="0.4" fill="currentColor" />
  </Svg>
);

// why = compass
export const IconWhy = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z" />
  </Svg>
);

// term = book
export const IconBook = (p) => (
  <Svg {...p}>
    <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z" />
    <path d="M5 19.5A1.5 1.5 0 0 1 6.5 18H19v3H6.5A1.5 1.5 0 0 1 5 19.5Z" />
  </Svg>
);

export const IconCheck = (p) => (
  <Svg {...p}>
    <path d="M4 12.5 9 17.5 20 6.5" />
  </Svg>
);

export const IconCross = (p) => (
  <Svg {...p}>
    <path d="M6 6 18 18M18 6 6 18" />
  </Svg>
);

export const IconCopy = (p) => (
  <Svg {...p}>
    <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
    <path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
  </Svg>
);

export const IconArrowRight = (p) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const IconArrowLeft = (p) => (
  <Svg {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Svg>
);

export const IconSearch = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2" />
  </Svg>
);

export const IconRun = (p) => (
  <Svg {...p}>
    <path d="M7 5.5 18 12 7 18.5Z" fill="currentColor" stroke="none" />
  </Svg>
);

export const IconReset = (p) => (
  <Svg {...p}>
    <path d="M4 5.5v4h4" />
    <path d="M4.6 9.5A8 8 0 1 1 3.5 14" />
  </Svg>
);

export const IconMenu = (p) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const IconCompass = (p) => <IconWhy {...p} />;
