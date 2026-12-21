import { profileFiles } from "./scripts/public-profile.mjs";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { routePaths } from "./src/data/route-paths.js";
export default defineConfig({
  ssr: { noExternal: ["react-router"] },
  plugins: [{
    name: "portfolio-profile-preview",
    configureServer(server) {
      const files = profileFiles(routePaths.map(({href}) => href));
      server.middlewares.use((req, res, next) => {
        const path = req.url.split("?")[0];
        const file = files[path === "/profile" ? "/profile/" : path];
        if (!Object.hasOwn(files, path === "/profile" ? "/profile/" : path)) return next();
        res.setHeader("Content-Type", file[0] + "; charset=utf-8");
        res.end(file[1]);
      });
    }
  }],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: fileURLToPath(new URL("./index.html", import.meta.url)),
    },
  },
});
