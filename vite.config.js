import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// SPA on Vite + React. No env, no proxies — the app runs fully offline.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
