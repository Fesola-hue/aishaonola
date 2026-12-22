import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  publicDir: false,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: ".desk-beam-build",
    minify: true,
    lib: {
      entry: "src/desk-beam.tsx",
      formats: ["es"],
      fileName: () => "beam.js",
      cssFileName: "beam",
    },
  },
});
