---
title: Safety pause
about: Sync stops by itself when a change looks like a mistake. What to do then.
words: paused stopped protect wrong import zero mass change limit alert resume
---
A wrong CSV import or a broken app can set hundreds of products to 0 in one store. Without a brake, sync would copy the mistake to every other store. StockBridge pauses instead.

![The safety pause: what was stopped, and how to go on](safety)

## When it pauses

- **Too many products go to 0.** More than 10% of the products of a store within 10 minutes. Up to 10 products may always go to 0, so normal sales don't stop sync. The hourly check looks for the same, in case Shopify's messages didn't arrive.
- **One number jumps.** A product changes by more than 10,000 units at once, because somebody typed 120000 instead of 12.

You get an email. The other stores keep the stock they had.

## What to do

1. **Look at the store that changed.** Usually an import or another app did it.
2. **Fix it there**, then let StockBridge check the stock again. You see every number before sync starts.
3. If the change is right, for example a sale that has ended, choose **Send all changes anyway**.

The stock of both stores is saved before anything is sent. You can undo it for 90 days.

## Change the limits

**Settings**, **Sync & safety**, **Safety pause**. Set the jump limit higher than your largest delivery.
