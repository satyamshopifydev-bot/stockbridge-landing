---
title: Check and go live
about: Read the numbers before they are written, choose which store is right, and start.
words: undo restore revert backup preview test wrong stock overwrite placeholder 999 negative
---
This step is a dry run. StockBridge has read the stock of both stores and shows what would change. Until you press **Go live**, neither store has a new number.

![The dry run: totals, the choice of store, and the old and new number of each product](setuppreview)

## Choose which stock is right

When the stores show different numbers for the same product, choose the store you trust. Its number is used for every difference.

## Make exceptions

Some products can follow another choice:

- by vendor, tag or SKU, use the stock of the other store,
- set numbers such as -999 to 0. They usually mean "always available" and aren't real stock,
- change a single product with **Change** in the table.

Stock below zero counts as 0: if you use a store that shows -4, both stores get 0. If a connection also copies stock below zero, -4 is copied as it is.

## Read the table

The biggest changes come first. **Now** is the number in Shopify at this moment, **After** is what StockBridge would write. Download the list as a CSV file if you want to check it with somebody else.

## Products that can't sync yet

Stock must be tracked in both stores, and the product must be stocked at the paired location. Choose **Fix all**, and StockBridge turns both on in Shopify with the stock of the other store. This is written right away, not when you go live. The other store has to accept the connection first.

You can also remove these products from sync, or start without them and fix them later.

## After you go live

The first updates take a few minutes. StockBridge then reads a few products from both stores and shows whether they match. You can also run a live test: it adds 1 to a product, waits for the other store, and sets it back.

> Did something go wrong? Open **Backups**, choose the backup from before sync started, and put the old numbers back.
