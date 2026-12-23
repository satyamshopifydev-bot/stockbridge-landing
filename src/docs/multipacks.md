---
title: Multipacks and cases
about: Sell single pieces in one store and packs in the other, from the same stock.
words: pack case box bundle multiplier quantity wholesale six twelve set pieces singles
---
Your retail store sells one candle. Your wholesale store sells a case of 12. Both come from the same shelf. A multipack tells StockBridge how many pieces are in one item of the other store.

## Example

One case holds 12 candles, and 30 candles are on the shelf.

| Something happens | Retail shows | Wholesale shows |
|---|---|---|
| Start | 30 candles | 2 cases |
| Wholesale sells 1 case | 18 candles | 1 case |
| Retail sells 7 candles | 11 candles | 0 cases |

The pieces that don't fill a case stay sellable in retail.

## Set it

1. The main store has to be the one that sells single pieces.
2. Match the single product with the case, by hand or with a CSV file.
3. Open the product in StockBridge. Next to **Multipack**, choose **Change**.
4. Enter the pieces in one item, here 12, and save.

The stock is counted again with the next change.

For many products, use the column **Quantity Multiplier** in the [CSV file](/docs/match-with-csv/).

## Good to know

- Multipacks work between two stores. A product that syncs with more stores can't have one yet.
- Do you sell gift boxes with a bundles app? Match the products inside the box, not the box.
