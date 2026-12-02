import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Відносні шляхи до ресурсів для коректної роботи як локально, так і на GitHub Pages
  base: "./",
});