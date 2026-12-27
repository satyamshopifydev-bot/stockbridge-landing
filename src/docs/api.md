---
title: API for stock and matches
about: Read stock across your stores, set it from your own system, and manage matches.
words: api rest json key token erp netsuite warehouse integration developer openapi rate limit
---
The API is in every plan. Create a key in StockBridge under **Settings**, **Developers**. A key is shown once, so copy it at once. Keep it on your server and never in a theme or an app that customers can open.

## Three kinds of keys

| Key | Use |
|---|---|
| Read key | Stock, sync events and reports |
| Write key | Set stock by SKU |
| Matches key | Create, change and pause matches |

## Read stock

```
GET https://app.stockbridgeapp.com/api/v2/inventory?sku=MUG-SAGE
Authorization: Bearer sb_read_...
```

The answer lists every store with its Available stock, by location. Without a SKU you get all matched products, page by page.

Other addresses: `/sync-events` for the history and `/reports/{name}` for the numbers of Insights.

## Set stock

```
POST https://app.stockbridgeapp.com/api/v2/inventory/set
Authorization: Bearer sb_write_...
Idempotency-Key: delivery-2041-line-1

{ "sku": "MUG-SAGE", "quantity": 42, "reason": "received" }
```

- `quantity` is the new Available stock. With `"mode": "adjust"` it is the change, for example -2.
- Every write needs an `Idempotency-Key`. Send the same key again after a timeout and nothing is counted twice.
- Add `?dry_run=true` to see what would change.
- `/inventory/bulk` takes up to 250 products. It is refused when more than 20% of them would go to 0.

The change is made in the store of the key and is then copied to the other stores, with your buffers and rules.

## Limits

| Plan | Read and write keys, requests a minute | Matches key, requests an hour |
|---|---|---|
| Basic | 10 | 100 |
| Starter | 30 | 300 |
| Growth | 60 | 600 |
| Business | 120 | 1,000 |

Over the limit you get the status 429 and a `Retry-After` header.

## Full reference

The Developers page links to the reference for matches and to the OpenAPI file, which most tools can import.
