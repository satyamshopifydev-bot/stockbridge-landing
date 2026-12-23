---
title: Why a product doesn't sync
about: Six reasons why stock isn't copied, in the order in which to check them.
words: not syncing missing stuck wrong stock different quantity not updating troubleshoot problem
---
Open **Products** in StockBridge and search for the product. Its status says which of these it is.

## 1. It has no match

StockBridge doesn't know its partner in the other store. [Give it a match](/docs/products-without-a-match/)

## 2. It waits for you

It is in **Needs review** because the two numbers can't both be right. [What to choose](/docs/needs-review/)

## 3. Shopify doesn't track it

In Shopify, open the product and look for **Inventory tracked**. It must be on in both stores.

## 4. It isn't stocked at the location

The product must be stocked at the location that syncs, in both stores. The report **Skipped products** lists all products with reason 3 or 4. Once this is fixed, the product syncs with its next stock change.

## 5. Sync is paused or a rule leaves it out

Look at the badge of the connection on **Stores**, and at your [rules](/docs/sync-rules/).

## 6. The plan is full

Products over your plan's limit don't sync. The Plan page shows how many you use.

## The number differs, but nothing is wrong

- A buffer or a rule shows fewer units on purpose.
- You compare **On hand**. StockBridge syncs **Available**. [The difference](/guides/available-vs-on-hand/)
- You look at the total of all locations. Only the paired location syncs.
- A higher number was entered less than 2 minutes ago.

## Still not clear?

Write to [support@stockbridgeapp.com](mailto:support@stockbridgeapp.com) with the SKU, both store names and the time of the change. **Activity** shows every change with its old and new number.
