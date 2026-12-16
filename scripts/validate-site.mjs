// Static checks for the marketing site. No dependencies: node scripts/validate-site.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = "https://stockbridgeapp.com";
const listing = "https://apps.shopify.com/stockbridge-2";
const errors = [];
const skip = new Set([".git", "node_modules", "docs", "scripts", ".github", ".wrangler", ".lighthouseci"]);

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    skip.has(entry.name) ? [] : entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );
const decode = (text) =>
  text.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
const plain = (markup) =>
  decode(markup.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">")).replace(/\s+/g, " ").trim();

// Resolve a site path the way Cloudflare's auto-trailing-slash handling does.
const resolvePath = (path) => {
  if (path.endsWith("/")) return join(root, path, "index.html");
  return [join(root, path), join(root, `${path}.html`)].find((file) => existsSync(file) && !file.endsWith("/"));
};

const pages = walk(root).filter((file) => file.endsWith(".html"));
const ids = new Map(
  pages.map((file) => [file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]),
);
const sitemap = [...readFileSync(join(root, "sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const canonicals = new Set();
const titles = new Map();
const descriptions = new Map();

for (const file of pages) {
  const name = relative(root, file);
  const html = readFileSync(file, "utf8");
  const fail = (message) => errors.push(`${name}: ${message}`);
  const noindex = /name="robots"[^>]*noindex/.test(html);

  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim() ?? "");
  const description = decode(html.match(/name="description"\s+content="([^"]*)"/)?.[1] ?? "");
  if (!title) fail("missing title");
  if (titles.has(title)) fail(`same title as ${titles.get(title)}`);
  titles.set(title, name);
  if (!noindex) {
    if (!description) fail("missing meta description");
    if (descriptions.has(description)) fail(`same description as ${descriptions.get(description)}`);
    descriptions.set(description, name);
    const canonical = html.match(/rel="canonical"\s+href="([^"]+)"/)?.[1];
    if (!canonical) fail("missing canonical");
    else {
      canonicals.add(canonical);
      if (!sitemap.includes(canonical)) fail(`canonical ${canonical} is not in sitemap.xml`);
      if (resolvePath(canonical.slice(base.length)) !== file) fail("canonical points to another page");
    }
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail("needs exactly one h1");

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(json);
    } catch (error) {
      fail(`invalid JSON-LD: ${error.message}`);
      continue;
    }
    // App Store reviews must never be marked up on this site.
    const visit = (node) => {
      if (Array.isArray(node)) return node.forEach(visit);
      if (!node || typeof node !== "object") return;
      const types = [node["@type"]].flat();
      if (types.some((type) => ["AggregateRating", "Review", "Rating"].includes(type)) || node.aggregateRating || node.review)
        fail("AggregateRating and Review schema are not allowed");
      if (types.includes("Question")) {
        const text = plain(html.replace(/<script[\s\S]*?<\/script>/g, " "));
        if (!text.includes(plain(node.name))) fail(`FAQ question is not visible on the page: ${node.name}`);
        if (!text.includes(plain(node.acceptedAnswer?.text ?? "\u0000"))) fail(`FAQ answer differs from the page: ${node.name}`);
      }
      Object.values(node).forEach(visit);
    };
    if (data["@context"] !== "https://schema.org") fail("JSON-LD needs the schema.org context");
    visit(data);
  }

  for (const [, raw] of html.matchAll(/\shref="([^"]*)"/g)) {
    const href = decode(raw);
    if (href.startsWith(listing)) {
      const params = new URL(href).searchParams;
      for (const key of ["utm_source", "utm_medium", "utm_campaign"])
        if (!params.get(key)) fail(`App Store link without ${key}`);
      continue;
    }
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const [path, hash] = href.split("#");
    const target = path ? resolvePath(path.split("?")[0]) : file;
    if (!target || !existsSync(target)) fail(`broken link ${href}`);
    else if (hash && ids.has(target) && !ids.get(target).has(hash)) fail(`missing anchor ${href}`);
  }
}

for (const url of sitemap) if (!canonicals.has(url)) errors.push(`sitemap.xml: no page for ${url}`);
for (const [, url] of readFileSync(join(root, "llms.txt"), "utf8").matchAll(/\]\((https:\/\/stockbridgeapp\.com[^)]*)\)/g))
  if (!sitemap.includes(url)) errors.push(`llms.txt: ${url} is not in sitemap.xml`);

// Every published page must be allowed by .assetsignore, or Cloudflare returns 404.
const allowed = readFileSync(join(root, ".assetsignore"), "utf8").split("\n").filter((l) => l.startsWith("!")).map((l) => l.slice(1));
for (const file of pages) {
  const name = relative(root, file);
  if (!allowed.some((rule) => rule === name || (rule.endsWith("/**") && name.startsWith(rule.slice(0, -2)))))
    errors.push(`${name}: not allowed in .assetsignore`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${pages.length} pages, ${sitemap.length} sitemap URLs`);
