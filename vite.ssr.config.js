import { defineConfig } from "vite";
export default defineConfig({
  ssr: { noExternal: ["react-router"] },
  build: { outDir: ".ssr", emptyOutDir: true },
});
