import { mkdir, writeFile, access } from "node:fs/promises";
import { profile as p } from "../src/data/profile.js";
import { projects, projectIds } from "../src/data/projects.js";
import { showSystemPage } from "../src/data/route-paths.js";
import assert from "node:assert/strict";

const origin = new URL(process.env.SITE_ORIGIN || "https://ellie-petersen-design-system.royal-lemon-7011.chatgpt.site");
assert.equal(origin.protocol, "https:");
const url = path => new URL(path, origin).href;
const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const person = {
  "@type": "Person", "@id": url("/#ellie-petersen"), name: p.name, jobTitle: p.title,
  description: p.summary, url: url("/"), sameAs: [p.linkedin], knowsAbout: p.skills
};
const descriptions = {
  "/": p.summary,
  "/about/": p.name + " is a " + p.title + " from Hong Kong based in " + p.location + ". Read about her design background and photography.",
  "/contact/": "Contact Ellie Petersen about product design, UX, UI and design systems.",
  ...(showSystemPage && {"/system/": "Explore Ellie Petersen’s portfolio design system with interactive React components and semantic colour variables."}),
  "/profile/": p.summary
};
const ids = Object.keys(p.contributions);
assert.deepEqual([...ids].sort(), [...projectIds].sort(), "Review the profile for every project");
for (const id of ids) descriptions["/"+id+"/"] = projects[id].description;
const work = id => ({
  "@type": "CreativeWork", "@id": url("/"+id+"/#case-study"), name: projects[id].name + " at Welliba GmbH",
  url: url("/"+id+"/"), author: {"@id": person["@id"]}, description: projects[id].description
});
function metadata(path) {
  const id = path.split("/")[1];
  const items = [person];
  if (projectIds.includes(id)) items.push(work(id));
  if (path === "/" || path === "/profile/") items.push(...ids.map(work));
  if (path === "/profile/" || path === "/about/") items.push({"@type":"ProfilePage", url:url(path), mainEntity:{"@id":person["@id"]}});
  const json = JSON.stringify({"@context":"https://schema.org","@graph":items}).replaceAll("<","\\u003c");
  return `<meta name="description" content="${esc(descriptions[path])}"><link rel="canonical" href="${esc(url(path))}"><link rel="author" href="/profile/"><link rel="alternate" type="text/plain" href="/llms.txt" title="Portfolio summary"><script type="application/ld+json">${json}</script>`;
}
export function addMetadata(html, path) {
  assert.ok(descriptions[path], "Add a public description for " + path);
  const updated = html.replace(/<meta name="description"[^>]*>/, () => metadata(path));
  assert.notEqual(updated, html, "Missing description tag for " + path);
  return updated;
}
export function profileFiles(paths) {
  const all = [...paths, "/profile/"];
  assert.deepEqual([...all].sort(), Object.keys(descriptions).sort());

  const links = [["Portfolio","/"],["About","/about/"],["Résumé (PDF)","/assets/resume.pdf"],["LinkedIn",p.linkedin],["Contact","/contact/"], ...(showSystemPage ? [["Interactive design system","/system/"]] : [])];
  const sections = ids.map(id => {
    const project = projects[id];
    return { path: "/"+id+"/", heading: project.name + " at Welliba GmbH", facts: project.role + " · " + project.timeline, text: p.contributions[id] };
  });
  const title = p.name + " — " + p.title;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>${metadata("/profile/")}
<style>
@font-face{font-family:Clash;src:url(/assets/figma/clash-500.woff2);font-weight:500;font-display:swap}
body{margin:0 auto;padding:clamp(1.3rem,6vw,5rem);max-width:45rem;background:#e8ddd6;color:#3d312a;font:1.0625rem/1.6 system-ui,sans-serif}
h1,h2,h3{font:500 1.65rem/1.15 Clash,system-ui,sans-serif}h1{font-size:clamp(2.6rem,7vw,4.4rem);margin:.6em 0 .1em}h2{margin-top:2em}h3{margin:0 0 .45rem;font-size:1.4rem}
a{color:inherit;text-underline-offset:.2em}a:focus-visible{outline:2px solid currentColor;outline-offset:4px}
nav{display:flex;flex-wrap:wrap;gap:.45rem 1.4rem}article{border-top:1px solid #786053;padding:1.45rem 0 .8rem;break-inside:avoid}
p{margin:.5rem 0 1rem}.role{font-size:1.25rem}footer{margin-top:1rem}
@media print{body{padding:0;background:white;font-size:10pt}h1{font-size:24pt}h2{margin-top:1em}article{padding:.75rem 0}}
</style></head><body><nav aria-label="Portfolio links">${links.map(([label,href])=>`<a href="${esc(href)}">${esc(label)}</a>`).join("")}</nav>
<main><h1>${esc(p.name)}</h1><p class="role">${esc(p.title)} · ${esc(p.location)}</p><p>${esc(p.summary)}</p>
<h2>Selected work</h2>${sections.map(s=>`<article><h3><a href="${s.path}">${esc(s.heading)}</a></h3><p>${esc(s.facts)}</p><p>${esc(s.text)}</p></article>`).join("\n")}
<h2>Skills</h2><p>${esc(p.skills.join(" · "))}</p></main><footer><a href="/llms.txt">Plain text summary</a></footer></body></html>`;
  const text = ["# " + title, "> " + p.summary, "Based in " + p.location + ".", "Skills include " + p.skills.join(", ") + ".", "## Selected work",
    ...sections.map(s=>`### [${s.heading}](${url(s.path)})\n\n${s.facts}\n\n${s.text}`),
    "## Links", [...links,["Profile","/profile/"]].map(([label,href])=>`- [${label}](${url(href)})`).join("\n")].join("\n\n")+"\n";
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(path=>"<url><loc>"+esc(url(path))+"</loc></url>").join("\n")}\n</urlset>\n`;
  return {
    "/profile/": ["text/html", html],
    "/llms.txt": ["text/plain", "\uFEFF" + text],
    "/sitemap.xml": ["application/xml", sitemap],
    "/robots.txt": ["text/plain", "Sitemap: "+url("/sitemap.xml")+"\n"]
  };
}
export async function writeProfile(paths) {
  await access("dist/assets/resume.pdf");
  await mkdir("dist/profile",{recursive:true});
  for (const [path, [,content]] of Object.entries(profileFiles(paths))) {
    await writeFile("dist"+path+(path.endsWith("/")?"index.html":""), content);
  }
}
