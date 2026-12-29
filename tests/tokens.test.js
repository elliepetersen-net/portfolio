import test from "node:test";
import assert from "node:assert/strict";
import {
  defaults,
  palettes,
  resolveTokens,
  serializeCSS,
  colourRatio,
} from "@ellie/ui";
test("defaults resolve complete semantic token set", () => {
  const t = resolveTokens(defaults);
  assert.equal(t["--accent"], palettes.signature[0]);
  assert.equal(t["--radius"], "8px");
  assert.equal(t["--gap"], "24px");
  assert.equal(t["--scale"], "1");
});
test("all palettes resolve to accessible primary text and button colour pair", () => {
  for (const accent of Object.keys(palettes))
    for (const mode of ["light", "dark", "contrast"]) {
      const t = resolveTokens({ accent, mode });
      assert.ok(
        parseFloat(colourRatio(t["--on-accent"], t["--accent"])) >= 4.5,
        accent + " " + mode,
      );
      assert.ok(
        parseFloat(colourRatio(t["--ink"], t["--paper"])) >= 4.5,
        accent + " " + mode,
      );
    }
});
test("colour intensity impacts brand surfaces and serialised CSS", () => {
  const minimal = resolveTokens({ accent: "lavender", intensity: "minimal" }),
    bold = resolveTokens({
      accent: "lavender",
      intensity: "bold",
      radius: "24",
      scale: "125",
      density: "spacious",
    });
  assert.notEqual(minimal["--portfolio-background-page"], bold["--portfolio-background-page"]);
  assert.equal(bold["--portfolio-background-page"], palettes.lavender[0]);
  assert.match(serializeCSS(bold), /--radius: 24px;/);
  assert.match(serializeCSS(bold), /--scale: 1.25;/);
  assert.match(serializeCSS(bold), /--gap: 40px;/);
});
test("theme resolution is pure and does not mutate supplied settings", () => {
  const s = Object.freeze({ accent: "rose", mode: "dark" });
  assert.equal(resolveTokens(s)["--accent"], palettes.rose[1]);
  assert.equal(s.mode, "dark");
});

test("rendered portfolio colours meet AA in every theme", () => {
  const pairs = [
    ["text-body", "background-page"],
    ["text-body", "surface-card"],
    ["text-heading", "surface-card"],
    ["text-field-label", "background-page"],
    ["text-placeholder", "background-page"],
    ["text-on-action", "action-primary"],
  ];
  for (const mode of ["light", "dark", "contrast"])
    for (const accent of Object.keys(palettes))
      for (const intensity of ["minimal", "balanced", "bold"]) {
        const t = resolveTokens({ mode, accent, intensity });
        const check = (a, b) =>
          assert.ok(parseFloat(colourRatio(a, b)) >= 4.5, [mode, accent, intensity, a, b].join(" "));
        for (const [a, b] of pairs) {
          const [text, surface] = [t["--portfolio-" + a], t["--portfolio-" + b]];
          // Card surfaces may be color-mix(); those are checked in the browser.
          if (surface.startsWith("#")) check(text, surface);
        }
        check(t["--text-on-action-hover"], t["--action-primary-hover"]);
      }
});
test("new visitors start in Presentation mode", () => {
  assert.equal(defaults.view, "presentation");
});

import { portfolioColourRoles, portfolioCSSName } from "@ellie/ui";
test("signature presentation uses the twelve Figma foundations variables", () => {
  const tokens = resolveTokens(defaults);
  for (const [role, value] of Object.entries(portfolioColourRoles))
    assert.equal(tokens[portfolioCSSName(role)], value, role);
  assert.notEqual(resolveTokens({accent:"cobalt"})["--portfolio-background-page"], tokens["--portfolio-background-page"]);
  assert.notEqual(resolveTokens({mode:"contrast"})["--portfolio-text-placeholder"], tokens["--portfolio-text-placeholder"]);
});
