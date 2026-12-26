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

Both stores have to track its stock. On **Products**, such a product says **Can't sync**. Open it and choose **Turn on tracking**. For many at once, open **Insights**, **Skipped products**. StockBridge gives the product the stock of the other store first and turns tracking on after that, so it isn't sold out for a moment.

If neither store tracks it, there is no number to start with. Turn on **Inventory tracked** in Shopify in the store that knows the stock.

## 4. It isn't stocked at the location

The product must be stocked at the location that syncs, in both stores. In **Skipped products**, choose **Stock it there**. The location is turned on in Shopify with the stock of the other store.

**Fix all** does this for every product with reason 3 or 4. Stock that is tracked already isn't overwritten. The list goes in turns, and you can stop it at any time. **Activity** shows how many products were turned on.

Changed your mind? For 24 hours, **Skipped products** has an **Undo** for the last fix. Tracking is turned off again, the location is removed again, and the other store keeps its stock.

### Products that would be sold out

Shopify always sells a product that isn't tracked. If the other store has 0 of it, turning on tracking would take it off sale. **Fix all** leaves these products as they are and lists them. Enter their stock first, or choose **Turn on tracking anyway**.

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
