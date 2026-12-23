---
seo: Sync stock between retail and wholesale Shopify stores
title: Sync inventory between your retail and wholesale Shopify stores
about: Two shops, one warehouse. Which way stock should flow, how many units to keep back, and what to do with packs.
label: Retail and wholesale
icon: M4.500 10v9.500h15V10M3 7l2-3h14l2 3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z
published: 2026-12-11
---
Many brands sell to shoppers in one Shopify store and to shops in a second one. The second store has its own prices, minimums and logins. The boxes come from the same shelf.

## The problem in one example

You have 40 candles. Both stores show 40. A shop orders 30. In the same hour you sell 12 to shoppers. You owe somebody 2 candles.

Wholesale makes this worse than two normal shops, because one order can take most of the stock.

## Do you need two stores?

Shopify also has B2B features inside one store, with company accounts and price lists. If that covers your case, use it. One store has one stock. Two stores make sense when the wholesale shop needs its own look, catalog, apps or team.

## Sync both ways

If both stores take orders, both have to report them. With one-way sync from retail to wholesale, a wholesale order would never reach retail.

| | Retail | Wholesale |
|---|---|---|
| Start | 40 | 40 |
| Wholesale sells 30 | 10 | 10 |
| Retail sells 4 | 6 | 6 |

## Keep some units for retail

A buffer lets wholesale show less than you have. With a buffer of 10, wholesale shows 30 when 40 are on the shelf, and 0 when 10 are left. Your shoppers still get theirs.

Two ways to find the number:

- **Units:** what retail sells until the next delivery.
- **A share:** wholesale sees 80% of the stock. Good when stock levels differ a lot between products.

[How to set it](/docs/keep-stock-back/)

## Packs and cases

Wholesale often sells a case of 12 as its own product. If you match it with the single candle as a normal pair, 30 candles become 30 cases. A sync app has to know how many pieces are in one case.

In StockBridge you enter that number for the product. 30 candles then show as 2 cases, and a sold case takes 12 candles. [How multipacks work](/docs/multipacks/)

If your app can't do this, leave cases out of sync, or let wholesale sell single units with a minimum of 12.

## Set it up

1. Make retail the main store if deliveries arrive there. Only this store pays, the wholesale store is free.
2. Match products by SKU or barcode. If wholesale uses its own SKUs, [match with a file](/docs/match-with-csv/).
3. Choose two-way sync and enter new stock in retail only.
4. Set the buffer.
5. Look at the preview, then go live.

[The setup, step by step](/docs/set-up-two-stores/)
