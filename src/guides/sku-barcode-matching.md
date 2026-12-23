---
seo: Shopify SKU and barcode matching across stores | StockBridge
title: SKU and barcode matching between two stores
about: How to tell two systems that a product is the same one, and how to clean up SKUs before you sync.
label: Product data
icon: M4 5v14M8 5v14M11 5v14M15 5v14M18 5v14M20.500 5v14
published: 2026-10-09
---
Your retail store calls it *Stoneware Mug*, your outlet calls it *Mug, sage, 2nd choice*. A person sees that it's the same mug, or that it isn't. A computer needs a code.

## SKU or barcode?

| | SKU | Barcode |
|---|---|---|
| Who makes it | You | The manufacturer |
| Same in every store? | Only if you take care | Yes, it's printed on the box |
| Good for | Everything you sell | Brand products with a UPC or EAN |

StockBridge looks at the SKU first. If no SKU fits, it looks at the barcode. If the two point to different products, it asks you.

## Match variants, not products

Stock belongs to the variant. *T-shirt, black, S* and *T-shirt, black, M* are two items with two numbers. So each size and color needs its own code.

| In store A | In store B | Same item? |
|---|---|---|
| TEE-BLK-S | TEE-BLK-S | Yes |
| TEE-BLK-S | TEE-BLK-M | No, another size |
| TEE-BLK-S | TEE-BLK-S on two products | Ask first |
| no code | anything | Can't be found by itself |

## Clean up before you sync

Export your products from both stores and look for these in a spreadsheet:

1. **Empty SKUs.** Sort by SKU, the empty ones come first or last.
2. **SKUs that are used twice** in one store. Often a product was copied and the SKU stayed.
3. **Small differences:** `MUG-12` and `MUG 12`, a space at the end, the letter O in place of a zero.
4. **Broken barcodes.** A spreadsheet likes to turn 0012345678905 into 12345678905 or 1.23E+10. Set the column to text before you open the file.

## A SKU that lasts

- Short, only letters, digits and hyphens.
- From general to special: `MUG-SAGE-350`.
- No price, supplier or year. They change.
- Never give an old SKU to a new product.

## When the SKUs can't be the same

Your ERP or a marketplace may need other codes. Then leave them and match in another way:

- by barcode,
- by hand for a few products,
- [with a CSV file](/docs/match-with-csv/) for thousands.

## Same item, listed twice

Some shops list one item twice on purpose. [What to do with a double SKU](/docs/two-products-share-a-sku/)
