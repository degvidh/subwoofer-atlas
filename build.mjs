import { build } from "esbuild";
import fs from "node:fs";
import { items } from "./data.mjs";
import { guides } from "./guides.mjs";
const site = "https://degvidh.github.io/subwoofer-atlas/";
const title = "3D Subwoofer Box & Cabinet Visualizer | Subwoofer Atlas";
const description =
  "Explore 30 subwoofer enclosure designs in 3D. Rotate cutaways, compare cabinet sizes and see inside ported boxes, tapped horns, bandpass and Paraflex subs.";
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const meta = (t, d, path = "", img = "preview.png") => `<title>${esc(t)}</title>
<meta name="description" content="${esc(d)}">
<link rel="canonical" href="${site + path}">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(d)}">
<meta property="og:type" content="${path ? "article" : "website"}">
<meta property="og:url" content="${site + path}">
<meta property="og:image" content="${site + img}">
<meta name="twitter:card" content="summary_large_image">`;
const photo = (id) => "images/" + id.toLowerCase() + ".jpg";
const image = ([name, id]) =>
  `<img src="${photo(id)}" alt="${esc(name)} subwoofer enclosure cutaway" width="540" height="344" loading="lazy">`;
const links = (exclude) =>
  guides
    .filter((g) => g !== exclude)
    .map((g) => `<a href="${g.slug}.html">${g.title}</a>`)
    .join("");
const gallery = items
  .map(
    (item) =>
      `<button type="button">${image(item)}<b>${esc(item[0])}</b><span>${esc(item[5])}</span><span class="fallback">${esc(item[6])}</span></button>`,
  )
  .join("");
const { outputFiles } = await build({
  entryPoints: ["app.js"],
  bundle: true,
  minify: true,
  write: false,
  legalComments: "inline",
});
const html = fs
  .readFileSync("template.html", "utf8")
  .replace(
    "<!-- META -->",
    meta(title, description) +
      '<script type="application/ld+json">' +
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Subwoofer Atlas",
        url: site,
        description,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        browserRequirements: "WebGL 2 for interactive 3D",
        image: site + "preview.png",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      }) +
      "</script>",
  )
  .replace("<!-- LINKS -->", links())
  .replace("<!-- GALLERY -->", gallery)
  .replace(
    "<!-- APP -->",
    () => "<script>" + outputFiles[0].text + "</script>",
  );
fs.writeFileSync("index.html", html);
for (const g of guides) {
  const models = g.pair.map((id) => items.find((i) => i[1] === id));
  const path = g.slug + ".html";
  fs.writeFileSync(
    path,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${meta(g.title + " | Subwoofer Atlas", g.intro, path, photo(g.pair[0]))}
<style>body{margin:28px auto;padding:0 5%;max-width:800px;background:#f7f7fa;color:#20202c;font:17px/1.55 system-ui}h1,h2{line-height:1.17;letter-spacing:-.035em}h1{font-size:clamp(28px,5vw,43px)}h2{font-size:23px;margin:32px 0 6px}a{color:#57379b}section{display:grid;grid-template-columns:1fr 1fr;gap:12px}figure{margin:0;border-radius:14px;background:white;overflow:hidden}img{width:100%;height:auto}figcaption{font-size:14px;padding:10px 14px}.cta{display:inline-block;background:#37245e;color:white;padding:12px 20px;text-decoration:none;border-radius:10px;font-weight:600}footer{margin:28px 0;font-size:14px}nav a{display:block;margin:10px 0}</style></head>
<body><a href="./index.html">← Subwoofer Atlas</a><main><h1>${g.title}</h1><p>${g.intro}</p><section>
${models
  .map(
    (m) =>
      `<figure>${image(m)}<figcaption><strong>${m[0]}</strong><br>${m
        .slice(2, 5)
        .map((n) => n / 10)
        .join(" × ")} cm</figcaption></figure>`,
  )
  .join("")}</section>
<small>Width × height × depth · Simplified examples, individually scaled</small>
<p><a class="cta" href="./index.html?compare=${g.pair.join(",")}">Compare at the same scale in 3D →</a></p><p>${g.cue}</p>
${g.sections.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join("")}<p><a href="subwoofer-box-calculator.html">Calculate net box volume and sealed response</a></p></main>
<nav><h2>More cabinet comparisons</h2>${links(g)}</nav>
<footer>References · ${g.sources.map(([name, url]) => `<a href="${url}">${name}</a>`).join(" · ")}</footer></body></html>`,
  );
}
const paths = [
  "",
  "subwoofer-box-calculator.html",
  ...guides.map((g) => g.slug + ".html"),
];
fs.writeFileSync(
  "sitemap.txt",
  paths.map((path) => site + path).join("\n") + "\n",
);
fs.writeFileSync(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => "<url><loc>" + site + p + "</loc></url>").join("\n") +
    "\n</urlset>\n",
);
