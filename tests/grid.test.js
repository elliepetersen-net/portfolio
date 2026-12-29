import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { spacing, typography, lineHeightPx, resolveTokens } from "@ellie/ui";

const folders = [
  "packages/ellie-ui/src/styles",
  "packages/ellie-ui/src/components",
  "src/styles",
  "src/components",
  "src/features",
];
const files = folders.flatMap((folder) =>
  readdirSync(folder, { recursive: true })
    .filter((file) => file.endsWith(".css"))
    .map((file) => folder + "/" + file),
);
// Drawn artwork and editor annotations are not layout.
const artwork = /reference-layout\.css$/;
const optical = /glyph-|token-line i|slider-thumb|range-thumb|measure-|\[data-token\]|device-status|\.skip|window-bar/;
const property = /^(margin|padding|gap|row-gap|column-gap|width|height|min-width|min-height|max-width|max-height|border-radius|grid-template-columns|scroll-)/;
const onGrid = (px) => px <= 1 || px === 4 || px % 8 === 0;

test("layout values stay on the 8-point grid", () => {
  const found = [];
  for (const file of files.filter((name) => !artwork.test(name))) {
    const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (optical.test(selector)) continue;
      for (const line of body.split(";")) {
        const [name, ...rest] = line.split(":");
        if (!property.test(name.trim())) continue;
        for (const [, size, unit] of rest.join(":").matchAll(/(?<![\w.#-])-?(\d*\.?\d+)(px|rem|em)\b/g))
          if (!onGrid(size * (unit === "px" ? 1 : 16)))
            found.push(`${file}: ${selector.trim()} { ${line.trim()} }`);
      }
    }
  }
  assert.deepEqual(found, []);
});

test("page layouts use the shared columns", () => {
  const found = [];
  for (const file of files.filter((name) => !artwork.test(name) && !/workspace|WindowBar/.test(name))) {
    for (const [, value] of readFileSync(file, "utf8").matchAll(/grid-template-columns:([^;]+);/g)) {
      const layout = value.replace(/\s+/g, " ").trim();
      const equal = /^repeat\((2|3|4|6|var\(--columns, 1\)), minmax\(0, 1fr\)\)$/;
      if (!["var(--grid-template)", "1fr", "minmax(0, 1fr)"].includes(layout) && !equal.test(layout))
        found.push(`${file}: ${layout}`);
    }
  }
  assert.deepEqual(found, []);
});

test("spacing tokens, density and line heights stay on the grid", () => {
  const css = readFileSync("packages/ellie-ui/src/styles/spacing.css", "utf8");
  const steps = [...css.matchAll(/--space-(\d+): (\d+)px/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(steps, spacing.map((step) => [step, step]));
  for (const density of ["compact", "comfortable", "spacious"]) {
    const tokens = resolveTokens({ density });
    for (const name of ["--gap", "--space", "--gallery-gap", "--radius"])
      assert.equal(parseFloat(tokens[name]) % 8, 0, density + " " + name);
  }
  for (const [name, token] of Object.entries(typography))
    assert.equal(lineHeightPx(token) % 4, 0, name);
});
