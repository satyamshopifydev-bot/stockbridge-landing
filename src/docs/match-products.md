---
title: Match products by SKU or barcode
about: How products are paired, and what to do when one has no match or more than one.
words: link mapping map duplicate barcode upc ean different skus missing
---
A match tells StockBridge that a product in one store and a product in the other are the same item. Only matched products sync.

## How a match is found

1. **SKU.** Both products have the same SKU.
2. **Barcode.** If no SKU fits, both have the same barcode.

Matching works for each variant. A T-shirt in four sizes has four matches.

![Matched products, products that need a look, and SKUs used twice](setupmatch)

## What the status means

| Status | Meaning | What to do |
|---|---|---|
| Matched | Exactly one product fits in each store. | Nothing. |
| Pick one | More than one product fits. | Choose **Pick the right product**. You see the SKU and the stock of each. |
| Same SKU twice | Two products in one store have the same SKU. | Give each its own SKU in Shopify, then choose **Match again**. |

## Products without a match

They're listed with the reason, for example no SKU, or not in the other store. Their stock isn't touched. You can:

- add the same SKU or barcode in Shopify and match again,
- choose the match by hand,
- upload the pairs as a CSV file when there are many.

## When SKUs change later

If you change a SKU so that it now belongs to another product, StockBridge doesn't switch by itself. The product waits until you confirm which one is meant.
