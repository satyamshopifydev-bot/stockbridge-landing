// Builds the pages of the site: src/pages/*.html and src/docs/*.md, with the shared header and footer.
// Run: cd tools && npm install && npm run build. The result is committed; Cloudflare only serves it.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { marked } from "marked";
const root = new URL("..", import.meta.url).pathname, SITE = "https://stockbridgeapp.com";
const read = (file) => readFileSync(root + file, "utf8");
const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const fields = (block) => Object.fromEntries(block.trim().split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
const header = read("src/parts/header.html"), footer = read("src/parts/footer.html");

function page({ title, description, path, body, plain = false }) {
  const top = header.replace(`href="${path.startsWith("/docs/") ? "/docs/" : path}">`, (m) => (path === "/" ? m : m.replace(">", ' aria-current="page">')));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:site_name" content="StockBridge">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${SITE}/assets/stockbridge-social.png">
<link rel="preload" href="/assets/fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>try{const t=localStorage.getItem("sb-theme");if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="stylesheet" href="/assets/main.css">
<script src="/assets/main.js" defer></script>
</head>
<body${plain ? ' class="plain"' : ""}>
${top}<main id="main">
${body}
</main>
${footer}</body>
</html>
`;
}
const save = (path, html) => { const dir = root + path.replace(/^\//, ""); mkdirSync(dir, { recursive: true }); writeFileSync(`${dir}/index.html`.replace("//", "/"), html); };

for (const file of readdirSync(`${root}src/pages`)) {
  const [, head, body] = read(`src/pages/${file}`).match(/^<!--\n([\s\S]*?)-->\n([\s\S]*)$/), f = fields(head);
  save(f.path, page({ ...f, body: body.trim() }));
}

// ---- Docs ----
const order = JSON.parse(read("src/docs/_order.json"));
const size = (name) => { const b = readFileSync(`${root}assets/app/${name}.webp`); return b.toString("latin1", 12, 16) === "VP8 " ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : [0, 0]; };
const docs = Object.fromEntries(order.flatMap((g) => g.docs).map((id) => {
  const [, head, text] = read(`src/docs/${id}.md`).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/), toc = [];
  const html = marked.use({ renderer: {
    heading({ tokens, depth }) { const t = this.parser.parseInline(tokens), at = slug(t); if (depth === 2) toc.push([at, t]); return `<h${depth} id="${at}">${t}</h${depth}>\n`; },
    image({ href, text: alt }) { const [w, h] = size(href); return `<figure><img src="/assets/app/${href}.webp" width="${w}" height="${h}" loading="lazy" alt="${esc(alt)}"><figcaption>${alt}</figcaption></figure>`; },
    paragraph({ tokens }) { const t = this.parser.parseInline(tokens); return t.startsWith("<figure") ? `${t}\n` : `<p>${t}</p>\n`; },
    blockquote({ tokens }) { return `<div class="note">${this.parser.parse(tokens)}</div>\n`; },
  } }).parse(text);
  return [id, { id, ...fields(head), html, toc, text, href: `/docs/${id}/` }];
}));
const flat = Object.values(docs);
const side = (now) => `<nav class="side" aria-label="Documentation">${order.map((g) => `<h2>${g.title}</h2>${g.docs.map((id) => `<a href="${docs[id].href}"${id === now ? ' aria-current="page"' : ""}>${docs[id].title}</a>`).join("")}${(g.later ?? []).map((t) => `<span class="later">${t}</span>`).join("")}`).join("")}</nav>`;
flat.forEach((d, i) => {
  const next = flat[i + 1];
  save(d.href, page({ title: `${d.title} | StockBridge docs`, description: d.about, path: d.href, plain: true, body: `<div class="wrap read">${side(d.id)}
<article><h1>${d.title}</h1><p class="intro">${d.about}</p>
${d.html}<p class="next">${next ? `<span>Next: <a class="link" href="${next.href}">${next.title}</a></span>` : ""}<span>Something unclear? <a class="link" href="mailto:support@stockbridgeapp.com">Write to us</a></span></p></article>
<nav class="toc" aria-label="On this page"><h2>On this page</h2>${d.toc.map(([at, t]) => `<a href="#${at}">${t}</a>`).join("")}</nav></div>` }));
});
save("/docs/", page({ title: "StockBridge documentation", description: "How to connect Shopify stores, match products, and keep stock correct with StockBridge.", path: "/docs/", body: `<section class="docs-top"><div class="wrap"><h1>Documentation</h1><p class="lead">How to connect stores, match products and keep stock correct.</p>
<label class="find">Search the documentation<input type="search" data-find placeholder="For example: same SKU, locations, undo" autocomplete="off"></label><ul class="hits" data-hits hidden></ul></div></section>
<section class="shelves"><div class="wrap">${order.map((g) => `<div class="shelf"><div><h2>${g.title}</h2><p>${g.about}</p></div><ul>${g.docs.map((id) => `<li><a href="${docs[id].href}">${docs[id].title}</a></li>`).join("")}${(g.later ?? []).map((t) => `<li><span class="later">${t}</span></li>`).join("")}</ul></div>`).join("")}</div></section>
<script type="application/json" id="docs-list">${JSON.stringify(flat.map(({ title, about, href, text, words }) => ({ title, about, href, text: `${words} ${text}`.replace(/[#*|>`\n]+/g, " ") }))).replace(/</g, "\\u003c")}</script>` }));
console.log(`${flat.length} articles and the pages are built.`);
