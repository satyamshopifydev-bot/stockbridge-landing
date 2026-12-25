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

With **Sync only products with a tag**, everything without that tag is left out.

## The order counts

Rules are checked from top to bottom and the first one that fits is used. A rule that needs a tag comes before all others.

## When a rule starts

Right away. StockBridge works out the products it fits and gives them their new number within a minute or so. The same happens when you change or delete a rule.

> Rules don't apply to connections that also copy stock below zero.
