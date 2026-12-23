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

1. **Applies to:** tag, collection, vendor, SKU, product type or all products.
2. **What it does:**
   - keep units back,
   - share a part of the stock,
   - copy in one direction,
   - don't sync,
   - sync only products with a tag.
3. Check the line below the form. It says how many matched products fit the rule.

## The order counts

Rules are checked from top to bottom and the first one that fits is used. A rule that needs a tag comes before all others.

## When a rule starts

With the next stock change of a product. A number that has already been copied stays as it is.

> Rules don't apply to connections that also copy stock below zero.
