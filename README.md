# StockBridge website

https://stockbridgeapp.com, a static site on Cloudflare. It is separate from the app: nothing here touches a merchant's stock or billing.

| Change | File |
|---|---|
| Home page, pricing page | `src/pages/*.html` |
| Header, footer, plans, reviews | `src/parts/*.html` |
| Documentation | `src/docs/*.md`, order in `_order.json` |
| Guides | `src/guides/*.md`, order in `tools/build.mjs` |
| Privacy, terms | `src/legal/*.md` |
| Date of the last change, features that are on | `src/site.json` |
| Look, behaviour | `assets/main.css`, `assets/main.js` |
| Contact form | `worker/contact.js`; it needs the secret `RESEND_API_KEY` in Cloudflare |

Then build and commit the result:

```sh
cd tools && npm install && npm run build
```

The build writes every page and `sitemap.xml`, and stops with an error when a link leads nowhere. Look at it with `python3 -m http.server 4173`.

`main` is live. A pushed branch gets its own preview address. `.assetsignore` lists what is served; `notes/`, `src/`, `tools/` and `worker/` are not.

Prices stand in `src/parts/pricing.html`, `assets/main.js` (the bill), `tools/build.mjs` (data for Google), the guide that compares apps and `src/docs/what-counts-as-a-product.md`. Change them together with the app and the App Store listing.
