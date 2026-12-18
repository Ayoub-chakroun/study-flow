---
id: dns-mail
title: DNS and e-mail
lang: en
minutes: 45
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

<figure class="fig">
<svg viewBox="0 0 340 450" role="img" aria-label="Resolving serveur1.isimm.tn step by step">
<rect class="f-a" x="1" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="34" y="29.7">Resolver</text>
<rect class="f-a" x="69" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="102" y="21.7">DNS</text>
<text class="f-xs" x="102" y="37.7">cache</text>
<rect class="f-a" x="137" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="170" y="21.7">Root</text>
<text class="f-xs" x="170" y="37.7">DNS</text>
<rect class="f-a" x="205" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="238" y="21.7">.tn</text>
<text class="f-xs" x="238" y="37.7">DNS</text>
<rect class="f-a" x="273" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="306" y="21.7">isimm.tn</text>
<text class="f-xs" x="306" y="37.7">DNS</text>
<path class="f-conn f-dash" d="M34,48 V448 M102,48 V448 M170,48 V448 M238,48 V448 M306,48 V448"/>
<text class="f-s f-ink f-halo" x="82" y="79.0">serveur1.isimm.tn ?</text>
<text class="f-s f-ink f-halo" x="82" y="96.0">(recursive)</text>
<path class="f-line" d="M34,108 L92.0,108"/>
<polygon class="f-head" points="100.0,108 89.0,102 89.0,114"/>
<text class="f-s f-ink f-halo" x="136" y="139.0">serveur1.isimm.tn ?</text>
<path class="f-line" d="M102,151 L160.0,151"/>
<polygon class="f-head" points="168.0,151 157.0,145 157.0,157"/>
<text class="f-s f-ink f-halo" x="136" y="182.0">I do not know, ask .tn</text>
<text class="f-s f-ink f-halo" x="136" y="199.0">(NS ip2)</text>
<path class="f-line f-dash" d="M170,211 L112.0,211"/>
<polygon class="f-head" points="104.0,211 115.0,205 115.0,217"/>
<text class="f-s f-ink f-halo" x="170" y="242.0">serveur1.isimm.tn ?</text>
<path class="f-line" d="M102,254 L228.0,254"/>
<polygon class="f-head" points="236.0,254 225.0,248 225.0,260"/>
<text class="f-s f-ink f-halo" x="170" y="285.0">ask isimm.tn (NS ip1)</text>
<path class="f-line f-dash" d="M238,297 L112.0,297"/>
<polygon class="f-head" points="104.0,297 115.0,291 115.0,303"/>
<text class="f-s f-ink f-halo" x="204" y="328.0">serveur1.isimm.tn ?</text>
<path class="f-line" d="M102,340 L296.0,340"/>
<polygon class="f-head" points="304.0,340 293.0,334 293.0,346"/>
<text class="f-s f-ink f-halo" x="204" y="371.0">A 41.0.0.1</text>
<path class="f-line f-dash" d="M306,383 L112.0,383"/>
<polygon class="f-head" points="104.0,383 115.0,377 115.0,389"/>
<text class="f-s f-ink f-halo" x="82" y="414.0">A 41.0.0.1 (cached)</text>
<path class="f-line f-dash" d="M102,426 L44.0,426"/>
<polygon class="f-head" points="36.0,426 47.0,420 47.0,432"/>
</svg>
</figure>

The final answer is cached by the DNS cache and then by the resolver. There are **13** root servers (one primary and 12 secondaries) so that one failure does not stop the Internet. A primary update in the zone file is copied automatically to the secondaries.

### What each server needs configured

- **Resolver**: the IP of a cache or forwarder. Only recursive requests.
- **Cache**: the IP of the root servers (13 of them).
- **Forwarder**: the IP of one or more caches or forwarders.
- **Secondary**: the IP of the primary.
- **Primary**: the domain name, the zone file and its records (type, name, IP, TTL).

### Why a resolver cannot point to a root server

A **root server** only answers **iterative** requests: it says "ask the `.tn` server" and stops. A resolver sends **recursive** requests: it wants the final IP. So a resolver must point to a cache or a forwarder, which then does the walk from the root.

<details><summary>Check yourself: which server needs the root servers' addresses configured?</summary>

The DNS cache. It starts every walk at a root server, so it must know their 13 addresses.

</details>

### Delegating a sub-domain

To **delegate** a sub-domain is to hand it to other servers. The `tn` server stops answering for `isimm.tn` and points to the servers that do. Delegation needs work on both sides.

On the parent server (the one for `tn`), add NS records naming the new servers, and their A records:

```
isimm.tn.      NS  ns1.isimm.tn.
isimm.tn.      NS  ns2.isimm.tn.
ns1.isimm.tn.  A   193.95.32.2
ns2.isimm.tn.  A   193.95.32.3
```

The two A records are called **glue records**. They are needed because the names `ns1.isimm.tn` and `ns2.isimm.tn` sit inside the zone they serve. Without them, nobody could find the servers' IPs.

On the new servers, one becomes **primary** and the other **secondary**:

- Primary (193.95.32.2): create the zone `isimm.tn`, its zone file, the same NS records and the A records of ns1 and ns2.
- Secondary (193.95.32.3): declare the zone `isimm.tn` as secondary, with the primary's IP. It copies the zone file over TCP.

```mermaid
flowchart TD
  T["tn server: NS and glue A for isimm.tn"] -->|delegates| P["ns1 193.95.32.2: primary of isimm.tn"]
  P -->|zone transfer over TCP| S["ns2 193.95.32.3: secondary of isimm.tn"]
```
<p class="caption">The parent only points the way. The zone file lives on the primary and is copied to the secondary.</p>

### Adding a name for a server

To make a web server reachable as `www.isimm.tn`, add one A record in the zone file of the primary of `isimm.tn`:

```
www.isimm.tn.  A  193.95.32.4
```

The secondary receives it by synchronisation. The parent `tn` changes nothing, because it only knows who manages `isimm.tn`.

A mail server needs an MX record for the domain, plus an A record for the server's name:

```
isimm.tn.       MX  10 mail.isimm.tn.
mail.isimm.tn.  A   193.95.32.7
```

The number 10 is the preference: with several MX records, the lowest number is tried first. The course only names MX, so this detail comes from the DNS standard.

<details><summary>Check yourself: after adding www on the primary, what must be done on the secondary?</summary>

Nothing by hand. The secondary copies the zone file from the primary, so the new record arrives on its own.

</details>

### Moving a server with little downtime (TTL)

Caches keep an answer for its **TTL**. If you change an IP while the TTL is 2 days, some clients keep the old IP for up to 2 days. The trick is to lower the TTL **before** the move.

1. Lower the TTL of the record to a small value, below the allowed downtime. For a limit of 2 hours, pick 1 hour.
2. Wait at least the **old** TTL (2 days), so every cache now holds the short TTL.
3. Change the IP on the primary. Keep the old server running during the switch.
4. Within the new TTL, every cache has the new IP. Downtime stays under the limit.
5. Put the TTL back to its normal value.

<details><summary>Check yourself: why wait the old TTL in step 2, and not the new one?</summary>

A cache that fetched the record just before step 1 keeps it with the old TTL. Only after the old TTL has passed are all copies short-lived.

</details>

### Sharing load with DNS (round robin)

With two copies of a site, add two A records for the same name:

```
www.isimm.tn.  A  193.95.32.5
www.isimm.tn.  A  193.95.32.6
```

The server returns both and rotates their order. Most clients take the first one, so different clients go to different servers. We call this **DNS round robin**.

The sharing is **not balanced**. A cache keeps one answer for the whole TTL, so all its clients go to the same server. A large provider's cache can send thousands of users to one machine. DNS also does not know if a server is busy or down.

### E-mail

- To send mail, the DNS **MX** record of the destination domain gives the mail server.
- **SMTP** sends mail. **POP3** and **IMAP** receive it.

### UDP or TCP for DNS

DNS uses **UDP** for most exchanges (fast, light) and **TCP** between primary and secondary servers (zone transfers need reliability). DHCP uses only UDP, because it needs broadcast.

### Worked example: a new school domain

**Task.** The zone `tn` is on 41.228.0.1. We delegate `ecole.tn` to 41.228.10.2 and 41.228.10.3. A web server on 41.228.10.20 must answer to `www.ecole.tn`. Its TTL is 1 day. Later the site moves to 41.228.10.21 with at most 30 minutes of downtime. Then a copy goes on 41.228.10.22.

**Step 1: types.** 41.228.0.1 is the primary of `tn`. 41.228.10.2 is the primary of `ecole.tn`, and 41.228.10.3 its secondary.

**Step 2: delegation.** On 41.228.0.1, add:

```
ecole.tn.      NS  ns1.ecole.tn.
ecole.tn.      NS  ns2.ecole.tn.
ns1.ecole.tn.  A   41.228.10.2
ns2.ecole.tn.  A   41.228.10.3
```

On 41.228.10.2, create the zone `ecole.tn` with the same NS and A records. On 41.228.10.3, declare `ecole.tn` as secondary with primary 41.228.10.2.

**Step 3: the web name.** On the primary 41.228.10.2, add `www.ecole.tn. A 41.228.10.20` with TTL 1 day. The secondary copies it.

**Step 4: the move.** At least 1 day before, lower the TTL of `www` to 15 minutes. After 1 day, change it to 41.228.10.21. Within 15 minutes every cache has the new IP. Then set the TTL back to 1 day.

**Step 5: the copy.** Add a second A record `www.ecole.tn. A 41.228.10.22`. The server rotates the two addresses, but caches make the sharing uneven.

**Check the result.** The parent holds only NS and glue records. Every host record sits on the primary of `ecole.tn`. The new TTL (15 minutes) is below the 30 minute limit.

### Common mistakes

- **Pointing a resolver to a root server.** A root only answers iteratively. Use a cache or forwarder.
- **Forgetting the glue records.** When the name servers' names are inside the delegated zone, the parent needs their A records.
- **Adding www on the parent.** Host records go in the zone file of the primary of the sub-domain.
- **Configuring the secondary's records by hand.** It copies them from the primary. It only needs the primary's IP.
- **Changing the IP first, then lowering the TTL.** Caches already hold the long TTL. Lower it first and wait the old TTL.
- **Saying round robin balances the load exactly.** Caches send all their clients to one address for the whole TTL.

### In one sentence

The parent points to a sub-domain with NS and glue records, the primary holds the zone file, and the TTL decides how long caches keep an answer.

## Learn (beginner)

### What you will be able to do

- Say what must be configured on a resolver, a cache, a forwarder, a primary and a secondary.
- Write the records that delegate a sub-domain.
- Add a name for a web or mail server.
- Plan a server move with little downtime, using the TTL.
- Explain DNS load sharing and why it is uneven.

### Step 1: names and numbers

Machines talk with IP addresses, like `193.95.32.4`. People prefer names, like `www.isimm.tn`. **DNS** (Domain Name System) is the phone book that turns a name into an IP.

The question "what IP has this name?" is called a **resolution**. The answer is a **record**. An **A record** says: this name has this IP.

```
www.isimm.tn.  A  193.95.32.4
```

Read it left to right: the name `www.isimm.tn`, record type A, IP `193.95.32.4`. The dot at the end means "full name, nothing to add".

<details><summary>Try it: what does `mail.isimm.tn. A 193.95.32.7` say?</summary>

The machine named `mail.isimm.tn` has the IP `193.95.32.7`. It is an A record, so name to IP.

</details>

### Step 2: the helpers on your side

Your computer has a small program, the **resolver**. It asks a DNS server for you and keeps the answers in a **cache**, a notebook of recent answers.

The resolver does not search alone. It sends a **recursive** request: "give me the final answer". It sends it to a **DNS cache** server. That server walks the hierarchy for you and keeps answers too. A **forwarder** is a server that never walks itself. It passes every request to another cache or forwarder.

| Who | What it needs configured |
| --- | --- |
| Resolver | The IP of a cache or forwarder |
| Cache | The IPs of the root servers |
| Forwarder | The IP of one or more caches or forwarders |

<details><summary>Try it: why does the cache need the root servers' IPs, but the resolver does not?</summary>

The cache starts every walk at a root server. The resolver never walks. It only asks the cache.

</details>

### Step 3: the hierarchy and its owners

No single server knows every name. The names form a tree: the **root** at the top, then `tn`, then `isimm.tn`. Each part of the tree is a **zone**, owned by its own servers.

- The **primary** server of a zone holds the official list, the **zone file**. You edit records there.
- The **secondary** keeps a copy. It copies the zone file from the primary over TCP. It answers if the primary is down.

A root server only answers **iteratively**: "I do not know, ask the `tn` server". That is why a resolver cannot point to a root. The resolver wants a final answer.

<details><summary>Try it: what does a secondary need configured?</summary>

Only the IP of its primary. It gets all the records by copying the zone file.

</details>

### Step 4: delegating a sub-domain

To **delegate** `isimm.tn` means: the `tn` server hands that part to other servers. Like a big company giving a department its own phone list.

On the `tn` server, write who is in charge, with **NS** records (name server), plus their IPs:

```
isimm.tn.      NS  ns1.isimm.tn.
isimm.tn.      NS  ns2.isimm.tn.
ns1.isimm.tn.  A   193.95.32.2
ns2.isimm.tn.  A   193.95.32.3
```

Lines 1 and 2: `isimm.tn` is managed by ns1 and ns2. Lines 3 and 4 give their IPs. These are **glue records**. Without them we would need ns1's IP to find ns1's IP, which is a loop.

Then on 193.95.32.2 create the zone as primary. On 193.95.32.3 declare it as secondary with the primary's IP.

<details><summary>Try it: in this delegation, what type is each server?</summary>

The `tn` server is the primary of `tn`. 193.95.32.2 is the primary of `isimm.tn`. 193.95.32.3 is its secondary.

</details>

### Step 5: adding a web or mail server

A new name always goes in the zone file of the **primary** of its own zone. For `www.isimm.tn`, that is the primary of `isimm.tn`:

```
www.isimm.tn.  A  193.95.32.4
```

The secondary gets it by copying. The `tn` server changes nothing, because it only knows who manages `isimm.tn`.

For mail, add an **MX** record (mail exchanger) that names the mail server, plus that server's A record:

```
isimm.tn.       MX  10 mail.isimm.tn.
mail.isimm.tn.  A   193.95.32.7
```

<details><summary>Try it: a student adds www on the tn server. Why is that wrong?</summary>

`tn` delegated `isimm.tn`, so it is no longer the authority for names inside it. The record belongs on the primary of `isimm.tn`.

</details>

### Step 6: the TTL and moving a server

Each answer carries a **TTL** (time to live): how long caches may keep it. With a TTL of 2 days, a cache keeps an old IP for up to 2 days.

So to move a server with little downtime:

1. Lower the TTL first, below the allowed downtime.
2. Wait the old TTL, so all caches hold the short one.
3. Change the IP on the primary.
4. Raise the TTL again after the move.

<details><summary>Try it: the TTL is 3 days and downtime must stay under 1 hour. When do you lower the TTL, and to what?</summary>

At least 3 days before the move, to a value under 1 hour, for example 30 minutes.

</details>

### Step 7: sharing visits between two servers

Give one name two A records, one per server. The DNS server returns both and changes their order each time. Different clients then go to different servers. This is **round robin**.

It is not a fair split. A cache keeps one answer for its whole TTL, so all its clients go to the same server. And DNS does not know if a server is overloaded or down.

<details><summary>Try it: why can one server get far more visits than the other?</summary>

A big provider's cache gave one order to thousands of users and keeps it for the whole TTL. They all go to the same server.

</details>

### Exam recipe: what to configure on each server

1. Resolver: IP of a cache or forwarder.
2. Cache: IPs of the root servers.
3. Forwarder: IP of one or more caches or forwarders.
4. Primary: domain name, zone file, records (type, name, IP, TTL).
5. Secondary: IP of the primary.

### Exam recipe: delegation

1. Name the type of each server (parent primary, child primary, child secondary).
2. On the parent: two NS records for the sub-domain, plus glue A records.
3. On the child primary: create the zone, its NS and A records.
4. On the child secondary: declare the zone as secondary, with the primary's IP.

### Exam recipe: moving a server under a downtime limit

1. Pick a new TTL below the limit.
2. Lower the TTL at least one old TTL before the move.
3. Change the A record on the primary. Keep the old server on during the switch.
4. Downtime is at most the new TTL. Restore the TTL afterwards.

### Exam-style exercise, solved slowly

**Exercise.** The zone `tn` is on 197.0.0.1. We delegate `club.tn` to 197.0.5.1 and 197.0.5.2. A web server on 197.0.5.10 must be `www.club.tn`. Its TTL is 12 hours. Later it moves to 197.0.5.11 with at most 1 hour of downtime.

1. Give the type of each server.
2. Detail the delegation.
3. What do you configure for `www.club.tn`?
4. Detail the move.

**1. Types.** 197.0.0.1 holds `tn`, so it is the primary of `tn`. Of the two new servers, we choose 197.0.5.1 as primary of `club.tn` and 197.0.5.2 as its secondary.

**2. Delegation.** On 197.0.0.1 we add the NS records and the glue records:

```
club.tn.      NS  ns1.club.tn.
club.tn.      NS  ns2.club.tn.
ns1.club.tn.  A   197.0.5.1
ns2.club.tn.  A   197.0.5.2
```

On 197.0.5.1 we create the zone `club.tn`, with the same NS and A records. On 197.0.5.2 we declare `club.tn` as secondary, with primary 197.0.5.1.

The same delegation as a picture. Use Next to add one piece at a time.

```graph
T server at 1.5 0 "tn · 197.0.0.1"
P server at 0 1.4 "ns1 · 197.0.5.1"
S server at 3 1.4 "ns2 · 197.0.5.2"
W server at 0 2.8 "www · 197.0.5.10"
T -> P
T -> S
P -> S
P - W
step: The parent `tn` on 197.0.0.1 knows nothing about `club.tn` yet.
focus T
dim P S W T-P T-S P-S P-W
step: **Delegation.** The parent gets two NS records and two glue A records. They point to ns1 and ns2, and nothing else.
plain P S
seen T-P T-S
note T NS + glue only
step: **Primary and secondary.** ns1 holds the zone `club.tn`. ns2 copies it from ns1 by zone transfer.
good P-S
note P primary
note S secondary
step: **The web name.** `www A 197.0.5.10` goes on the primary ns1. The secondary copies it, and the parent changes nothing.
plain W
good P-W
done P
```

**3. The web name.** On the primary 197.0.5.1 we add `www.club.tn. A 197.0.5.10`, TTL 12 hours. The secondary copies it. The `tn` server changes nothing.

**4. The move.** The limit is 1 hour, so we pick a new TTL of 30 minutes. At least 12 hours before the move, we set the TTL of `www` to 30 minutes. After 12 hours, every cache holds the 30 minute TTL.

We then change the record to 197.0.5.11 and keep the old server running. Within 30 minutes all caches have the new IP. Finally we put the TTL back to 12 hours.

**Check.** The parent holds only NS and glue. The host record is on the child primary. The downtime is at most 30 minutes, under the 1 hour limit.

### Remember this

- Resolver to cache or forwarder (recursive). Cache to root (iterative).
- Delegation: NS plus glue A records on the parent.
- Host records go on the primary of their own zone. The secondary copies them.
- Lower the TTL before a move, and wait the old TTL.
- Round robin = several A records for one name. Never exactly balanced.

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
- Delegation: NS and glue A records on the parent, zone on the child primary, primary's IP on the secondary.
- To move a server, lower the TTL first and wait the old TTL. Round robin shares load, but unevenly.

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

Q: Can a resolver point directly to a root server?
A: No. A root only answers iterative requests, and the resolver needs a recursive answer from a cache or forwarder.

Q: What does the parent server need to delegate a sub-domain?
A: NS records naming the sub-domain's servers, and their A records (glue records).

Q: What is a glue record?
A: The A record of a name server whose name is inside the zone it serves, stored on the parent.

Q: Where do you add the A record of www.isimm.tn?
A: In the zone file of the primary of isimm.tn. The secondary copies it.

Q: How do you move a server with little downtime?
A: Lower the TTL first, wait the old TTL, change the IP, then restore the TTL.

Q: What is DNS round robin?
A: Several A records for one name, returned in rotating order, so clients spread over several servers.

Q: Why is DNS round robin not balanced?
A: Caches keep one answer for the whole TTL, and DNS does not know a server's load or state.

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

### Where do the glue records of isimm.tn go?
- [ ] On the secondary of isimm.tn
- [x] On the parent tn server
- [ ] On the resolver
> The parent needs the IPs of the name servers it points to.

### TTL is 2 days and downtime must stay under 2 hours. When do you lower the TTL?
- [ ] Right after changing the IP
- [ ] 2 hours before the move
- [x] At least 2 days before the move
> Caches may hold the old record for the old TTL.

### Two A records for www, one per server. What is this?
- [x] DNS round robin
- [ ] A zone transfer
- [ ] A delegation
> The server rotates the order of the answers.

## Practice

1. Describe the steps to resolve `serveur1.isimm.tn` when nothing is cached.
   <details><summary>Solution</summary>

   The resolver asks the DNS cache (recursive). The cache asks a root server, which refers it to the `.tn` server. The `.tn` server refers it to the `isimm.tn` server. That server returns the A record. The cache stores it and returns it to the resolver, which also stores it.

   </details>

2. Why should a DNS secondary exist?
   <details><summary>Solution</summary>

   For fault tolerance. It holds a copy of the zone file from the primary and answers if the primary is down. Updates only need to be made on the primary.

   </details>

3. The zone `tn` is on 193.95.0.1. We delegate `labo.tn` to 193.95.9.1 (primary) and 193.95.9.2 (secondary). List the records on each server, then add a mail server on 193.95.9.20 for the domain.
   <details><summary>Solution</summary>

   On 193.95.0.1: `labo.tn NS ns1.labo.tn`, `labo.tn NS ns2.labo.tn`, `ns1.labo.tn A 193.95.9.1`, `ns2.labo.tn A 193.95.9.2`.

   On 193.95.9.1: the zone `labo.tn` with the same NS and A records. On 193.95.9.2: the zone `labo.tn` as secondary, with primary 193.95.9.1.

   For mail, on the primary 193.95.9.1: `labo.tn MX 10 mail.labo.tn` and `mail.labo.tn A 193.95.9.20`. The secondary copies them.

   </details>

4. A site's TTL is 1 day. It must move with at most 10 minutes of downtime. Give the plan.
   <details><summary>Solution</summary>

   At least 1 day before, lower the TTL to under 10 minutes, for example 5 minutes. After 1 day, change the A record on the primary and keep the old server on. Within 5 minutes every cache has the new IP. Then set the TTL back to 1 day.

   </details>
