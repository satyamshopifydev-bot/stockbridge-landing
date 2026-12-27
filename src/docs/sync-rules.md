---
title: Leave products out with rules
about: Exclude products by tag, or treat some of them differently.
words: exclude skip tag rule filter only sync collection vendor direction
---
Without a rule, the full stock of every matched product is copied. Rules change that for a group of products.

![Sync rules: which products, what the rule does and whether it is on](rules)

## Leave products out by tag

The quickest way: open **Settings**, **Sync & safety** and enter tags under **Don't sync products with these tags**. The stock of these products stays as it is in both stores.

## Add a rule

Open **Sync rules** and choose **Add rule**.

1. **Which products?** Choose vendor, tag, collection, type, SKU or all products. For vendors, tags, collections and types, tick one or more from the list of your store.
2. **What should the other store show?**
   - keep some units back,
   - share only a part of the stock,
   - copy in one direction only,
   - don't sync them.
3. The example shows the result with real numbers. The line below it says how many matched products fit.

With **Copy in one direction only**, the store you choose leads: its stock is copied, and a sale in the other store isn't copied back. When you add the rule, the other store gets the number of the leading store.

With **Sync only products with a tag**, everything without that tag is left out.

## The order counts

One rule counts for each product: the first one in the list that fits. StockBridge puts a new rule in its place:

1. **Don't sync them** and **Sync only products with a tag**
2. rules for a vendor, tag, collection, type or SKU
3. rules for **All products**

So you can share 80% of everything and still leave out one tag. If two rules of the same kind fit a product, the older one counts.

## Three or more stores

Each pair of stores has its own rules. Your main store can share everything with one store and only half with another. To use the same rule for several stores, add it once for each pair. Tags in **Don't sync products with these tags** apply to all your stores.

## When a rule starts

Right away. StockBridge works out the products it fits, and the other store gets the new numbers within a few minutes. The same happens when you change or delete a rule.

> Rules don't apply to connections that also copy stock below zero.
