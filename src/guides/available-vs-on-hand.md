---
seo: Shopify Available vs. On hand: the difference | StockBridge
title: Available or On hand: which stock number counts?
about: Shopify shows several numbers for one product. What each one means, which one is synced, and why two stores can differ.
label: Basics
icon: M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9
published: 2026-10-09
---
Open a product in Shopify and you see more than one number. Most questions about "wrong" stock are two people who look at two different ones.

## The numbers

| Name in Shopify | Meaning |
|---|---|
| **Available** | You can sell this many now. |
| **Committed** | Sold, but not shipped yet. |
| **Unavailable** | Set aside: damaged, in quality control, reserved. |
| **On hand** | Everything on the shelf: the three above together. |
| **Incoming** | On its way to you. Not on the shelf yet. |

Shopify explains them in its [help center](https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states).

## An example

You have 25 mugs on the shelf and 5 of them are sold but not packed.

- On hand: 25
- Committed: 5
- Available: 20

You pack the 5 mugs. On hand goes to 20, Committed to 0, and **Available stays at 20**. Nothing changed for your customers.

## Why sync uses Available

Available is what a customer can buy. When the retail store sells one, both stores should offer one less at once, not only after the parcel has left.

StockBridge copies Available and nothing else.

## Why On hand differs between two stores

| | Retail | Wholesale |
|---|---|---|
| Available | 20 | 20 |
| Committed | 5 | 2 |
| On hand | 25 | 22 |

Both offer 20, so everything is right. The 5 open orders belong to retail, the 2 to wholesale. No store knows the open orders of the other, so On hand can't be the same.

## When you count the shelf

You count 27. Which number do you type in?

Shopify's field for **On hand** wants 27. The field for **Available** wants 27 minus all open orders, of **both** stores: 27 − 5 − 2 = 20. If you type On hand in one store, that store only takes off its own open orders.

The easy way: ship what is open, then count.

## CSV files

An inventory file from Shopify can hold On hand or Available. If you import one, check the column name first. Mixing them up makes stock wrong by exactly the number of open orders.

## Compare the right thing

If a number looks wrong, compare **Available**, for the same **variant**, at the same **location**. If it still differs: [Why a product doesn't sync](/docs/why-a-product-does-not-sync/)
