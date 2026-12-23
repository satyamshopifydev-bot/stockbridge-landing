---
title: Shopify Flow
about: Start your own steps when a sync fails or stock runs low.
words: automation workflow trigger action flow notify slack email task
---
Shopify Flow is Shopify's own automation app. StockBridge adds triggers and actions to it. They're in every plan.

## Triggers

| Trigger | Starts when | Gives you |
|---|---|---|
| Sync failed | A stock change couldn't be copied | Product, both stores, the error |
| Drift detected | A check found a difference that wasn't corrected | Product, stores, difference, cause |
| Stock low across stores | A product fell below your low-stock limit, checked daily | Product, store, lowest stock |

Each trigger also gives you a link to the right page in StockBridge.

## Actions

- **Pause or resume a StockBridge match:** for one SKU. Useful before a live event, when a store should sell its own stock.
- **Run a StockBridge re-check:** compares the stock of the stores that sell this SKU.

## An example

*When stock runs low, tell the buyer.*

1. In Flow, create a workflow and choose the trigger **Stock low across stores**.
2. Add a condition if you like, for example lowest stock below 3.
3. Add the action **Send internal email** with the product and the link.
