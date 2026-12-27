---
title: Pair locations
about: Decide which location in one store shares stock with which location in the other.
words: warehouse location map multi-location shop floor pos third party 3pl
---
A Shopify store can have several locations: a warehouse, a shop, a fulfilment partner. StockBridge syncs pairs of locations. All other locations are left alone.

## Set a pair

During setup it is part of step 4. Later, open **Stores**, choose **Edit** and look for **Locations that share stock**. Choose a location on each side. **Add another location** adds a second pair.

Example:

| harbor-retail | | harbor-wholesale |
|---|---|---|
| Main warehouse | ⇄ | Warehouse |
| Shop, Lisbon | not paired | |

Here the shop in Lisbon keeps its own stock. What it sells doesn't change the wholesale store.

## When two warehouses are different places

Then don't pair them. Two locations should share a number only when the same boxes stand behind both.

## Changing a pair later

Sync pauses, StockBridge reads the matched products in both stores and shows every number that would change. A backup is saved, and sync starts again when you confirm.

## A product doesn't sync at a location

The product must be stocked at the paired location in both stores, and Shopify must track its quantity. [Why a product doesn't sync](/docs/why-a-product-does-not-sync/)
