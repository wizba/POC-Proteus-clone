import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@fritzing": path.resolve(__dirname, "./src/assets/fritzing-parts"),
      "@fritzing/breadboard": path.resolve(__dirname, "./src/assets/fritzing-parts/breadboard"),
      "@fritzing/schematic": path.resolve(__dirname, "./src/assets/fritzing-parts/schematic"),
      "@fritzing/metadata": path.resolve(__dirname, "./src/assets/fritzing-parts/metadata"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: true,
  },
})
