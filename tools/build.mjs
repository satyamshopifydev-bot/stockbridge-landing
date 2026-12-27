// Builds the site: src/pages (HTML), src/docs, src/guides and src/legal (Markdown), with one header and footer.
// Run: cd tools && npm install && npm run build. The result is committed; Cloudflare only serves it.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { Marked, Renderer } from "marked";

const root = new URL("..", import.meta.url).pathname, SITE = "https://stockbridgeapp.com", LISTING = "https://apps.shopify.com/stockbridge-2";
const read = (file) => readFileSync(root + file, "utf8");
// src/site.json: the day of the last change, and features that are on for everybody. A page with "needs: x" waits for x.
const { updated, on } = JSON.parse(read("src/site.json"));
const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const slug = (text) => text.toLowerCase().replace(/&[a-z]+;|<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const fields = (block) => Object.fromEntries(block.trim().split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
const json = (data) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c")}</script>`;
const header = read("src/parts/header.html"), footer = read("src/parts/footer.html"), pages = [];

// ---- One page ----
const COMPANY = { "@type": "Organization", "@id": `${SITE}/#company`, name: "StockBridge", legalName: "Meridian Apps", url: `${SITE}/`, logo: `${SITE}/logo.png`, email: "support@stockbridgeapp.com", sameAs: [LISTING] };
const APP = { "@type": "SoftwareApplication", "@id": `${SITE}/#app`, name: "StockBridge", applicationCategory: "BusinessApplication", operatingSystem: "Web, Shopify", url: `${SITE}/`, installUrl: LISTING, publisher: { "@id": `${SITE}/#company` },
  description: "Inventory sync for merchants with more than one Shopify store.",
  offers: [["Basic", "0"], ["Starter", "9.99"], ["Growth", "39.99"], ["Business", "99.99"]].map(([name, price]) => ({ "@type": "Offer", name, price, priceCurrency: "USD", url: `${SITE}/pricing/` })) };
const crumbs = (path, title, parent) => ({ "@type": "BreadcrumbList", itemListElement: [["StockBridge", "/"], ...(parent ? [parent] : []), [title, path]].map(([name, at], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + at })) });

function page({ title, description, path, body, data = [], type = "website", plain = false, file = `${path}index.html`, listed = true, date = updated }) {
  const section = ["/docs/", "/guides/"].find((p) => path.startsWith(p)) ?? path;
  const top = path === "/" ? header : header.replace(`href="${section}">`, `href="${section}" aria-current="page">`);
  // The App Store page can tell from which page a merchant came.
  const from = (html) => html.replaceAll(`href="${LISTING}"`, `href="${LISTING}?utm_source=stockbridgeapp.com&amp;utm_medium=website&amp;utm_campaign=${path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace("/", "_")}"`);
  const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${listed ? `<link rel="canonical" href="${SITE}${path}">\n<meta name="robots" content="index, follow, max-image-preview:large">` : '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#fdfcfa">
<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="StockBridge"><meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/assets/share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="StockBridge. Pay for one store, connect the rest free."><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>try{if(localStorage.getItem("sb-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}</script>
<link rel="stylesheet" href="/assets/main.css">
<script src="/assets/main.js" defer></script>
${data.length ? json(data) : ""}
</head>
<body${plain ? ' class="plain"' : ""}>
${from(top)}<main id="main">
${from(body)}
</main>
${from(footer)}</body>
</html>
`;
  const at = root + file.replace(/^\//, "");
  mkdirSync(at.replace(/[^/]+$/, ""), { recursive: true }); writeFileSync(at, html);
  if (listed) pages.push([path, date]);
}

// ---- Markdown ----
// Pictures of the app: assets/app/name.webp
const size = (name) => { const b = readFileSync(`${root}assets/app/${name}.webp`); return b.toString("latin1", 12, 16) === "VP8 " ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : [0, 0]; };
const picture = (name, alt) => { const [w, h] = size(name); return `<img src="/assets/app/${name}.webp" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${esc(alt)}">`; };
function article(file) {
  const [, head, text] = read(file).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/), toc = [], f = fields(head);
  if (f.needs && !on.includes(f.needs)) return null;
  const html = new Marked({ renderer: {
    heading({ tokens, depth }) { const t = this.parser.parseInline(tokens), at = slug(t); if (depth === 2) toc.push([at, t]); return `<h${depth} id="${at}">${t}</h${depth}>\n`; },
    image({ href, text: alt }) { return `<figure>${picture(href, alt)}<figcaption>${alt}</figcaption></figure>`; },
    paragraph({ tokens }) { const t = this.parser.parseInline(tokens); return t.startsWith("<figure") ? `${t}\n` : `<p>${t}</p>\n`; },
    blockquote({ tokens }) { return `<div class="note">${this.parser.parse(tokens)}</div>\n`; },
    table(t) { return `<div class="scroll">${Renderer.prototype.table.call(this, t)}</div>\n`; },
  } }).parse(text);
  return { ...f, text, html, toc };
}
const content = (toc) => `<nav class="toc" aria-label="On this page"><h2>On this page</h2>${toc.map(([at, t]) => `<a href="#${at}">${t}</a>`).join("")}</nav>`;
const long = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
const trail = (path, name) => `<p class="trail"><a href="${path}">${name}</a></p>`;
const INSTALL = `<aside class="try"><div><h2>Pay for one store. Connect the rest free.</h2><p>Match your products, look at the new numbers, then go live. Up to 50 products on the free plan.</p></div><a class="btn big" href="${LISTING}">Install on Shopify</a></aside>`;

// ---- Guides ----
const ORDER = ["sync-inventory-between-shopify-stores", "does-shopify-sync-inventory-between-stores", "shopify-inventory-sync-apps-compared", "prevent-overselling-multiple-shopify-stores", "retail-wholesale-inventory-sync", "expansion-store-inventory-sync", "sku-barcode-matching", "available-vs-on-hand"];
const guides = ORDER.map((id) => ({ id, href: `/guides/${id}/`, ...article(`src/guides/${id}.md`) }));
const card = (g) => `<a class="guide" href="${g.href}"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${g.icon}"/></svg></span><h3>${g.title}</h3><p>${g.about}</p></a>`;
guides.forEach((g, i) => {
  const more = [1, 2, 3].map((n) => guides[(i + n) % guides.length]);
  page({ title: g.seo, description: g.about, path: g.href, type: "article", plain: true, data: [crumbs(g.href, g.title, ["Guides", "/guides/"]), { "@type": "Article", headline: g.title, description: g.about, url: SITE + g.href, mainEntityOfPage: SITE + g.href, datePublished: g.published, dateModified: updated, author: COMPANY, publisher: COMPANY, image: `${SITE}/assets/share.png`, inLanguage: "en" }],
    body: `<div class="wrap read guide-page"><article>${trail("/guides/", "Guides")}<h1>${g.title}</h1><p class="intro">${g.about}</p><p class="by">By the StockBridge team. Updated <time datetime="${updated}">${long(updated)}</time>.</p>
${g.html}${INSTALL}</article>${content(g.toc)}</div>
<section class="guides"><div class="wrap"><h2>More guides</h2><div class="three">${more.map(card).join("")}</div></div></section>` });
});
page({ title: "Guides: Shopify stock across several stores | StockBridge", description: "Short guides for merchants with more than one Shopify store: what Shopify syncs, how to share stock, match SKUs and stop selling the same unit twice.", path: "/guides/", data: [crumbs("/guides/", "Guides")],
  body: `<section class="docs-top"><div class="wrap"><h1>Guides</h1><p class="lead">For merchants with more than one Shopify store. Most of it helps with any app, or with none.</p></div></section>
<section class="guides all"><div class="wrap"><div class="three">${guides.map(card).join("")}</div></div></section>\n${read("src/parts/close.html")}` });

// ---- Pages in HTML. {{name}} is a part, {{card id}} the card of a guide. ----
const fill = (html) => html.replace(/\{\{card ([\w-]+)\}\}/g, (_, id) => card(guides.find((g) => g.id === id))).replace(/\{\{([\w-]+)\}\}/g, (_, name) => read(`src/parts/${name}.html`).trim());
const DATA = { "/": [COMPANY, { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: "StockBridge", publisher: { "@id": `${SITE}/#company` } }, APP], "/pricing/": [crumbs("/pricing/", "Pricing"), APP] };
for (const file of readdirSync(`${root}src/pages`)) {
  const [, head, body] = read(`src/pages/${file}`).match(/^<!--\n([\s\S]*?)-->\n([\s\S]*)$/), f = fields(head);
  page({ ...f, body: fill(body.trim()), data: DATA[f.path] ?? [] });
}

// ---- Docs ----
const order = JSON.parse(read("src/docs/_order.json"));
const docs = Object.fromEntries(order.flatMap((g) => g.docs).flatMap((id) => { const d = article(`src/docs/${id}.md`); return d ? [[id, { id, href: `/docs/${id}/`, ...d }]] : []; }));
for (const g of order) g.docs = g.docs.filter((id) => docs[id]);
const flat = Object.values(docs);
const side = (now) => `<nav class="side" aria-label="Documentation">${order.map((g) => `<h2>${g.title}</h2>${g.docs.map((id) => `<a href="${docs[id].href}"${id === now ? ' aria-current="page"' : ""}>${docs[id].title}</a>`).join("")}`).join("")}</nav>`;
flat.forEach((d, i) => {
  const next = flat[i + 1];
  page({ title: `${d.title} | StockBridge docs`, description: d.about, path: d.href, type: "article", plain: true, data: [crumbs(d.href, d.title, ["Documentation", "/docs/"])], body: `<div class="wrap read">${side(d.id)}
<article>${trail("/docs/", "Documentation")}<h1>${d.title}</h1><p class="intro">${d.about}</p>
${d.html}<p class="next">${next ? `<span>Next: <a class="link" href="${next.href}">${next.title}</a></span>` : ""}<span>Something unclear? <a class="link" href="mailto:support@stockbridgeapp.com">Write to us</a></span></p></article>
${content(d.toc)}</div>` });
});
page({ title: "Documentation | StockBridge", description: "How to connect Shopify stores, match products, pair locations and keep stock correct with StockBridge.", path: "/docs/", data: [crumbs("/docs/", "Documentation")], body: `<section class="docs-top"><div class="wrap"><h1>Documentation</h1><p class="lead">How to connect stores, match products and keep stock correct.</p>
<label class="find">Search the documentation<input type="search" data-find placeholder="For example: same SKU, locations, undo" autocomplete="off"></label><ul class="hits" data-hits hidden></ul></div></section>
<section class="shelves"><div class="wrap">${order.map((g) => `<div class="shelf"><div><h2>${g.title}</h2><p>${g.about}</p></div><ul>${g.docs.map((id) => `<li><a href="${docs[id].href}">${docs[id].title}</a></li>`).join("")}</ul></div>`).join("")}</div></section>
<script type="application/json" id="docs-list">${JSON.stringify([...flat, ...guides].map(({ title, about, href, text, words = "" }) => ({ title, about, href, text: `${words} ${text}`.replace(/\]\([^)]*\)|[#*|>`\n[-]+/g, " ").replace(/ +/g, " ") }))).replace(/</g, "\\u003c")}</script>` });

// ---- Privacy, terms and the page for a wrong address ----
for (const id of ["privacy", "terms"]) {
  const l = article(`src/legal/${id}.md`);
  page({ title: `${l.title} | StockBridge`, description: l.about, path: l.path, file: `${l.path}.html`, plain: true, body: `<div class="wrap read guide-page"><article><h1>${l.title}</h1><p class="by">Last updated: ${long(updated)}. Effective: ${long(l.published)}.</p>
${l.html}<p class="by">StockBridge is made by an independent developer. It is not affiliated with or endorsed by Shopify Inc.</p></article>${content(l.toc)}</div>` });
}
page({ title: "Page not found | StockBridge", description: "This address doesn't exist.", path: "/404", file: "404.html", listed: false, body: `<section class="docs-top lost"><div class="wrap"><h1>This page doesn't exist</h1><p class="lead">The address may be old or misspelled. These pages are often looked for:</p><p class="actions"><a class="btn big" href="/">Home</a><a class="btn big quiet" href="/docs/">Documentation</a><a class="btn big quiet" href="/pricing/">Pricing</a></p></div></section>` });

// ---- Sitemap, and a check that every link of the site leads somewhere ----
const rank = (p) => (p === "/" ? 0 : p.startsWith("/pricing") ? 1 : p.startsWith("/guides") ? 2 : p.startsWith("/docs") ? 3 : 4);
writeFileSync(`${root}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.sort((a, b) => rank(a[0]) - rank(b[0])).map(([p, d]) => `  <url><loc>${SITE}${p}</loc><lastmod>${d}</lastmod></url>`).join("\n")}\n</urlset>\n`);
const known = new Map(pages.map(([p]) => [p, readFileSync(root + (p.endsWith("/") ? `${p}index.html` : `${p}.html`).slice(1), "utf8")]));
let bad = 0;
for (const [p, html] of known) for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
  const [to, at] = link.startsWith("#") ? [p, link.slice(1)] : link.split("#"), target = known.get(to);
  if (link.startsWith("#mug") || link.startsWith("#i-")) continue;
  if (target ? at && !target.includes(`id="${at}"`) : !existsSync(root + to.slice(1)) || !/\.\w+$/.test(to)) { bad += 1; console.error(`${p}: ${link} leads nowhere`); }
}
console.log(`${pages.length} pages: ${flat.length} articles, ${guides.length} guides.${bad ? ` ${bad} broken links.` : ""}`);
process.exitCode = bad ? 1 : 0;
