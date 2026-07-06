import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// Self-hosted fonts (no CDN). Weight axis for all four; optical-size and
// italic axes for the serifs so display sizing and emphasis render true.
import "@fontsource-variable/fraunces/index.css";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource-variable/source-serif-4/index.css";
import "@fontsource-variable/source-serif-4/standard-italic.css";
import "@fontsource-variable/archivo/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";

import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/prism-theme.css";
import "./styles/app.css";

import App from "./App.jsx";
import { ProgressProvider } from "./lib/progress.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </BrowserRouter>
  </StrictMode>
);
