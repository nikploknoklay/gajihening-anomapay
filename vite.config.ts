import { defineConfig } from "vite";

// Per SDK README guidance: @anomaorg/arm-bindings locates its WASM binary
// relative to import.meta.url, so exclude it from dev pre-bundling.
export default defineConfig({
  // Relative base so the built demo works on GitHub Pages project sites
  // (/<repo>/) as well as Vercel/Netlify root hosting.
  base: "./",
  optimizeDeps: { exclude: ["@anomaorg/arm-bindings"] },
});
