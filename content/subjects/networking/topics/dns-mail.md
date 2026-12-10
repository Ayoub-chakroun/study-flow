---
id: dns-mail
title: DNS and e-mail
lang: en
minutes: 30
tags: [network, dns, mail]
prereqs: [transport-dhcp]
---

## Learn

### Why DNS

To reach a web server, a client needs the server's IP, the port and the protocol. Three simplifications make this easy:

1. Each protocol has a **default port** (HTTP is 80), so the port can be dropped.
2. The URL becomes `http://name`.
3. A **name** replaces the IP address, but then we need a **resolution**: name to IP.

### Resolver, cache and servers

The **resolver** is a part of the operating system. The client application gives it a name, and it contacts a DNS server. The resolver keeps answers in a **cache**, so the next request for the same name is immediate. This lowers the load on the DNS server, makes communication faster, and keeps applications simple.

The client learns the DNS server address by **DHCP** (in the ACK) or by manual configuration.

The whole Internet cannot fit in one database, so DNS is a **distributed** hierarchy. A domain has sub-domains (`serveur1.isimm.tn`), each zone managed by a DNS server, with the **root** at the top.

### Types of DNS server

| Type | Role |
| --- | --- |
| Cache | Stores answers temporarily. Speeds up later requests |
| Forwarder | Does not resolve itself. It forwards requests to another cache or forwarder |
| Primary | Authority for a domain. Holds the official database, the **zone file** |
| Secondary | A copy of the primary. It synchronises over TCP. It takes over if the primary fails |

### Records and TTL

| Record | Role |
| --- | --- |
| A | Domain name to IP address |
| NS | Name server of the domain (who is authoritative) |
| MX | Mail server of the domain |

Each answer is cached for its **TTL** (time to live), for example 2 days. NS answers should not be cached for too long, otherwise a changed server address makes the zone unreachable.

### Resolving `serveur1.isimm.tn`

Query types: **recursive** (client wants the final answer, used by the resolver) and **iterative** (the server answers partly and refers you to another DNS).

```mermaid
sequenceDiagram
  participant R as Resolver
  participant C as DNS cache
  participant Root as Root DNS
  participant TN as .tn DNS
  participant I as isimm.tn DNS
  R->>C: serveur1.isimm.tn ? (recursive)
  C->>Root: serveur1.isimm.tn ?
  Root-->>C: I do not know, ask .tn (NS ip2)
  C->>TN: serveur1.isimm.tn ?
  TN-->>C: ask isimm.tn (NS ip1)
  C->>I: serveur1.isimm.tn ?
  I-->>C: A 41.0.0.1
  C-->>R: A 41.0.0.1 (cached)
```

The final answer is cached by the DNS cache and then by the resolver. There are **13** root servers (one primary and 12 secondaries) so that one failure does not stop the Internet. A primary update in the zone file is copied automatically to the secondaries.

### What each server needs configured

- **Resolver**: the IP of a cache or forwarder. Only recursive requests.
- **Cache**: the IP of the root servers (13 of them).
- **Forwarder**: the IP of one or more caches or forwarders.
- **Secondary**: the IP of the primary.
- **Primary**: the domain name, the zone file and its records (type, name, IP, TTL).

### E-mail

- To send mail, the DNS **MX** record of the destination domain gives the mail server.
- **SMTP** sends mail. **POP3** and **IMAP** receive it.

### UDP or TCP for DNS

DNS uses **UDP** for most exchanges (fast, light) and **TCP** between primary and secondary servers (zone transfers need reliability). DHCP uses only UDP, because it needs broadcast.

## Learn (beginner)

### The phone book

You do not remember phone numbers, you remember names. DNS is the phone book of the Internet: you give a name (`www.isimm.tn`) and get a number (the IP).

### Why a helper, the resolver?

Imagine asking the phone company every time you want your friend's number. Slow. Instead you keep a **notebook** (cache) with numbers you already looked up. The resolver is that notebook inside your computer. Ask once, reuse many times.

### No single phone book

The Internet phone book is too big for one person. So it is cut into parts. Think of directories with folders:

- The **root** knows who handles `.tn`.
- `.tn` knows who handles `isimm.tn`.
- `isimm.tn` knows the address of `serveur1`.

You follow the chain: ask root, ask .tn, ask isimm.tn. Each one points to the next. The helper does the walking for you and writes the result in the notebook.

### Who is who

- **Primary** is the owner of the real book.
- **Secondary** is a photocopy kept up to date. If the owner is away, the copy answers.
- **Cache** is a clerk who remembers recent answers.
- **Forwarder** is a clerk who always says "ask my colleague".

### Records

- **A**: name to address.
- **NS**: who is in charge of this part.
- **MX**: where to send the mail.

### Check yourself

What is the resolver?

<details><summary>Answer</summary>

Part of the operating system that asks DNS servers for names, and caches the answers.

</details>

### In one sentence

DNS turns names into IP addresses through a hierarchy of servers, with caches everywhere, and its MX record also tells where to deliver e-mail.

## Key points

- DNS: distributed system, name to IP (or domain to mail server).
- Resolver (in the OS) keeps a cache and asks a DNS cache or forwarder.
- Server types: cache, forwarder, primary, secondary.
- Records: A, NS, MX. TTL controls cache duration.
- Recursive request (resolver) versus iterative (server to server).
- 13 root servers for fault tolerance.
- Secondary copies the zone file from the primary over TCP.
- DNS uses UDP and TCP. DHCP uses only UDP.
- SMTP sends mail. POP3 and IMAP receive it.

## Cards

Q: What does DNS do?
A: It maps domain names to IP addresses (and a domain to its mail server).

Q: What is the resolver?
A: Part of the operating system that asks DNS servers for names, and caches the answers.

Q: Why use a resolver in the middle?
A: It resolves once and caches, so less load on DNS, faster communication and simpler applications.

Q: What is a DNS forwarder?
A: A server that does not resolve itself but forwards requests to another DNS.

Q: What is a primary DNS server?
A: The authority for a domain, with the official database called the zone file.

Q: What does a secondary DNS do?
A: It keeps a copy of the primary's data, synchronised over TCP, and takes over on failure.

Q: A, NS and MX records?
A: A: name to IP. NS: authoritative name server. MX: mail server.

Q: What is TTL in DNS?
A: How long an answer may stay in a cache.

Q: Recursive versus iterative query?
A: Recursive asks for the final answer. Iterative returns a partial answer pointing to another server.

Q: Why 13 root servers?
A: Fault tolerance: one failure must not stop resolution for the whole Internet.

Q: Which transport does DNS use?
A: UDP mostly, and TCP between primary and secondary.

Q: Mail protocols?
A: SMTP to send. POP3 or IMAP to receive.

Q: What does a DNS cache server need configured?
A: The IP addresses of the root DNS servers.

## Quiz

### Which record gives the mail server of a domain?
- [ ] A
- [ ] NS
- [x] MX
> MX is for mail.

### Which server holds the zone file?
- [ ] Cache
- [x] Primary
- [ ] Forwarder
> The primary is authoritative.

### What do the resolver and the DNS cache use between them?
- [x] A recursive request
- [ ] An iterative request
- [ ] A broadcast
> The resolver wants the final answer.

### Which protocols receive mail?
- [ ] SMTP
- [x] POP3 and IMAP
- [ ] DNS
> SMTP is for sending.

### Between primary and secondary DNS, which transport is used?
- [ ] UDP
- [x] TCP
> The zone transfer needs reliability.

## Practice

1. Describe the steps to resolve `serveur1.isimm.tn` when nothing is cached.
   <details><summary>Solution</summary>

   The resolver asks the DNS cache (recursive). The cache asks a root server, which refers it to the `.tn` server. The `.tn` server refers it to the `isimm.tn` server. That server returns the A record. The cache stores it and returns it to the resolver, which also stores it.

   </details>

2. Why should a DNS secondary exist?
   <details><summary>Solution</summary>

   For fault tolerance. It holds a copy of the zone file from the primary and answers if the primary is down. Updates only need to be made on the primary.

   </details>
