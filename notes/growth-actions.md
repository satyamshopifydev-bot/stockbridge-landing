# StockBridge growth actions (December 2026)

Not published: `.assetsignore` keeps `docs/` off the live site.

## 1. App Store listing copy (paste in Partner Dashboard → Distribution → listing)

Live listing handle: `apps.shopify.com/stockbridge-2`. `stockbridge-3` does not load publicly. Keep every link on `stockbridge-2`.

Listing text only. This does not change `shopify.app.toml`, so no `shopify app deploy` is needed.

| Field (limit) | Proposed text |
|---|---|
| App name (30) | `StockBridge: Multi Store Sync` (29). Test for 3 weeks against the current `StockBridge ‑ Inventory Sync`, and compare listing views and installs. Allow about 7 days for search indexing. |
| Subtitle (62) | Keep stock matched across your stores. Only the source pays. |
| Introduction (100) | Sync Available inventory between retail, wholesale and regional Shopify stores by SKU or barcode. |
| Feature 1 (80) | Inventory updates after sales, restocks and adjustments, real-time on paid plans |
| Feature 2 (80) | Auto-match variants by SKU or barcode and review pairs before syncing |
| Feature 3 (80) | One-way or two-way sync with buffer stock and percentage rules |
| Feature 4 (80) | Activity log, drift analytics and SKU comparison to catch mismatches |
| Feature 5 (80) | Destination stores connect free. Only the source store subscribes |
| Search terms (5) | sync two stores · wholesale retail inventory · expansion store stock · shared inventory · stock sync |

The subtitle must stay a value statement (rule 4.4.1: no keyword stuffing and no statistics). Do not use competitor names, "best", "only", or guarantees such as "no overselling" (rule 4.3.3).

Before saving the listing:
- If the live listing still says "No overselling", replace it with "Helps prevent overselling".
- Remove "Shopify Flow (coming soon)" until Flow ships.
- Mention SKU comparison only after it is live in production. It is not deployed yet.

## 2. Reply to the two reviews that have no developer reply

**Ekadori Pro (India, August 2026)**
> Thank you for the kind words! We're glad StockBridge keeps your B2B and B2C stores in sync. If you ever need a hand with new products or sync rules, email support@stockbridgeapp.com. — Satyam, Meridian Apps

**The Spice Age (Canada, October 2026)**
> Thank you for the rating, and for working closely with us. If anything about your sync setup needs attention, reply to any of our emails or write to support@stockbridgeapp.com and I'll look at it personally. — Satyam, Meridian Apps

## 3. Website changes in this branch

- Homepage: static "Merchant reviews" section, linked to the App Store reviews page, plus a 5.0 rating line under the hero. There is no Review or AggregateRating schema, because Google forbids marking up reviews collected on another site.
- Two new guides:
  - `/guides/retail-wholesale-inventory-sync/`
  - `/guides/expansion-store-inventory-sync/`
- Links to the new guides from the guides index and from the homepage use-case cards.
- Sitemap updated.

When a new review appears, update the cards, the count in the hero line, and the footnote month by hand.

## 4. After the website deploy

1. Run a Cloudflare preview, then `npx wrangler deploy`.
2. In Search Console, resubmit `sitemap.xml` and inspect the two new guide URLs.
