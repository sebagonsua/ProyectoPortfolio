import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" → los assets se resuelven relativos al HTML,
// así el sitio funciona en un dominio propio o en un subpath (GitHub Pages).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
