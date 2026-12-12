---
id: sql-in-practice
title: SQL in practice
lang: en
minutes: 30
tags: [sql, postgres, database, backend]
prereqs: [select-queries]
---

## Learn

Your course taught you to write correct SQL. In an app, the database runs thousands of queries a minute, several at the same time. Four things decide whether that works: indexes, transactions, migrations and the number of queries you send.

### Indexes: find rows without reading the whole table

Without an index, `WHERE email = 'a@b.tn'` reads every row. An index is a sorted structure (a B-tree) that finds the row in a few steps, like the index at the back of a book.

```sql
CREATE INDEX idx_orders_customer ON orders (customer_id);
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42;
```

`EXPLAIN` shows the plan. `Seq Scan` means the whole table was read. `Index Scan` means the index was used.

| Index helps | Index does not help |
| --- | --- |
| Columns in WHERE, JOIN and ORDER BY | Tiny tables |
| Foreign keys you join on | Columns you never search |
| Columns that narrow to few rows | `WHERE lower(email) = ...` unless the index is on `lower(email)` |

Indexes are not free. Each one slows down inserts and updates a little.

### Transactions: all or nothing

Placing an order changes several tables. If the app crashes halfway, you must not keep half an order.

```sql
BEGIN;
INSERT INTO orders (id, customer_id, total) VALUES (900, 42, 59.90);
INSERT INTO order_lines (order_id, product_id, quantity) VALUES (900, 12, 2);
UPDATE products SET stock = stock - 2 WHERE id = 12 AND stock >= 2;
-- if the UPDATE changed 0 rows, the item ran out: ROLLBACK
COMMIT;
```

These guarantees are called **ACID**: atomic (all or nothing), consistent (constraints hold), isolated (others do not see half the work), durable (saved even after a crash).

### Worked example: two people buy the last item

1. Stock is 1. Ana and Sami press Buy at the same moment.
2. Both apps read `stock = 1` and both decide "enough stock".
3. Both write `stock = 0`, and you sold two items you do not have.

The fix is to let the database decide in one step. `UPDATE products SET stock = stock - 1 WHERE id = 12 AND stock >= 1` only succeeds for one of them. The app checks how many rows changed. The other way is to lock the row first with `SELECT ... FOR UPDATE`.

**Isolation levels** control how much transactions see of each other. Postgres uses Read Committed by default. Serializable is the strictest and may make you retry.

```mermaid
sequenceDiagram
  participant A as Ana's request
  participant DB as Database
  participant S as Sami's request
  A->>DB: UPDATE stock = stock - 1 WHERE id = 12 AND stock >= 1
  DB-->>A: 1 row changed, sold
  S->>DB: the same UPDATE
  DB-->>S: 0 rows changed, out of stock
```

<p class="caption">The database checks and changes the stock in one step, so only one request can take the last item.</p>

### Migrations: the schema lives in Git

Never change a production table by hand. Write numbered migration files and let a tool (Flyway, Liquibase, Alembic) run them in order.

```text
db/migration/V1__create_products.sql
db/migration/V2__create_orders.sql
db/migration/V3__add_stock_to_products.sql
```

Every copy of the app, your laptop, the test database and production, gets the same schema.

### The N+1 query problem

```java
List<Order> orders = orderRepo.findAll();            // 1 query
for (Order o : orders) print(o.getCustomer().getName()); // 1 query per order
```

With 500 orders that is 501 queries. Load them together with a JOIN, or ask the ORM to fetch customers in the same query (`JOIN FETCH` in JPA).

<details><summary>Check yourself: EXPLAIN ANALYZE shows a Seq Scan on orders for WHERE customer_id = 42, and the table has 2 million rows. What do you do?</summary>

Add an index on `orders (customer_id)`, run `EXPLAIN ANALYZE` again and check that it now shows an Index Scan and a much lower time.

</details>

### Common mistakes

- Adding an index on every column "just in case".
- Long transactions that wait for a network call. They hold locks and block others.
- `SELECT *` everywhere. Ask only for the columns you need.

In one sentence: index what you search, wrap related changes in one transaction, keep the schema in migrations, and count your queries.

## Key points

- EXPLAIN shows whether a query uses an index
- Indexes speed up reads but slow down writes
- A transaction makes several changes all or nothing (ACID)
- Let the database check stock in one UPDATE to avoid selling twice
- Migrations keep every database's schema the same
- N+1: one query per row; fix with a JOIN

## Explain it back

Explain how two customers could both buy the last item, and two ways to prevent it.

## Cards

Q: What does Seq Scan mean in an EXPLAIN plan?
A: The database read the whole table, usually because no useful index exists.

Q: What does ACID stand for?
A: Atomic, consistent, isolated, durable.

Q: What is the N+1 query problem?
A: Loading a list with one query, then running one more query for each item in it.

Q: Why use migration files instead of changing tables by hand?
A: Every database gets the same schema in the same order, and changes are reviewed in Git.

Q: What does SELECT ... FOR UPDATE do?
A: It locks the selected rows until the transaction ends, so no one else can change them meanwhile.

Q: Why can an index slow things down?
A: Every insert, update and delete must also update the index.

## Quiz

### A query on orders by customer_id is slow and EXPLAIN shows Seq Scan. What do you try first?
- [x] Add an index on orders(customer_id)
- [ ] Add more RAM
- [ ] Use SELECT * instead
> The plan shows the whole table is read for each lookup.

### Placing an order writes to three tables. What makes sure you never keep half an order?
- [ ] An index
- [x] A transaction
- [ ] A migration

### A page shows 100 orders and sends 101 queries. What is this?
- [ ] A deadlock
- [x] The N+1 problem
- [ ] A missing migration

## Practice

1. Write the SQL that lowers stock only if enough is left, and say how the app knows if it worked.
   <details><summary>Solution</summary>`UPDATE products SET stock = stock - :qty WHERE id = :id AND stock >= :qty;` The database returns the number of rows changed. 1 means it worked, 0 means not enough stock, so roll back and answer 409.</details>

2. Install Postgres, create a table with 100,000 rows (`generate_series`), and compare EXPLAIN ANALYZE before and after an index.
   <details><summary>Solution</summary>`CREATE TABLE t AS SELECT g AS id, md5(g::text) AS code FROM generate_series(1,100000) g;` Then `EXPLAIN ANALYZE SELECT * FROM t WHERE code = '...';` shows a Seq Scan. After `CREATE INDEX ON t(code);` it shows an Index Scan and a much smaller time.</details>
