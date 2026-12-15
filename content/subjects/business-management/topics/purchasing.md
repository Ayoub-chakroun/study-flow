---
id: purchasing
title: Purchasing decisions, invoices and stock
lang: en
minutes: 25
tags: [purchase, invoice, discount, tva, stock]
prereqs: [enterprise-and-capital]
---

## Learn

### The purchase process

1. **Identify the needs**: quantity and quality of goods or services needed. It can be quantitative or qualitative.
2. **Search and consult suppliers**, then **negotiate**: the buyer wants the best price, the best quality and the shortest delivery time.
3. **Choose the supplier**.
4. **Order**: the **purchase order** (bon de commande) is a document written by the **client** and sent to the **supplier** to express his **needs** in quantity and quality.
5. **Follow and receive**: monitor the delivery delay, then the stock card.

The documents follow this chain: **quotation (devis)** to **purchase order** to **delivery note (bon de livraison)** to **invoice (facture)**.

### Choosing a supplier: worked example

The company wants 3 000 perfumes of brand GIVENCHY, on credit of at least 40 days, delivery in 30 days at most. If the price difference is at most 500 D, it prefers the longest payment delay. VAT is 19 %.

| | PRO | Anis | Ramsis | Roula |
| --- | --- | --- | --- | --- |
| Unit price | 35 HT | 33 HT | 39.270 TTC | 30.950 |
| Discount | 6 % | 5.5 % | 5 % | 3.5 % |
| Brand | Givenchy | Givenchy | Givenchy | Dior |
| Delivery | 15 d | 21 d | 25 d | 18 d |
| Payment | 2 months | 60 d | 75 d | cash |

Roula is out (wrong brand and cash payment). Ramsis gives 39.27 TTC, so HT = 39.27 / 1.19 = 33.

Net unit price after discount:

- PRO: 35 * 0.94 = 32.90 (total 98 700)
- Anis: 33 * 0.945 = 31.185 (total 93 555)
- Ramsis: 33 * 0.95 = 31.35 (total 94 050)

PRO is much more expensive and is dropped. Between Anis and Ramsis the difference is 94 050 - 93 555 = **495 D**, which is less than 500 D. So the company takes the longer payment delay: **Ramsis** (75 days). If the order is placed on 3/2/2025 and delivery takes 25 days, delivery is on **28/02/2025**.

### Price reductions on an invoice

- **Commercial reductions**: remise, rabais, ristourne. They reduce the gross amount and come **before** VAT.
- **Financial reduction**: escompte (for early payment).

The past exam asks for these types by name. Here is what each one is for, in the usual accounting sense:

| Reduction | Type | Given for |
| --- | --- | --- |
| Remise | Commercial | A large order or an important client |
| Rabais | Commercial | A defect in quality or a late delivery |
| Ristourne | Commercial | The total bought over a period, such as a year |
| Escompte | Financial | Paying early, before the due date |

Computing an invoice:

1. Brut commercial.
2. minus remise = net commercial.
3. minus second remise (computed on the net) = second net.
4. minus escompte if any = net financial (this is the HT used for VAT).
5. plus **VAT** (19 % in general, 7 % for some professions such as doctors and pharmacists).
6. plus **stamp duty** (droit de timbre, fixed 1 D) = **net to pay**.

**Example (invoice 25 of company HP):** brut 2 500, remise 5 % = 125, net 2 375. Remise 3 % = 71.25, net 2 303.75. VAT 19 % = 437.7125. Stamp 1. Net to pay = **2 742.4625**.

**Reverse case:** if VAT is 837.900, the HT is 837.9 / 0.19 = 4 410. With escompte 2 %, the net commercial is 4 410 / 0.98 = 4 500. With remise 10 %, the gross is 4 500 / 0.9 = **5 000**.

### The stock card (fiche de stock)

The stock card follows entries (receipts) and exits for each item. The final stock is:

`Final stock = Initial stock + Entries - Exits`

**Example (October):** initial 600, entries 1 000 + 200 + 1 000 = 2 200, exits 200 + 300 + 400 + 100 + 300 = 1 300. Final stock = 600 + 2 200 - 1 300 = **1 500**.

<details><summary>Check yourself: the net commercial amount is 1 000 D, VAT is 19 % and the stamp is 1 D. What is the net to pay?</summary>

1 191 D. VAT = 1 000 * 0.19 = 190, so TTC = 1 190, and the stamp adds 1.

</details>

### Worked example: an invoice with three reductions

**Task** (exam style): a supplier sells goods for a gross price of 8 000 D. It gives a remise of 10 %, then a rabais of 5 % for a late delivery. The client pays early and gets an escompte of 2 %. VAT is 19 % and the stamp is 1 D. Complete the invoice.

**Step 1: the commercial reductions.** Remise = 8 000 * 10 % = 800, so the net commercial is 7 200. Rabais = 7 200 * 5 % = 360, so the second net is 6 840.

**Step 2: the financial reduction.** Escompte = 6 840 * 2 % = 136.800. The net financial is 6 703.200. This is the HT.

**Step 3: VAT and stamp.** VAT = 6 703.2 * 19 % = 1 273.608. TTC = 7 976.808. Net to pay = 7 976.808 + 1 = **7 977.808 D**.

| Item | Amount |
| --- | --- |
| Gross | 8 000 |
| Remise 10 % | 800 |
| Net commercial | 7 200 |
| Rabais 5 % | 360 |
| Second net | 6 840 |
| Escompte 2 % | 136.800 |
| Net financial (HT) | 6 703.200 |
| VAT 19 % | 1 273.608 |
| Stamp | 1 |
| Net to pay | 7 977.808 |

**Check the result:** go back up. 7 977.808 - 1 = 7 976.808, then / 1.19 = 6 703.2, / 0.98 = 6 840, / 0.95 = 7 200, / 0.9 = 8 000.

### Common mistakes

- **Adding VAT before removing the discounts.** Discounts come first. VAT is computed on the net amount after all reductions.
- **Computing the second remise on the gross.** Each remise is computed on the net left after the previous one.
- **Comparing a TTC price with HT prices.** Bring every price to HT first: HT = TTC / 1.19.
- **Keeping a supplier that breaks a condition.** A wrong brand, cash payment when credit is required, or a delivery that is too slow removes the supplier before any price is compared.
- **Always taking the cheapest supplier.** When the difference is 500 D or less, the course rule picks the longer payment delay.
- **Applying VAT to the stamp duty.** The 1 D stamp is added at the very end, after VAT.
- **Undoing a percentage by subtracting it.** To undo 19 % VAT, divide by 1.19. To undo a 10 % remise, divide by 0.9.
- **Saying the supplier writes the purchase order.** The client writes it and sends it to the supplier.
- **Reading "droit de timbre 1 000 D" as a thousand dinars.** Dinar amounts carry three decimals, so 1 000 here means 1.000 D, one dinar.
- **Putting the escompte before the remises.** Commercial reductions come first. The escompte is taken on the last net.

### In one sentence

Choose the supplier that meets every condition, then build the invoice with discounts first, VAT next and the 1 D stamp last.

## Learn (beginner)

### What you will be able to do

- Put the steps of a purchase and its four documents in order.
- Complete the exam sentence about the purchase order.
- Choose a supplier from a table of offers.
- Compute an invoice from the gross price to the net to pay, and back again.
- Compute the final stock on a stock card.

### Step 1: the five steps of a purchase

A **supplier** (fournisseur) is the one who sells. The **client** is the one who buys. Buying for a company is like buying a phone: you know what you need, compare shops, choose one, order and check what arrives.

1. **Identify the needs**: the quantity (how many) and the quality (which kind).
2. **Search and consult suppliers**, then negotiate the best price, quality and delivery time.
3. **Choose the supplier**.
4. **Order**.
5. **Follow and receive**: watch the delivery delay, then update the stock card.

<details><summary>Try it: the company asks three suppliers for their prices. Which step is this?</summary>

Step 2, search and consult suppliers. Nobody is chosen yet, so it is not step 3.

</details>

### Step 2: the four documents

```mermaid
flowchart LR
  Q[Quotation: the supplier's price offer] --> O[Purchase order: written by the client]
  O --> D[Delivery note: comes with the goods]
  D --> I[Invoice: asks for payment]
```

<p class="caption">The documents follow the purchase: offer, order, delivery, payment.</p>

The **purchase order** (bon de commande) is a document written by the **client** and sent to the **supplier**, to express the client's **needs** in **quantity** and **quality**. Learn this sentence word for word: the exam gives it with blanks.

<details><summary>Try it: fill the blanks. "The purchase ... is a document written by the ... and sent to the ... to express his ... in ... and in ..."</summary>

Order, client, supplier, needs, quantity, quality. The client orders, so the client writes it.

</details>

### Step 3: HT, VAT and TTC

**HT** (hors taxes) is a price without tax. **VAT** (TVA) is a tax the state adds: 19 % in general, and 7 % for some professions such as doctors and pharmacists. **TTC** (toutes taxes comprises) is the price with tax: TTC = HT + VAT.

Example: HT = 100 D. VAT = 100 * 0.19 = 19 D. TTC = 100 + 19 = 119 D, which is also 100 * 1.19.

Going back, **divide**: HT = 119 / 1.19 = 100. Subtracting 19 % of 119 gives 96.39, which is wrong. The 19 % was computed on 100, not on 119.

<details><summary>Try it: a price is 39.270 D TTC with VAT 19 %. What is the HT price?</summary>

33 D, because 39.27 / 1.19 = 33. Divide by 1.19 to remove the tax.

</details>

### Step 4: discounts on the price

There are two families of reductions:

- **Commercial reductions**: remise, rabais and ristourne. They lower the price of the goods.
- **Financial reduction**: escompte, given for paying early.

All of them come **before VAT**. Example: a remise of 5 % on 2 000 D is 2 000 * 0.05 = 100 D. So the net is 1 900 D, which is also 2 000 * 0.95.

Two remises in a row work like this: the second one is computed on the **net**, not on the gross. With 10 % then 5 % on 6 000 D, the first remise is 600, so the net is 5 400. The second is 5 400 * 0.05 = 270, so the net is 5 130.

<details><summary>Try it: are 10 % then 5 % the same as one remise of 15 %?</summary>

No. 15 % of 6 000 leaves 5 100, but the two remises leave 5 130. The second remise is taken on a smaller amount.

</details>

### Step 5: build the invoice line by line

Here is invoice 25 of the company HP from the course:

| Line | Computation | Amount |
| --- | --- | --- |
| Gross (brut) | given | 2 500 |
| Remise 5 % | 2 500 * 0.05 | 125 |
| Net commercial 1 | 2 500 - 125 | 2 375 |
| Remise 3 % | 2 375 * 0.03 | 71.25 |
| Net commercial 2 (HT) | 2 375 - 71.25 | 2 303.75 |
| VAT 19 % | 2 303.75 * 0.19 | 437.7125 |
| Stamp duty | fixed | 1 |
| Net to pay | 2 303.75 + 437.7125 + 1 | 2 742.4625 |

Read it top to bottom. Each remise is taken on the line just above it. VAT is taken on the last net. The stamp comes last and is never taxed.

When there is an **escompte**, it comes after the remises. The net left after it is the **net financial**, and VAT is computed on it.

<details><summary>Try it: gross 1 000 D, remise 20 %, VAT 19 %, stamp 1 D. Net to pay?</summary>

953 D. Remise 200, net 800. VAT = 800 * 0.19 = 152. Net to pay = 800 + 152 + 1 = 953.

</details>

### Step 6: go back up an invoice

Sometimes the exam gives the end and asks for the start. Undo each line in reverse order:

1. Remove the stamp: subtract 1.
2. Remove VAT: divide by 1.19.
3. Remove an escompte of e %: divide by (1 - e).
4. Remove a remise of r %: divide by (1 - r).

Course example: the VAT is 837.900 D, with escompte 2 % and remise 10 %. HT = 837.9 / 0.19 = 4 410. Net commercial = 4 410 / 0.98 = 4 500. Gross = 4 500 / 0.9 = **5 000**.

Check forward: 5 000 * 0.9 = 4 500, then 4 500 * 0.98 = 4 410, then 4 410 * 0.19 = 837.9.

<details><summary>Try it: net to pay 1 191 D, stamp 1 D, VAT 19 %, no discount. What is the HT?</summary>

1 000 D. Remove the stamp (1 190), then divide by 1.19.

</details>

### Step 7: choose a supplier

Use three passes, like a sieve:

1. **Remove** every supplier that breaks a condition: wrong brand, payment delay too short, delivery too slow.
2. **Compute** each remaining total: bring the price to HT, apply the discount to get the net unit price, then multiply by the quantity.
3. **Compare** the two cheapest. If they differ by **500 D or less**, take the one with the **longer payment delay**. Otherwise take the cheapest.

The delivery date is the order date plus the delivery days. An order on 3/2/2025 with 25 days of delivery arrives on 28/02/2025.

<details><summary>Try it: one supplier costs 50 000 D with 30 days to pay, another 50 600 D with 90 days. Which one?</summary>

The first, at 50 000 D. The difference is 600 D, more than 500 D, so the cheaper one wins.

</details>

### Step 8: the stock card

A **stock card** (fiche de stock) follows one item. **Entries** are the goods received. **Exits** are the goods taken out. Think of a bucket: entries pour water in, exits take it out.

`Final stock = Initial stock + Entries - Exits`

Course example for October: the initial stock is 600. Entries are 1 000 + 200 + 1 000 = 2 200. Exits are 200 + 300 + 400 + 100 + 300 = 1 300. Final stock = 600 + 2 200 - 1 300 = **1 500**.

<details><summary>Try it: initial stock 100, entries 50, exits 120. Final stock?</summary>

30. 100 + 50 = 150 in total, minus the 120 taken out.

</details>

### Exam recipe: "complete the purchase order sentence"

1. Write "Le bon de **commande** est un document établi par le **client** et adressé au **fournisseur**".
2. Finish with "pour exprimer ses **besoins** en **quantité** et en **qualité**".
3. One word of the list stays unused: "facture".

### Exam recipe: "complete the invoice"

1. Write the gross.
2. Take each remise on the line above it, and write the net after each.
3. Take the escompte, if any, on the last net. The result is the HT.
4. VAT = HT * 0.19 (or 0.07 for doctors and pharmacists).
5. Net to pay = HT + VAT + 1 D stamp.

### Exam recipe: "find the gross from the net to pay"

1. Subtract the 1 D stamp to get the TTC.
2. Divide by 1.19 to get the HT.
3. Divide by (1 - escompte), then by (1 - remise), for each discount, last one first.
4. Check by running the invoice forward.

### Exam recipe: "choose a supplier"

1. Cross out the suppliers that break a condition, and say which one.
2. Convert TTC prices to HT.
3. Net unit price = HT * (1 - discount). Total = net unit price * quantity.
4. Compare the two cheapest. Difference of 500 D or less: longer payment delay. Otherwise: cheapest.
5. Give the delivery date: order date + delivery days.

### Exam recipe: "what are the types of price reductions?"

1. Say there are two types: commercial and financial.
2. Commercial: remise, rabais, ristourne. They come before VAT.
3. Financial: escompte, for paying early. It comes after the commercial reductions.
4. If you have time, give what each one is for: large order, defect or delay, yearly total, early payment.

### Exam-style exercise, solved slowly

**Exercise.** A shop needs 2 000 schoolbags of the brand Atlas. It wants credit of at least 30 days and delivery in 20 days at most. If two totals differ by 500 D or less, it takes the longer payment delay. VAT is 19 %.

| | Alpha | Beta | Gamma | Delta |
| --- | --- | --- | --- | --- |
| Unit price | 20 HT | 23.800 TTC | 18.500 HT | 19 HT |
| Discount | 4 % | 5 % | 2 % | 3 % |
| Brand | Atlas | Atlas | Atlas | Atlas |
| Delivery | 10 d | 15 d | 25 d | 12 d |
| Payment | 45 d | 30 d | 60 d | cash |

1. Choose the supplier. The order is placed on 5/3/2025: give the delivery date.
2. Another invoice has a gross of 6 000 D, a remise of 10 %, a remise of 5 % and an escompte of 2 %. VAT is 19 % and the stamp 1 D. Compute the net to pay.
3. A machine invoice shows a net to pay of 47 601 D, stamp 1 D included, with a remise of 20 % and VAT 19 %. Find the gross price.
4. A stock card starts at 400. Entries: 500 and 300. Exits: 250, 150 and 200. Find the final stock.

**Solution.**

1. **Supplier.** Pass 1: Gamma delivers in 25 days, more than 20, so it is out. Delta wants cash, but the shop wants 30 days of credit, so it is out. Alpha and Beta remain.

   Pass 2: Beta's price is TTC, so HT = 23.8 / 1.19 = 20. Alpha: 20 * 0.96 = 19.20, total 19.20 * 2 000 = **38 400**. Beta: 20 * 0.95 = 19, total 19 * 2 000 = **38 000**.

   Pass 3: the difference is 38 400 - 38 000 = 400 D, which is 500 D or less. So the shop takes the longer payment delay: **Alpha** (45 days against 30). Delivery: 5/3/2025 + 10 days = **15/03/2025**.

2. **Invoice.**

   | Line | Amount |
   | --- | --- |
   | Gross | 6 000 |
   | Remise 10 % (6 000 * 0.10) | 600 |
   | Net commercial 1 | 5 400 |
   | Remise 5 % (5 400 * 0.05) | 270 |
   | Net commercial 2 | 5 130 |
   | Escompte 2 % (5 130 * 0.02) | 102.600 |
   | Net financial (HT) | 5 027.400 |
   | VAT 19 % (5 027.4 * 0.19) | 955.206 |
   | Stamp duty | 1 |
   | Net to pay | 5 983.606 |

3. **Going back.** TTC = 47 601 - 1 = 47 600. HT = 47 600 / 1.19 = 40 000. Gross = 40 000 / 0.8 = **50 000 D**. So the remise is 10 000 D and the VAT is 40 000 * 0.19 = 7 600 D. Check: 40 000 + 7 600 + 1 = 47 601.

4. **Stock.** Entries = 500 + 300 = 800. Exits = 250 + 150 + 200 = 600. Final stock = 400 + 800 - 600 = **600**.

**Answer:** Alpha, delivered on 15/03/2025; net to pay 5 983.606 D; gross 50 000 D; final stock 600.

### Remember this

- Quotation, purchase order (client to supplier), delivery note, invoice.
- TTC = HT * 1.19. To go back, divide by 1.19.
- Remises, then escompte, then VAT, then the 1 D stamp.
- Supplier: remove, compute, compare. A gap of 500 D or less goes to the longer payment delay.
- Final stock = initial + entries - exits.

## Key points

- Order is written by the client, sent to the supplier.
- Chain: quotation, order, delivery note, invoice.
- Invoice: brut, remises, escompte, HT, VAT, stamp, net to pay.
- VAT 19 % (7 % for some professions). Stamp 1 D.
- TTC = HT + VAT.
- Final stock = initial + entries - exits.

## Cards

Q: Who writes the purchase order, and to whom?
A: The client writes it and sends it to the supplier.

Q: Give the document chain of a purchase.
A: Quotation, purchase order, delivery note, invoice.

Q: Name two kinds of price reduction.
A: Commercial (remise, rabais, ristourne) and financial (escompte).

Q: What is TTC in terms of HT?
A: TTC = HT + VAT.

Q: Which VAT rates appear in the course?
A: 19 % in general and 7 % for doctors and pharmacists.

Q: How much is the stamp duty on an invoice?
A: 1 D.

Q: Final stock formula?
A: Initial stock + entries - exits.

Q: If the price difference between two suppliers is under 500 D, which one is chosen?
A: The one with the longer payment delay.

Q: What is a rabais?
A: A commercial reduction for a defect in quality or a late delivery.

Q: What is a ristourne?
A: A commercial reduction on the total bought over a period, such as a year.

Q: What is an escompte, and where does it go on the invoice?
A: A financial reduction for paying early. It is taken after the commercial reductions, before VAT.

Q: An exam writes "droit de timbre 1 000 D". How much is the stamp?
A: One dinar (1.000 D, with three decimals).

## Quiz

### Where do discounts (remises) come on an invoice?
- [x] Before VAT
- [ ] After VAT
- [ ] After the stamp duty
> VAT is computed on the net amount.

### Stock starts at 600, entries 2 200, exits 1 300. Final stock?
- [ ] 1 700
- [x] 1 500
- [ ] 2 100
> 600 + 2 200 - 1 300 = 1 500.

### Which is the correct order of documents?
- [ ] Invoice, order, quotation, delivery note
- [x] Quotation, order, delivery note, invoice
- [ ] Order, invoice, quotation, delivery note
> The supplier quotes, the client orders, the goods arrive with a delivery note, then the invoice is issued.

### HT is 1 000 D and VAT is 19 %. What is the TTC (before any stamp)?
- [ ] 1 019 D
- [x] 1 190 D
- [ ] 810 D
> VAT = 190, so TTC = HT + VAT = 1 190.

## Practice

1. Complete the invoice: brut 2 000, remise 10 %, VAT 19 %, stamp 1 D.
   <details><summary>Solution</summary>

   Remise = 200, net commercial = 1 800. VAT = 1 800 * 0.19 = 342. Net to pay = 1 800 + 342 + 1 = 2 143 D.

   </details>

2. A truck has a net to pay of 85 681 D including 1 D stamp, with remise 10 % and VAT 19 %. Find the gross price.
   <details><summary>Solution</summary>

   TTC = 85 681 - 1 = 85 680. HT after remise = 85 680 / 1.19 = 72 000. Gross = 72 000 / 0.9 = 80 000 D. The remise is 8 000 and the VAT is 13 680.

   </details>

3. A supplier's invoice has a net to pay of 10 073.755 D, with a 1 D stamp, VAT 19 %, a remise of 5 % and an escompte of 1 %. Find every line of the invoice.
   <details><summary>Solution</summary>

   TTC = 10 073.755 - 1 = 10 072.755. HT = 10 072.755 / 1.19 = 8 464.5, so VAT = 1 608.255. Net commercial = 8 464.5 / 0.99 = 8 550, so the escompte is 85.5. Gross = 8 550 / 0.95 = 9 000, so the remise is 450.

   </details>
