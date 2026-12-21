import { addMetadata, writeProfile } from "./public-profile.mjs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { renderPage } from "../.ssr/prerender.js";
import { routePaths } from "../src/data/route-paths.js";

const paths = routePaths.map(({href}) => href);
const template = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
for (const path of paths) {
  const file = new URL(`../dist${path}index.html`, import.meta.url);
  await mkdir(dirname(fileURLToPath(file)), { recursive: true });
  const html = addMetadata(template, path);
  if (!html.includes('<div id="root"></div>')) throw new Error(`Missing render target: ${path}`);
  await writeFile(file, html.replace('<div id="root"></div>', () => `<div id="root">${renderPage(path)}</div>`));
  console.log(`Prerendered ${path}`);
}
await writeProfile(paths);
