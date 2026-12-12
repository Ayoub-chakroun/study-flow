---
id: system-design-basics
title: System design basics
lang: en
minutes: 25
tags: [architecture, scaling, backend]
prereqs: [http-rest-apis, caching-background-jobs]
---

## Learn

System design is deciding which parts a system needs and how they connect, for the load you expect. There is no single right answer. There are trade-offs, and a good designer can name them.

### The usual building blocks

```mermaid
flowchart LR
  U[Users] --> CDN[CDN for images and files]
  U --> LB[Load balancer]
  LB --> A1[App server 1]
  LB --> A2[App server 2]
  A1 --> C[(Cache)]
  A2 --> C
  A1 --> DB[(Primary database)]
  A2 --> DB
  DB --> R[(Read replica)]
  A1 --> Q[[Queue]]
  Q --> W[Workers]
```

| Part | Why you add it | Trade-off |
| --- | --- | --- |
| Load balancer | Spread requests over several app servers | One more thing to run |
| Stateless app servers | Any server can answer any request, so add more when busy | Sessions must live in a shared store |
| Cache | Fast reads of popular data | Data can be stale |
| Read replica | More read capacity | Replicas lag a little behind |
| Queue and workers | Slow work leaves the request | Results arrive later |
| CDN | Files served close to the user | Changes take time to spread |

### Scale up or scale out

**Scaling up** means a bigger machine. It is simple but has a ceiling. **Scaling out** means more machines. It needs stateless servers, but has no ceiling. The database is usually the hardest part to scale out, so you protect it with caches and replicas.

### Worked example: the shop at 100 times more users

1. **Measure first.** A load test shows the product list takes 300 ms, and the database CPU is at 90%.
2. **Find the cause.** The product list is read on every page and changes once a day.
3. **Cache it.** A 5-minute cache cuts database reads by 95%.
4. **Scale the app.** Make the servers stateless (sessions in Redis) and run three behind a load balancer.
5. **Protect the slow path.** Order emails and invoices move to a queue.
6. **Name the trade-offs.** Prices may be 5 minutes old on the list page. Checkout always reads the database, so the price paid is right.

### Numbers worth knowing

| Operation | Rough time |
| --- | --- |
| Read from memory | Under a microsecond |
| Read from Redis on the same network | About half a millisecond |
| Simple indexed database query | About 1 to 5 ms |
| Call to another region of the world | About 100 to 200 ms |

They tell you where time goes before you measure.

<details><summary>Check yourself: you add a second app server behind a load balancer, and users get logged out at random. Why?</summary>

Each server keeps sessions in its own memory, so a request that lands on the other server has no session. Make the servers stateless by keeping sessions in a shared store such as Redis.

</details>

### Common mistakes

- Starting with microservices. One well-built app is easier to run until a team or load forces a split.
- Designing without numbers. Ask how many users, how many requests per second and how much data.

In one sentence: measure the load, find the bottleneck, add the simplest part that fixes it, and say what it costs.

## Key points

- Stateless app servers scale out behind a load balancer
- Caches and read replicas protect the database
- Queues take slow work out of requests
- Every part has a trade-off you should be able to name
- Measure before designing; start with one app, not microservices

## Explain it back

Explain how you would make a shop handle 100 times more visitors, and what each change costs.

## Cards

Q: What does stateless mean for an app server?
A: It keeps no user data in its own memory between requests, so any copy can answer any request.

Q: What is a read replica, and its trade-off?
A: A copy of the database for reads. It can lag a little behind the primary.

Q: Scale up versus scale out?
A: Up is a bigger machine (simple, limited). Out is more machines (needs stateless servers, no hard limit).

Q: What usually becomes the bottleneck first?
A: The database.

Q: Why not start with microservices?
A: They add network calls, deployments and failure points before you need them.

## Quiz

### Why must app servers be stateless to put several behind a load balancer?
- [x] The next request from the same user may reach a different server
- [ ] Load balancers cannot send cookies
- [ ] Stateless servers use less memory

### The product page is slow and the data changes once a day. What is the simplest fix?
- [ ] Split into microservices
- [x] Cache the product data with a TTL
- [ ] Buy a bigger load balancer

## Practice

1. Design a URL shortener (like bit.ly) for 1,000 new links and 100,000 visits a day. Name the parts and one trade-off.
   <details><summary>Solution</summary>One app, a database table (code, url), an index on code, and a cache for popular codes because reads are 100 times more common than writes. The trade-off: a deleted link may still work until its cache entry expires. At this size one server is enough.</details>
