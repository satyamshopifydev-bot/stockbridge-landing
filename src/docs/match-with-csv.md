---
title: Match with a CSV file
about: Link thousands of products at once when SKUs differ between your stores.
words: import upload bulk spreadsheet excel mapping file template columns multipack
---
Use a file when many products have different SKUs in your stores. One row links one product in one store to one product in the other.

![The import: your file, the rows that match and the rows that need fixing](importjob)

## The file

Open **Products**, choose **Import matches** and download the template. Your store names are already filled in. It has four columns:

| Source Store | Source SKU | Destination Store | Destination SKU |
|---|---|---|---|
| harbor-retail | MUG-12-RED | harbor-wholesale | MUG-RED-12 |
| harbor-retail | 0012345678905 | harbor-wholesale | 0012345678905 |

A barcode works in place of a SKU, as in the second row. Rows that start with # are notes and are skipped.

## Upload it

1. **Upload.** The file is checked. Nothing is saved yet.
2. **Check rows.** You see how many rows are ready, which need fixing and why. Download the rows to fix, correct them and replace the file. Rows with problems are skipped.
3. **Preview stock.** Both stores are read. Products with the same stock start to sync at once. Products with different stock wait for you in **Needs review**.
4. **Activate.**

Not sure yet? **Save as draft** keeps the file for 7 days.

## Good to know

- Up to 150,000 rows or 30 MB in one file. Large files run in the background and you get an email when they're done.
- Keep SKU and barcode columns in text format. Otherwise a spreadsheet can cut leading zeros or turn a long barcode into 1.23E+12.
- During setup you can also download a list of all products without a match. It works with product IDs, so it helps with products that have no SKU.
