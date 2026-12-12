---
id: caching-background-jobs
title: Caching and background jobs
lang: en
minutes: 25
tags: [cache, redis, queue, backend]
prereqs: [http-rest-apis]
---

## Learn

A request should answer in well under a second. Two tools keep it fast. A **cache** remembers answers that are slow to compute. A **background job** takes slow work out of the request and does it later.

### Cache-aside, the common pattern

```mermaid
flowchart LR
  A[Request] --> B{In cache?}
  B -- yes --> C[Return cached value]
  B -- no --> D[Read database]
  D --> E[Save in cache with a TTL]
  E --> C
```

```python
def get_products():
    cached = redis.get("products:v1")
    if cached:
        return json.loads(cached)
    rows = db.query("SELECT id, name, price FROM products")
    redis.set("products:v1", json.dumps(rows), ex=300)  # expires in 5 minutes
    return rows
```

The **TTL** (time to live) is how long a value stays. Redis is the usual tool, a very fast in-memory store.

### The hard part: stale data

When a price changes, the cache still has the old one. You have three choices:

| Choice | How | Cost |
| --- | --- | --- |
| Short TTL | Let it expire soon | Wrong for up to the TTL |
| Delete on write | Remove the key when you update the row | You must remember every place |
| Versioned keys | Change the key name when data changes | Old keys waste memory until they expire |

Rule of thumb: cache what is read often and changes rarely. Never cache data that must be exactly right, like stock during checkout.

### Background jobs: do it later

Sending an email can take two seconds and can fail. The customer should not wait for it.

```mermaid
sequenceDiagram
  participant C as Customer
  participant API
  participant Q as Queue
  participant W as Worker
  C->>API: POST /orders
  API->>Q: job "send_order_email" for order 900
  API-->>C: 201 Created (fast)
  W->>Q: take next job
  W->>W: send email, retry if it fails
```

The queue can be Redis, RabbitMQ, a database table or a cloud queue. The worker is a separate process that takes jobs and runs them.

### Worked example: a job that might run twice

Workers crash and queues retry, so the same job can run twice. A job must be **idempotent**, safe to repeat.

1. The job is "send the confirmation for order 900".
2. Before sending, check `orders.confirmation_sent_at`.
3. If it is set, stop. If not, send the email, then set it.

Payment webhooks work the same way. The provider may send "payment succeeded" twice. Store the event id and skip ids you have already handled.

<details><summary>Check yourself: a worker crashes after sending an email but before marking the job done, and the queue retries. How do you avoid a second email?</summary>

Make the job idempotent. Before sending, check a field such as `confirmation_sent_at` for that order and stop if it is set. Set it as soon as the email is sent.

</details>

### Common mistakes

- Caching per-user data under one shared key, so users see each other's data.
- Doing slow work inside the request "just this once".
- Assuming a job runs exactly once.

In one sentence: cache what is read often and changes rarely, move slow work to a queue, and make every job safe to run twice.

## Key points

- Cache-aside: check the cache, else read the database and store the result with a TTL
- Stale data is the main cache problem; short TTLs or deleting keys on write fix it
- Slow or unreliable work goes to a queue and a worker
- Jobs and webhooks may arrive twice, so make them idempotent

## Explain it back

Explain why sending an order email inside the request is a bad idea, and how a queue fixes it.

## Cards

Q: What is a TTL in a cache?
A: Time to live: how long a value stays before it expires.

Q: What is the main risk of caching?
A: Showing stale data that changed in the database.

Q: Why move email sending to a background job?
A: It is slow and can fail, and the user should not wait for it.

Q: What does idempotent mean for a job?
A: Running it twice has the same effect as running it once.

Q: How do you handle a payment webhook that arrives twice?
A: Store each event id and ignore ids you already handled.

## Quiz

### Which data is the worst candidate for caching?
- [ ] The list of product categories
- [x] The stock count used to accept an order
- [ ] The home page banner text
> It must be exactly right at the moment of checkout.

### A worker crashes after sending an email but before marking the job done. What happens next?
- [x] The job may run again, so the email could be sent twice unless the job checks first
- [ ] The job is lost forever
- [ ] The queue deletes the order

## Practice

1. You cache `user:42:profile`. The user changes their name. List two ways to show the new name.
   <details><summary>Solution</summary>Delete the key when the profile is updated, so the next read refills it. Or give it a short TTL and accept a short delay.</details>
