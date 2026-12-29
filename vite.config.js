import { profileFiles } from "./scripts/public-profile.mjs";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { routePaths } from "./src/data/route-paths.js";
const uiSource = path => fileURLToPath(new URL("./packages/ellie-ui/src/" + path, import.meta.url));

export default defineConfig({
  ssr: { noExternal: ["react-router"] },
  plugins: [{
    // In development, read the design system from source so edits to files such
    // as typography.js appear on save. Production still uses the built package.
    name: "ellie-ui-source",
    apply: "serve",
    config: () => ({
      resolve: {
        alias: [
          { find: /^@ellie\/ui\/styles\.css$/, replacement: uiSource("styles/index.css") },
          { find: /^@ellie\/ui$/, replacement: uiSource("index.jsx") },
        ],
      },
    }),
  }, {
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
