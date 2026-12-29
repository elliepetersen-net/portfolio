import test from "node:test";
import assert from "node:assert/strict";
import { gapsAround, gapsBetween } from "../src/features/inspector/measure.js";

const box = (left, top, width, height) => ({ left, top, right: left + width, bottom: top + height });
const sizes = (gaps) => gaps.map(({ side, size }) => [side, size]);

test("spacing shows the real distance between elements, not column gutters", () => {
  // Text on columns 1-5, artwork on columns 7-12 of a 952px page.
  assert.deepEqual(sizes(gapsBetween([box(0, 0, 387.33, 352), box(484, 0, 468, 242)])), [[1, 97]]);
  // A stack of headings and paragraphs.
  assert.deepEqual(
    sizes(gapsBetween([box(0, 0, 387, 36), box(0, 52, 387, 28), box(0, 104, 387, 120)])),
    [[2, 16], [2, 24]],
  );
  // Touching elements have no gap, and the next one is not measured past them.
  assert.deepEqual(gapsBetween([box(0, 0, 100, 50), box(0, 50, 100, 50), box(0, 100, 100, 50)]), []);
});

test("a selected element is measured to its nearest neighbours", () => {
  const around = gapsAround(box(100, 100, 100, 100), [
    box(100, 0, 100, 60), box(100, 264, 100, 50), box(100, 400, 100, 50), box(232, 100, 50, 50),
  ]);
  assert.deepEqual(sizes(around), [[0, 40], [1, 32], [2, 64]]);
});
