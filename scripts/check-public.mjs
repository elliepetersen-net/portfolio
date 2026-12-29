import { readFile, readdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { profile } from "../src/data/profile.js";
import { showSystemPage } from "../src/data/route-paths.js";
const read = file => readFile("dist/" + file, "utf8");
const plain = await read("llms.txt");
assert.ok(plain.startsWith("\uFEFF# ") && plain.includes(profile.location), "Preserve the UTF-8 marker for plain text readers");
const sitemap = await read("sitemap.xml");
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.ok(paths.includes("/profile/") && paths.includes("/"));
for (const path of paths) {
  const page = await read(path.slice(1) + "index.html");
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.ok(data["@graph"].some(item => item["@type"] === "Person" && item.name === profile.name));
  assert.match(page, /<h1\b/);
  assert.ok(page.includes('href="/profile/"') || path === "/profile/");
  if (path === "/profile/") {
    assert.doesNotMatch(page, /<script[^>]+src=/);
    for (const [id, text] of Object.entries(profile.contributions)) {
      assert.ok(paths.includes("/"+id+"/") && page.includes(text) && plain.includes(text), id);
    }
  }
}
for (const path of await readdir("dist", {recursive:true})) {
  if (!showSystemPage) {
    assert.doesNotMatch(path, /^system($|\/)/, "The hidden Ellie UI page was published");
    if (/\.(html|txt|xml|js)$/.test(path)) assert.ok(!(await read(path)).includes("/system/"), path + " links to the hidden Ellie UI page");
  }
  assert.doesNotMatch(path, /(^|\/)(AGENTS\.md|project-map\.json|README\.md|\.env|\.git)($|\/)/);
}
console.log("Checked " + paths.length + " static pages, JSON-LD, public summaries and documentation exclusions.");
