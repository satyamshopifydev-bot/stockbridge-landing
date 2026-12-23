---
title: Backups and undo
about: Put back the stock from before a change, for one store or for both.
words: restore revert rollback undo download backup export old numbers mistake
---
StockBridge saves the stock of your synced products before every big change: before sync starts, before a connection is changed, before a restore. You can also choose **Back up now**.

![The list of backups with the reason for each](backuplist)

## Put the old numbers back

1. Open **Settings**, **Data & privacy**, **Backups** and open the backup you want.
2. Choose one store or both.
3. Look at the preview. It lists every product with the number of now and the number that comes back. Nothing is written until you confirm.
4. Confirm. Sync pauses, so that the old numbers aren't changed again at once. The setup check starts it when you're ready.

A backup of the current numbers is saved first, so a restore can be undone too.

## How long they are kept

| Backup | Kept for |
|---|---|
| Before a big change, or saved by you | 90 days |
| Every night | 7 days |

When you uninstall StockBridge, they are deleted with the rest of your data.

## Download

Each backup can be downloaded as a CSV file, one for each store.

> Careful when you import such a file in Shopify: Shopify sets **On hand** from it, not Available. Open orders would then be counted twice. Use the restore in StockBridge.
