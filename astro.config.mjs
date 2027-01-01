import { defineConfig } from "astro/config";

// Netlify publica en la raíz; GitHub Pages, en /Portafolio (ver .github/workflows).
export default defineConfig({
  site: "https://luiscorrales.netlify.app",
  base: process.env.BASE_PATH ?? "/",
});
