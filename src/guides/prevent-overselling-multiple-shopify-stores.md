---
seo: How to prevent overselling across Shopify stores | StockBridge
title: How to prevent overselling when two stores share stock
about: Why the last unit gets sold twice, and five habits that make it rare.
label: Selling
icon: M12 3l7.500 3v5.500c0 4.500-3 7.700-7.500 9.500-4.500-1.800-7.500-5-7.500-9.500V6zM9 12l2.200 2.200L15.200 10
published: 2026-12-23
---
You have one jacket left. It's online in your retail store and in your outlet. Two people buy it within the same minute. Now you write an apology.

## Why it happens

- **Each store counts on its own.** Without sync, the second store still shows 1 after the first one sold it.
- **Numbers are updated too late.** A nightly file is right once a day.
- **The number was wrong before.** A damaged piece or a return that nobody entered.
- **The shop allows it.** In Shopify, a variant with **Continue selling when out of stock** goes on selling below 0.

Sync closes the first two gaps. It can't close them completely: two orders in the same second are both accepted by Shopify before any app hears about them. So don't believe an app that promises zero oversells. These habits make them rare.

## 1. Sync within seconds, not once a day

The gap between two stores should be as short as possible. StockBridge copies a sale as soon as Shopify reports it, usually within seconds.

## 2. Keep a few units back

A buffer hides the last units from one store. With a buffer of 2, the outlet shows 0 when 2 are left, and the retail store sells the last ones alone.

| On the shelf | Retail shows | Outlet shows, buffer 2 |
|---|---|---|
| 10 | 10 | 8 |
| 3 | 3 | 1 |
| 2 | 2 | 0 |

How large? Think of the most units you sell in one order in the other store. For wholesale that can be 10 or 20, for an outlet 1 or 2. [How to set a buffer](/docs/keep-stock-back/)

## 3. Enter deliveries in one place

If two people add the same delivery in two stores, you have 40 units on the screen and 20 on the shelf. Choose one store for new stock. [How it works](/docs/where-to-enter-new-stock/)

## 4. Count your fast sellers

Pick the 20 products that sell most and count them once a week. It takes less time than one apology email.

## 5. Look at the zeros

Check from time to time which products went below 0 and why. In StockBridge they show up under **Insights**, and in **Needs review** if the two stores disagree.

## When it happened anyway

1. Decide which order you fill. Usually the first one.
2. Write to the other customer the same day. Offer a date, a similar product or the money back.
3. Correct the stock, then find out which of the four reasons it was.
