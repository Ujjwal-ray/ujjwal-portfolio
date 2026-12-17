import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// If you deploy to GitHub Pages at https://<user>.github.io/<repo>/,
// set base to "/<repo>/". For Vercel or Netlify, leave it as "/".
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
});
