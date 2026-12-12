---
id: http-rest-apis
title: HTTP and REST APIs
lang: en
minutes: 25
tags: [http, api, rest, backend]
prereqs: []
---

## Learn

Every web app talks over HTTP. A client sends a **request**, the server sends back a **response**. An API is the set of requests your server promises to answer, so other code can rely on it.

### One request, start to end

```mermaid
sequenceDiagram
  participant B as Browser or app
  participant D as DNS
  participant S as Your server
  participant DB as Database
  B->>D: Where is shop.example.com?
  D-->>B: 203.0.113.7
  B->>S: TCP + TLS handshake, then GET /products?page=2
  S->>DB: SELECT ... LIMIT 20 OFFSET 20
  DB-->>S: 20 rows
  S-->>B: 200 OK + JSON body
```

A request has a **method**, a **path**, **headers** and sometimes a **body**. A response has a **status code**, headers and a body.

```http
POST /orders HTTP/1.1
Host: shop.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGci...

{"items": [{"productId": 12, "quantity": 2}]}
```

### Methods say what you want

| Method | Meaning | Safe to repeat? |
| --- | --- | --- |
| GET | Read | Yes, it changes nothing |
| POST | Create, or run an action | No |
| PUT | Replace the whole thing | Yes (same result twice) |
| PATCH | Change some fields | Depends |
| DELETE | Remove | Yes |

"Safe to repeat" is called **idempotent**. It matters because networks fail and clients retry.

### Status codes say what happened

| Code | Use it when |
| --- | --- |
| 200 OK | A read or update worked |
| 201 Created | A POST created something. Add a Location header |
| 204 No Content | It worked and there is nothing to send, like a DELETE |
| 400 Bad Request | The input is invalid |
| 401 Unauthorized | Not logged in, or the token is wrong |
| 403 Forbidden | Logged in, but not allowed |
| 404 Not Found | The thing does not exist |
| 409 Conflict | The request clashes with the current state, like an email already used |
| 500 Internal Server Error | Your bug. Never send it on purpose |

### REST design: nouns in the path, verbs in the method

Resources are nouns. The method is the verb.

| Good | Avoid |
| --- | --- |
| `GET /products` | `GET /getAllProducts` |
| `GET /products/12` | `GET /product?id=12&action=view` |
| `POST /orders` | `POST /createOrder` |
| `GET /customers/7/orders` | `GET /ordersOfCustomer/7` |

### Worked example: design the order endpoints

1. List the actions: place an order, see one, see mine, cancel one.
2. Pick nouns: `orders`.
3. Map actions to methods: `POST /orders`, `GET /orders/{id}`, `GET /orders?mine=true`, `POST /orders/{id}/cancel`.
4. Pick codes: 201 on create, 404 for an unknown id, 403 for someone else's order, 409 to cancel an order that already shipped.
5. Write the error body once and reuse it:

```json
{"error": "out_of_stock", "message": "Only 1 left of product 12", "field": "items[0].quantity"}
```

### Lists need pagination

Never return a whole table. Use `?page=2&size=20`, or a cursor like `?after=150`. Cursors stay correct when rows are added while someone pages.

<details><summary>Check yourself: a client sends POST /orders, the network drops, and it retries. What can go wrong, and why is GET safe?</summary>

POST is not idempotent, so the retry can create a second order. GET only reads, so repeating it changes nothing. A common fix is an idempotency key that the server remembers for each order request.

</details>

### Common mistakes

- Returning 200 with `{"error": ...}` inside. Clients and monitoring then think it worked.
- Trusting the client's total price. Recompute it on the server.
- Breaking the contract. Renaming a field breaks every client. Add new fields instead, or start `/v2`.

In one sentence: an API is a contract, so use clear nouns, the right method and the right status code every time.

## Key points

- A request has a method, path, headers and body; a response has a status code, headers and body
- Paths are nouns, methods are verbs
- 400 bad input, 401 not logged in, 403 not allowed, 404 missing, 409 conflict
- GET, PUT and DELETE are idempotent, POST is not
- Always paginate lists and validate input on the server

## Explain it back

Explain how you would design the API for a library that lends books, with the paths, methods and status codes.

## Cards

Q: What is the difference between 401 and 403?
A: 401 means you are not logged in or your token is invalid. 403 means you are logged in but not allowed to do this.

Q: Which status code fits a successful POST that created something?
A: 201 Created, usually with a Location header pointing to the new item.

Q: What does idempotent mean?
A: Doing the request twice has the same effect as doing it once.

Q: Is POST idempotent?
A: No. Sending it twice can create two orders.

Q: Which status for "this email is already registered"?
A: 409 Conflict.

Q: Why paginate list endpoints?
A: Tables grow. Returning every row gets slow and can crash the client or server.

REST resource :: a noun in the URL, like /orders/12, acted on by HTTP methods

## Quiz

### A user asks to cancel an order that already shipped. Which status fits best?
- [ ] 400 Bad Request
- [ ] 404 Not Found
- [x] 409 Conflict
> The request is valid, but it clashes with the order's current state.

### Which path follows REST style?
- [ ] POST /createProduct
- [x] POST /products
- [ ] GET /products/delete/12
> The noun is in the path, the action is the method.

### Your endpoint fails because of a bug in your code. What should the client see?
- [ ] 200 with an error message in the body
- [ ] 400 Bad Request
- [x] 500 Internal Server Error, with no stack trace in the body
> 4xx means the client did something wrong. A bug is a 5xx, and stack traces leak details to attackers.

### Which method should replace a whole product record?
- [ ] POST
- [x] PUT
- [ ] GET

## Practice

1. Design the endpoints for a shopping cart: add an item, change a quantity, remove an item, see the cart. Give the path, method and success code for each.
   <details><summary>Solution</summary>GET /cart (200). POST /cart/items (201). PATCH /cart/items/{productId} with a new quantity (200). DELETE /cart/items/{productId} (204). Use 404 for an item not in the cart and 409 if the quantity is more than the stock.</details>

2. Run `curl -v https://example.com` and find the status code, one request header and one response header.
   <details><summary>Solution</summary>Lines starting with > are the request (like Host and User-Agent). Lines starting with < are the response, starting with HTTP/2 200 and headers like content-type.</details>
