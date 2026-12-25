---
title: Where to enter new stock
about: Deliveries, counts and returns when two stores share one stock.
words: restock receive delivery purchase order count stocktake add stock increase higher number return refund transfer
---
Sales are easy: they count from every store. Deliveries need one rule, because the same boxes must not be added twice.

## Choose one store

Under **Stores**, choose **Edit** next to the connected store. The question is **Where do you add new stock?**

| Answer | A higher number in that store | A higher number in the other store |
|---|---|---|
| In your main store (recommended) | is copied | goes back to the shared number |
| In the other store | is copied | goes back to the shared number |
| In both stores | is copied | is copied |

With **both stores**, enter each delivery only once, in the store that received it. A higher number waits 2 minutes before it is copied, so a delivery that somebody enters in both stores counts once.

## Counting the shelf

Correct the number in the store where you add stock. Or open the product in StockBridge and choose **Set true stock**: you type what is on the shelf, and every store gets it.

For a full stock count, choose **Pause syncing** on Home first, count, and start again. The setup check then shows what differs before anything is written.

## Returns

Restock a return once, in the store where the order was placed, at the location that syncs.

## Cancelled orders

A cancelled order puts its units back, and so does a delivery. Shopify's stock message doesn't say which one it was. If you allow StockBridge to read orders, it can tell them apart: units of a cancelled order come back in every store, whichever store you add new stock in.

StockBridge asks for this during setup, once in each store, and Shopify shows its own window for it. It reads the product, quantity, location and sales channel, not who bought it, and doesn't save the orders. Shopify's window also names customer data, because orders contain it. You can say no: sync works without it, and an unclear change is counted carefully, so that you don't sell more than you have.

## Transfers and purchase orders

When Shopify receives a transfer or a purchase order, Available goes up. For StockBridge that is new stock like any other.
