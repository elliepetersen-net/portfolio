import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Exported artwork changes shape. A stale size would reserve the wrong space.
test("case study artwork sizes match the image files", () => {
  let checked = 0;
  for (const page of ["Dashboard", "DesignSystem", "Lounge"]) {
    const jsx = readFileSync(`src/features/presentation/reference/${page}.jsx`, "utf8");
    for (const [tag] of jsx.matchAll(/<CaseArtwork[^>]*?\/>/g)) {
      const src = tag.match(/src="([^"]+)"/)[1];
      const given = ["width", "height"].map((name) => +tag.match(new RegExp(`${name}=\\{(\\d+)\\}`))[1]);
      const file = readFileSync("public" + src);
      const actual = src.endsWith(".png")
        ? [file.readUInt32BE(16), file.readUInt32BE(20)]
        : file.toString("utf8", 0, 2000).match(/viewBox="([^"]+)"/)[1].split(" ").slice(2).map((n) => Math.round(n));
      assert.deepEqual(given, actual, src);
      checked++;
    }
  }
  assert.ok(checked > 0);
});
