---
title: Webhooks
about: Get a signed message on your own server when something happens.
words: webhook callback event signature hmac secret verify retry developer endpoint
---
Enter an https address under **Settings**, **Developers**, **Webhooks** and choose the events. The signing secret is shown once.

## Events

| Topic | Sent when |
|---|---|
| `sync.failed` | A stock change couldn't be copied |
| `drift.detected` | A check found a difference that wasn't corrected |
| `sync.paused` | A connection was paused |
| `stock.low` | A product fell below your low-stock limit, checked daily |

## The message

```
{
  "id": "sync.failed:8f1c...",
  "topic": "sync.failed",
  "createdAt": "2026-12-28T07:15:03.000Z",
  "shop": "harbor-retail.myshopify.com",
  "data": {
    "title": "Stoneware Mug",
    "from": "harbor-retail.myshopify.com",
    "to": "harbor-wholesale.myshopify.com",
    "error": "..."
  }
}
```

## Check the signature

The header `X-StockBridge-Signature` looks like `t=1798038204,v1=5d41...`. Take the time, a dot and the raw body, and make an HMAC-SHA256 with your secret:

```
import { createHmac, timingSafeEqual } from "node:crypto";

function isValid(header, rawBody, secret) {
  const { t, v1 } = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const good = createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
  return v1?.length === good.length && timingSafeEqual(Buffer.from(v1), Buffer.from(good));
}
```

Use the raw body, before a framework turns it into JSON.

## Answer and retries

Answer with a 2xx status within 10 seconds. Otherwise the message is sent again after 1, 5, 30, 120 and 360 minutes. A message can arrive twice, so ignore an `id` that you already have.

The Developers page shows the last 10 messages. There you can send a test or send a message again.
