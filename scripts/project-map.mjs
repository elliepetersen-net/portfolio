import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import assert from "node:assert/strict";
import config from "../vite.config.js";

const path = "docs/project-map.json";
const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true } });
try {
  const ui = await server.ssrLoadModule("@ellie/ui");
  const { navigation, getRoute } = await server.ssrLoadModule("/src/data/routes.jsx");
  const { showSystemPage } = await server.ssrLoadModule("/src/data/route-paths.js");
  const { LiveThemePanel } = await server.ssrLoadModule("/src/features/live-theme/LiveThemePanel.jsx");
  const { StudioProvider } = await server.ssrLoadModule("/src/layouts/StudioContext.jsx");
  const { MemoryRouter } = await server.ssrLoadModule("react-router");
  const examples = {
    PortfolioButton: [{ children: "View project" }],
    PortfolioLinkedInButton: [{ href: "https://www.linkedin.com/in/petersenellie/", icon: "/assets/figma/52270475a2b467f1.svg" }],
    PortfolioField: [{ id: "email", label: "Email" }, { id: "message", label: "Message", multiline: true }],
    PortfolioGalleryArrow: [{ direction: "Previous" }, { direction: "Next" }],
    PortfolioNavigation: [{ links: [] }],
    PortfolioProjectCard: [{ title: "Dashboard", href: "/dashboard/" }],
    PortfolioSegmentedControl: [{ options: ["Lounge", "Dashboard"], value: 0 }]
  };
  const names = Object.keys(ui).filter(k => k.startsWith("Portfolio")).sort();
  assert.deepEqual(names, Object.keys(examples).sort(), "Add a fixture for each portfolio export");
  const components = names.map(name => ({
    name, variants: examples[name].map(props => {
      const html = renderToStaticMarkup(h(ui[name], props));
      const node = html.match(/data-figma-node="([^"]+)"/)?.[1];
      assert.ok(node, name);
      return { node, exampleProps: props };
    })
  }));
  const demo = renderToStaticMarkup(h(MemoryRouter, null, h(ui.ThemeProvider, null, h(StudioProvider, null, h(LiveThemePanel)))));
  for (const id of ["open-token-lab","copy-live-css"]) {
    const tag = demo.match(new RegExp('<button[^>]*id="' + id + '"[^>]*>'))?.[0];
    assert.match(tag || "", /data-figma-node="3:646"/, id + " must use the portfolio action");
  }
  if (showSystemPage) assert.match(demo, /<a[^>]*data-figma-node="3:646"[^>]*href="\/system\/"|<a[^>]*href="\/system\/"[^>]*data-figma-node="3:646"/);
  else assert.doesNotMatch(demo, /\/system\//);
  assert.doesNotMatch(demo, /sample-(primary|secondary|tertiary)/);
  const routes = navigation.map(({id, href, label}) => {
    assert.equal(getRoute(href).id, id);
    assert.ok(config.build.rollupOptions.input.endsWith("/index.html"));
    return { id, href, label };
  });
  const map = {
    formatVersion: 1, instructions: "AGENTS.md", routes, staticProfile: "/profile/",
    package: "@ellie/ui", entry: "packages/ellie-ui/src/index.jsx",
    componentSource: "packages/ellie-ui/src/components/index.jsx",
    foundationsNode: "3:564", components,
    colourSource: "packages/ellie-ui/src/theme/portfolio-foundations.js",
    colours: Object.entries(ui.portfolioColourRoles).map(([role, signature]) => ({role, css: ui.portfolioCSSName(role), signature}))
  };
  const output = JSON.stringify(map, null, 2) + "\n";
  if (process.argv.includes("--check")) assert.ok(await readFile(path,"utf8") === output, "Run npm run docs:generate and review the diff");
  else await writeFile(path, output);
  console.log("Verified routes, portfolio exports, live demo actions and design roles.");
} finally { await server.close(); }
