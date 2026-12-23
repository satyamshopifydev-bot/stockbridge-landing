---
seo: Does Shopify sync inventory between stores? | StockBridge
title: Does Shopify sync inventory between stores?
about: No. Every Shopify store keeps its own stock. Here is what Shopify does share, and three ways to keep two stores in step.
label: Basics
icon: M4 8h15l-3.500-3.500M20 16H5l3.500 3.500
published: 2026-12-23
---
**No.** Each Shopify store has its own products and its own stock numbers. When your retail store sells a mug, your wholesale store doesn't know about it. Shopify's help pages say the same for [expansion stores on Shopify Plus](https://help.shopify.com/en/manual/organization-settings/expansion-stores): products, collections and inventory aren't synced between them.

## What Shopify does share

People often mix up three things:

| You have | Is stock shared? |
|---|---|
| One store with several **locations** | Yes, it's one store. Each location has its own count, and the store adds them up. |
| One store that sells to several countries with **Shopify Markets** | Yes. It is still one store with one stock. |
| **Two or more stores**, also under one Plus organization | No. Each store counts on its own. |

So the first question is whether you need a second store at all. If Markets, or B2B on one store, covers what you need, stay with one store. You have one stock and nothing to sync.

## When a second store makes sense

- Wholesale customers need other prices, minimums and logins.
- A country needs its own legal entity, catalog or team.
- Two brands shouldn't look like one.

Then both stores often sell from the same shelf, and stock has to be kept in step.

## Three ways to do it

### 1. By hand

After each order, somebody lowers the number in the other store. It costs nothing and works for a few products with few orders. It goes wrong on the first busy day.

### 2. With CSV files

Export the inventory from one store and import it in the other. Two things to know:

- The file is a picture of one moment. Orders that come in between the export and the import are overwritten.
- Check which quantity the file sets. **On hand** and **Available** are different numbers. [What the difference means](/guides/available-vs-on-hand/)

### 3. With an app

An inventory sync app listens to both stores and copies each change, usually within seconds. When you compare apps, ask four questions:

1. **Who pays?** Some apps bill every store that receives stock. [A comparison](/guides/shopify-inventory-sync-apps-compared/)
2. **How are products matched?** By SKU, by barcode, or can you also pick them by hand?
3. **What happens before the first change?** You should see the new numbers before they are written.
4. **What happens when something goes wrong?** Look for a pause when many products go to 0 at once, and for a way back.

StockBridge does the third way. The plan is in your main store, and the stores you connect are free.
