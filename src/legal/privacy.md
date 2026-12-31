---
title: Privacy policy
about: What StockBridge reads and stores, why, how long, and how to have it deleted.
path: /privacy
published: 2026-03-15
---
StockBridge ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and protect information when you use StockBridge, a Shopify app for multi-store inventory synchronization.

## 1. Information We Collect

When you install StockBridge, we collect:

- **Store Information:** Shopify store domain, access tokens, store owner email
- **Product Data:** Product titles and options, variant IDs, SKUs, barcodes, vendor, tags, cost per item, locations and inventory quantities. We use them to match products, sync stock, make stock backups and show stock value in Insights
- **Sync Logs:** History of inventory sync events, including quantities, timestamps, and sync status
- **Connection Data:** Which stores are connected to each other for syncing
- **Billing Data:** Subscription plan information (processed by Shopify Billing — we do not store payment details)
- **Order Data:** Read only after your store has approved this permission in Shopify. For each order we read only the product variant, SKU, quantity, location, sales channel and refund or restock details, with the order ID and dates. We use it only to tell sales and refunds apart from stock that someone changed by hand. We do not store order data; it is read when a stock change is checked and then discarded
- **Stock backups:** Before StockBridge changes the stock of many products, and every night, it saves the stock levels of the products in sync (product name, SKU, location name, quantities)
- **Trial and earlier price:** When a store starts a plan, we record the date under a coded form of its address, so that each store has one trial. We also record an earlier price that it still pays, a cancelled plan that is paid for until the end of its period, and the day the store uninstalls
- **Record of privacy requests:** When Shopify sends us a privacy request, we record the store address, the date, the type of request and what we did. It doesn't contain customer data

**On this website:** When you use the contact form, we receive your name, your email address, the store address if you enter one, and your message. We use them only to answer you.

From your store, we do NOT collect: customer names, email addresses, phone numbers or addresses, payment or financial information, or any data not directly related to inventory sync.

## 2. How We Use Your Information

- Synchronizing inventory quantities across your connected Shopify stores in real-time
- Counting sales and refunds correctly, so they are not mistaken for stock changed by hand
- Displaying sync analytics, health scores, and activity logs in your dashboard
- Sending email notifications about sync failures, plan limits, and weekly summaries (you can change these in Settings)
- Providing customer support when you contact us
- Improving the StockBridge service

**We never sell, rent, or share your data with third parties for marketing purposes.**

## 3. Data Storage & Security

- **Database:** PostgreSQL on Railway (us-west2 region, USA). Railway encrypts stored data and backups on disk
- **Cache:** Redis on Upstash (connections use TLS)
- **Transport Security:** Data sent between your browser, Shopify and StockBridge uses HTTPS
- **Email:** Transactional emails sent via Resend (resend.com)

## 4. Data Retention

- Data is retained while your StockBridge account is active
- Sync logs are kept in the app for about 30 days, then moved to a private archive. They are deleted when your store data is deleted
- After you uninstall, Shopify asks us to delete your store data 48 hours later, and we delete it then
- Messages from the contact form are kept as long as we need them to answer you, and deleted when you ask us to
- You may request immediate deletion by contacting privacy@stockbridgeapp.com
- Stock backups before a big change are kept for 90 days, backups of every night for 7 days. They are deleted earlier when you delete your StockBridge data, or 48 hours after you uninstall
- The trial and plan terms above are kept after you uninstall, under the coded address
- The record of a privacy or deletion request, with the address of the store, is kept for 2 years as proof of what we did

## 5. GDPR & Your Rights

If you are in the European Economic Area (EEA), you have the following rights:

- **Right to Access:** Request a copy of your data
- **Right to Deletion:** Request deletion of your data ("right to be forgotten")
- **Right to Portability:** Receive your data in a machine-readable format
- **Right to Rectification:** Request correction of inaccurate data
- **Right to Object:** Object to processing of your data

We respond to all Shopify GDPR mandatory webhooks: `customers/data_request`, `customers/redact`, `shop/redact`

To exercise any of these rights, email: [privacy@stockbridgeapp.com](mailto:privacy@stockbridgeapp.com)

## 6. Third-Party Services

StockBridge uses the following third-party services:

- **Shopify:** App platform and billing (shopify.com/legal/privacy)
- **Railway:** Database hosting (railway.app/legal/privacy)
- **Upstash:** Redis cache (upstash.com/trust/privacy)
- **Resend:** Transactional email, and the messages of this website's contact form (resend.com/legal/privacy-policy)
- **Cloudflare:** Hosting of this website (cloudflare.com/privacypolicy)

## 7. Cookies

StockBridge does not use cookies for tracking or advertising. Session cookies may be used by Shopify for authentication purposes only.

## 8. Changes to This Policy

We may update this Privacy Policy from time to time. We will notify you of significant changes via email or in-app notification. Continued use of StockBridge after changes constitutes acceptance of the updated policy.

## 9. Contact Us

For privacy questions or requests:

- Email: [privacy@stockbridgeapp.com](mailto:privacy@stockbridgeapp.com)
- Support: [support@stockbridgeapp.com](mailto:support@stockbridgeapp.com)
- Website: [stockbridgeapp.com](https://stockbridgeapp.com)
