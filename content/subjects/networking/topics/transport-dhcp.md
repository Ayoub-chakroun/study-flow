---
id: transport-dhcp
title: Transport layer, UDP and DHCP
lang: en
minutes: 45
tags: [network, transport, udp, dhcp]
prereqs: [routing-nat]
---

## Learn

### Why a transport layer

The network layer only delivers packets to the right **machine**. A machine runs many applications. The **transport layer** delivers to the right **application**, with **port numbers**: the source port identifies the sending application and the destination port the receiving one.

It uses two protocols: **TCP** (reliable, connected, with error control and flow control) and **UDP** (unreliable, connectionless, fast).

Example for a web page:

- HTTP (application layer) defines how the page is requested.
- TCP (transport) cuts the file into numbered segments, checks errors and guarantees the order.
- IP (network) routes the segments.

Other layers: the **presentation** layer converts formats and encodings (ASCII and Unicode). The **session** layer manages sessions, for example FTP upload or download, each operation tied to its own session.

### UDP

UDP is unreliable, connectionless and light. A UDP segment is the **data** plus an 8 byte header with four fields of 2 bytes:

| Field | Role |
| --- | --- |
| Source port | Sending application |
| Destination port | Receiving application |
| Length | Header plus data |
| Checksum | Simple error check |

UDP has two limits: no **reliability** and no **ordering**. With ECMP, two segments can take paths of equal cost, and the second may arrive first. When reliability and order matter (web, mail) we use TCP.

### Network services

A network service (daemon) is an application that runs permanently in the background: DHCP, DNS, web, FTP servers. Client and server on different machines communicate through an **application protocol**.

### DHCP

The IP layer needs four things: **IP address, mask, default gateway, DNS**. **DHCP** (Dynamic Host Configuration Protocol) gives them automatically. It is client/server and uses only **UDP**: the client port is always **68** and the server port is **67**.

DHCP uses four messages, **DORA**:

| Step | Direction | Content |
| --- | --- | --- |
| **D**iscover | client to all | Client has no IP: source IP `0.0.0.0`, destination `255.255.255.255`, destination MAC `FF:FF:FF:FF:FF:FF`, UDP 68 to 67 |
| **O**ffer | server to client | Proposed IP, mask, gateway, DNS, server ID. The client is recognised by its MAC in the fixed part of the message |
| **R**equest | client to all | The client accepts one offer, and tells the other servers by broadcast that it refuses theirs |
| **A**cknowledge | server to client | The client may now use the IP |

If the server sees a problem (IP already used), the client sends a **Decline**. Several DHCP servers can coexist on one network, but each must have a **different pool** of addresses, otherwise there are address conflicts.

DHCP uses only UDP because its messages must be **broadcast**, and TCP works only in unicast.

<figure class="fig">
<svg viewBox="0 0 340 363" role="img" aria-label="DHCP exchange: DISCOVER, OFFER, REQUEST, ACK">
<rect class="f-a" x="3" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="85" y="21.7">Client</text>
<text class="f-xs" x="85" y="37.7">(no IP)</text>
<rect class="f-a" x="173" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="255" y="29.7">DHCP server</text>
<path class="f-conn f-dash" d="M85,48 V361 M255,48 V361"/>
<text class="f-s f-ink f-halo" x="170" y="79.0">DISCOVER</text>
<text class="f-s f-ink f-halo" x="170" y="96.0">broadcast, 0.0.0.0 to</text>
<text class="f-s f-ink f-halo" x="170" y="113.0">255.255.255.255</text>
<path class="f-line" d="M85,125 L245.0,125"/>
<polygon class="f-head" points="253.0,125 242.0,119 242.0,131"/>
<text class="f-s f-ink f-halo" x="170" y="156.0">OFFER</text>
<text class="f-s f-ink f-halo" x="170" y="173.0">IP, mask, gateway, DNS</text>
<path class="f-line" d="M255,185 L95.0,185"/>
<polygon class="f-head" points="87.0,185 98.0,179 98.0,191"/>
<text class="f-s f-ink f-halo" x="170" y="216.0">REQUEST</text>
<text class="f-s f-ink f-halo" x="170" y="233.0">broadcast, accepts one</text>
<text class="f-s f-ink f-halo" x="170" y="250.0">offer</text>
<path class="f-line" d="M85,262 L245.0,262"/>
<polygon class="f-head" points="253.0,262 242.0,256 242.0,268"/>
<text class="f-s f-ink f-halo" x="170" y="293.0">ACK</text>
<text class="f-s f-ink f-halo" x="170" y="310.0">the client may use the</text>
<text class="f-s f-ink f-halo" x="170" y="327.0">IP</text>
<path class="f-line" d="M255,339 L95.0,339"/>
<polygon class="f-head" points="87.0,339 98.0,333 98.0,345"/>
</svg>
</figure>

### Lease and renewal

The address is only **lent**, for a lease time, for example 8 hours.

- **T1, renewal (4 h)**: halfway, the client sends a DHCP Request in unicast to its server. If it answers ACK the lease restarts for 8 h.
- **T2, rebinding (3 h)**: if the server did not answer, the client keeps trying.
- **Expiry (1 h)**: the server is considered down. The client sends a new Discover to find another server before the 8 hours end.

### What to configure on the server and on the client

Exams often start with this question. The **server** needs everything it will hand out:

- the **pool**: the range of addresses it may lend;
- the subnet **mask**;
- the **default gateway** (the router of the LAN);
- the **DNS server** address;
- the **lease** duration.

Addresses already used by fixed machines, like the gateway and the servers, must stay out of the pool.

The **client** needs almost nothing. It is only set to "obtain an address automatically". It receives IP, mask, gateway and DNS from the server.

<details><summary>Check yourself: why must the gateway's address stay out of the pool?</summary>

The gateway already uses it. If the server lent it to a PC, two machines would have the same IP, which is a conflict.

</details>

### Broadcast or unicast: which message, when

A message is **broadcast** when it goes to every machine of the LAN, and **unicast** when it goes to one known machine. The rule is simple: broadcast when the client has no IP or does not know which server to talk to.

| Message | Sent | Why |
| --- | --- | --- |
| Discover | Broadcast | The client has no IP and does not know any server |
| Offer | To the client | The server answers the machine that asked, recognised by its MAC |
| Request, first lease | Broadcast | To tell every server which offer was taken, so the others free their addresses |
| Ack | To the client | Confirms the lease |
| Request at T1 (renewal) | Unicast | The client has an IP and knows its server |
| Request at T2 (rebinding) | Broadcast | The usual server is silent, so any server may answer |

The course says only that the client "keeps trying" at T2. The broadcast at T2 comes from the DHCP standard (RFC 2131).

<details><summary>Check yourself: a client renews its lease halfway through. Broadcast or unicast? Why?</summary>

Unicast. The client already has an IP and knows the server that lent it, so it asks that server directly.

</details>

### Lease timeline

The times follow fixed fractions of the lease. **T1** comes at half of the lease, and **T2** at 87.5 %. The course example with 8 hours matches: renewal at 4 h, rebinding at 7 h (after 3 more hours), expiry at 8 h.

```mermaid
flowchart LR
  A["0 h: Ack, lease starts"] --> B["4 h: T1, unicast Request"]
  B --> C["7 h: T2, broadcast Request"]
  C --> D["8 h: expiry, new Discover"]
```
<p class="caption">An 8 hour lease. Each ACK restarts the clock at 0.</p>

### Two DHCP servers in one LAN

Two servers can share a LAN, for example so that one keeps working if the other fails. Their pools must **not overlap**. Otherwise both could lend the same IP to two machines.

Example for `192.168.10.0/24`: server 1 lends 192.168.10.10 to 192.168.10.129, server 2 lends 192.168.10.130 to 192.168.10.249. Each pool has 120 addresses.

<details><summary>Check yourself: why does the client's broadcast Request help when two servers both made an offer?</summary>

Both servers hear which offer was taken. The server whose offer was refused frees the address it had set aside.

</details>

### Worked example: a LAN with two DHCP servers

**Task.** The LAN `192.168.10.0/24` has its gateway on 192.168.10.1 and its DNS on 192.168.10.2. Two DHCP servers sit on 192.168.10.3 and 192.168.10.4. The lease is 6 hours. Configure them, then describe a PC's first lease and its renewal.

**Step 1: server settings.** Both servers get mask 255.255.255.0, gateway 192.168.10.1, DNS 192.168.10.2 and a 6 hour lease.

**Step 2: pools.** The pools must not overlap and must skip .1 to .4. Server 1: 192.168.10.10 to 192.168.10.129. Server 2: 192.168.10.130 to 192.168.10.249.

**Step 3: client setting.** The PC is set to obtain its address automatically. Nothing else.

**Step 4: first lease.** The PC broadcasts a Discover: source `0.0.0.0`, destination `255.255.255.255`, UDP 68 to 67. Both servers send an Offer. The PC broadcasts a Request naming server 1's offer. Server 2 frees its address. Server 1 sends the Ack.

**Step 5: renewal.** T1 is half of 6 h, so at 3 h the PC sends a unicast Request to 192.168.10.3. If it gets no answer, at T2 (87.5 % of 6 h, so 5 h 15 min) it broadcasts a Request. If the lease ends with no answer, it starts again with a Discover.

**Check the result.** No address is in both pools. The fixed machines .1 to .4 are outside the pools. Only the renewal at T1 is unicast.

### Common mistakes

- **Configuring IP, mask and gateway on the client.** A DHCP client is only set to "automatic". The settings live on the server.
- **Overlapping pools.** Two servers in one LAN need separate ranges.
- **Saying every Request is broadcast.** The first Request is broadcast. The renewal at T1 is unicast.
- **Saying DHCP uses TCP.** TCP needs a known peer and unicast. DHCP starts with broadcasts, so it uses UDP, ports 68 and 67.
- **Leaving the gateway in the pool.** Fixed addresses must be excluded.

### In one sentence

The DHCP server holds all the settings, and the client broadcasts until it has an IP and a known server, then renews in unicast at half the lease.

## Learn (beginner)

### What you will be able to do

- List what to configure on a DHCP server and on a DHCP client.
- Explain why DHCP uses UDP.
- Say when a DHCP message is broadcast and when it is unicast.
- Set up two DHCP servers in one LAN without conflicts.
- Give the renewal times for a lease.

### Step 1: the four settings a machine needs

To talk on a network, a machine needs four things:

| Setting | Meaning | Example |
| --- | --- | --- |
| IP address | Its own number on the network | 192.168.10.25 |
| Mask | Which addresses are on the same LAN | 255.255.255.0 |
| Default gateway | The router used to leave the LAN | 192.168.10.1 |
| DNS server | Who turns names into IPs | 192.168.10.2 |

Typing them by hand on 200 PCs is slow and error-prone. **DHCP** (Dynamic Host Configuration Protocol) hands them out automatically.

<details><summary>Try it: a PC has a correct IP and mask but no gateway. What can it reach?</summary>

Only machines on its own LAN. Without a gateway it does not know which router leads outside.

</details>

### Step 2: who is configured, the server or the client?

The **DHCP server** is a program that lends settings. It holds everything: the **pool** (range of addresses to lend), the mask, the gateway, the DNS and the **lease** (how long a loan lasts). Fixed addresses, like the gateway's, are kept out of the pool.

The **DHCP client** is the PC. It is only set to "obtain an address automatically". Like a hotel guest: the reception has the keys, the guest only asks.

<details><summary>Try it: what do you configure on a DHCP client?</summary>

Only "obtain an address automatically". It receives IP, mask, gateway and DNS from the server.

</details>

### Step 3: shouting or speaking to one person

A **broadcast** goes to every machine of the LAN, like shouting in the lobby. Its IP is `255.255.255.255` and its MAC `FF:FF:FF:FF:FF:FF`. A **unicast** goes to one machine, like a private call.

At the start the PC has no IP (it uses `0.0.0.0`) and does not know where the server is. So it can only shout.

<details><summary>Try it: why can't a new PC send a unicast to the DHCP server?</summary>

It does not know the server's address, and it has no IP of its own yet.

</details>

### Step 4: why UDP and not TCP

**TCP** opens a connection between two known machines before sending data. That needs unicast. **UDP** just sends, with no connection.

DHCP must start with broadcasts, so TCP cannot work. DHCP uses UDP: the client uses port **68** and the server port **67**.

<details><summary>Try it: give the ports of a DHCP Discover.</summary>

Source port 68 (client), destination port 67 (server), over UDP.

</details>

### Step 5: DORA, the four messages

| Message | Sent | Meaning |
| --- | --- | --- |
| Discover | Broadcast | "Is there a DHCP server?" |
| Offer | To the client | "You can have 192.168.10.25" |
| Request | Broadcast | "I take the offer of server 1" |
| Ack | To the client | "Confirmed, it is yours" |

The Request is broadcast on purpose. If two servers made an offer, both hear which one was taken. The other frees its address.

<details><summary>Try it: why isn't the first Request sent only to the chosen server?</summary>

The other servers must learn that their offer was refused, so they can free the address they set aside.

</details>

### Step 6: the lease and its renewal

The address is lent, not given. With an 8 hour lease:

- At **half** the lease (T1, 4 h), the PC asks its server to extend. It sends a **unicast** Request, because it now has an IP and knows the server.
- If the server is silent, at **87.5 %** (T2, 7 h) it asks any server, by **broadcast**.
- If the lease ends, it starts again with a Discover.

<details><summary>Try it: a lease lasts 2 hours. When is T1 and when is T2?</summary>

T1 at 1 hour (half). T2 at 1 h 45 min (87.5 % of 120 minutes is 105 minutes).

</details>

### Step 7: two servers in one LAN

Two servers can work in the same LAN, for example as a backup. Each must lend from its own range, with **no overlap**. Otherwise both may lend the same IP to two PCs: a conflict.

<details><summary>Try it: server 1 lends .10 to .150, server 2 lends .100 to .200. What is wrong?</summary>

The ranges overlap from .100 to .150. Two PCs could get the same address.

</details>

### Exam recipe: settings questions

1. Server: pool, mask, gateway, DNS, lease. Exclude fixed addresses.
2. Client: only "obtain automatically".
3. Two servers: same mask, gateway and DNS, but separate pools.

### Exam recipe: broadcast or unicast

1. Does the client have no IP, or no known server? Broadcast.
2. Is it the first Request after the offers? Broadcast, to tell the other servers.
3. Is it the renewal at T1? Unicast, to the server that lent the address.
4. Is it the rebinding at T2? Broadcast, to any server.

### Exam recipe: "why UDP?"

1. The first messages are broadcast.
2. TCP needs a connection with one known machine, so unicast.
3. So DHCP uses UDP, client port 68, server port 67.

### Exam-style exercise, solved slowly

**Exercise.** A LAN `172.20.0.0/24` has its gateway on 172.20.0.1 and DNS on 172.20.0.2. Two DHCP servers sit on 172.20.0.3 and 172.20.0.4. The lease is 4 hours.

1. What do you configure on each server?
2. What do you configure on a client?
3. Why does DHCP use UDP?
4. Can the two servers work together? How?
5. When is the Request broadcast, and when unicast?

**1. Servers.** Both get mask 255.255.255.0, gateway 172.20.0.1, DNS 172.20.0.2 and a 4 hour lease. Each gets its own pool.

**2. Client.** Only "obtain an address automatically".

**3. UDP.** The Discover and the first Request are broadcast, because the client has no IP and does not know the server. TCP only works between two known machines in unicast. So DHCP uses UDP, ports 68 and 67.

**4. Two servers.** Yes, with pools that do not overlap and that skip .1 to .4. For example 172.20.0.10 to 172.20.0.129 on the first, and 172.20.0.130 to 172.20.0.249 on the second.

Follow the four DORA messages and the renewal with Next. Dark links carry a broadcast, green is a unicast.

```graph
C pc at 0 0.8 "client"
SW switch at 1.6 0.8
S3 server at 3.2 0 "172.20.0.3"
S4 server at 3.2 1.6 "172.20.0.4"
C - SW
SW - S3
SW - S4
step: The client starts with no IP address. Each server has its own pool.
note C no IP
note S3 .10 to .129
note S4 .130 to .249
step: **Discover**, broadcast: the client does not know any server, and it has no address to answer to.
focus C
seen C-SW SW-S3 SW-S4
step: **Offer**: both servers answer, each with an address from its own pool.
plain C C-SW SW-S3 SW-S4
note S3 offers .10
note S4 offers .130
step: **Request**, broadcast again: "I take .10 from 172.20.0.3". The broadcast also tells 172.20.0.4 to keep .130 for someone else.
focus C
seen C-SW SW-S3 SW-S4
step: **Ack** from 172.20.0.3. The client now has .10 for 4 hours.
plain C C-SW SW-S3 SW-S4
note C 172.20.0.10
note S4 .130 kept
done S3
step: **Renewal** at T1 = 2 hours: the client has an IP and knows its server, so this Request is **unicast** to 172.20.0.3 only.
good C-SW SW-S3
```

**5. Request.** It is broadcast right after the offers, to tell every server which offer was taken. It is unicast at renewal, at T1 = 2 hours, because the client has an IP and knows its server.

**Check.** The pools share no address. Each answer gives the reason, not only the fact.

### Remember this

- Server: pool, mask, gateway, DNS, lease. Client: "automatic".
- DORA: Discover, Offer, Request, Ack.
- Broadcast when there is no IP or no known server. Unicast renewal at T1.
- UDP because of broadcast. Client 68, server 67.
- Two servers: separate pools.
- T1 = half the lease, T2 = 87.5 %.

## Key points

- Transport layer: end to end between applications, with ports.
- TCP reliable, UDP not.
- UDP header: 8 bytes, 4 fields: source port, destination port, length, checksum.
- UDP limits: no reliability, no ordering.
- DHCP gives IP, mask, gateway, DNS.
- DORA: Discover, Offer, Request, Acknowledge.
- Client port 68, server port 67, UDP only (broadcast).
- Lease 8 h: renewal at 4 h, then rebinding, then new discover.
- Several DHCP servers need different pools.
- Server holds pool, mask, gateway, DNS and lease. Client is only set to "automatic".
- First Request is broadcast. Renewal at T1 is unicast. Rebinding at T2 is broadcast.

## Cards

Q: Why is the transport layer needed?
A: The network layer reaches the right machine. The transport layer reaches the right application, using port numbers.

Q: TCP versus UDP?
A: TCP is reliable and connected with error and flow control. UDP is unreliable, connectionless and fast.

Q: Fields of the UDP header?
A: Source port, destination port, length and checksum, 2 bytes each (8 bytes total).

Q: Two limits of UDP?
A: No reliability and no ordering of segments.

Q: What does DHCP give a client?
A: IP address, subnet mask, default gateway and DNS server.

Q: What does DORA stand for?
A: Discover, Offer, Request, Acknowledge.

Q: DHCP ports?
A: Client 68, server 67, over UDP.

Q: Why does DHCP use UDP and not TCP?
A: Its messages are broadcast, and TCP only works in unicast.

Q: Addresses of a DHCP Discover?
A: Source IP 0.0.0.0, destination IP 255.255.255.255, destination MAC FF:FF:FF:FF:FF:FF.

Q: Why is the DHCP Request broadcast?
A: To tell the other servers that their offers are refused, so they can free those addresses.

Q: Lease renewal times in the course example?
A: Lease 8 h. Renewal at 4 h (unicast request), then rebinding for 3 h, then a new Discover in the last hour.

Q: Two DHCP servers in one network?
A: Allowed only with different address pools, otherwise address conflicts.

Q: What must be configured on a DHCP server?
A: The address pool, mask, default gateway, DNS server and lease duration, with fixed addresses kept out of the pool.

Q: What must be configured on a DHCP client?
A: Only that it obtains its address automatically.

Q: When is a DHCP Request unicast?
A: At renewal (T1, half the lease), because the client has an IP and knows its server.

Q: At what point of the lease is T2 (rebinding)?
A: At 87.5 % of the lease. The client then broadcasts a Request to any server.

Q: How can two DHCP servers work in the same LAN?
A: With the same mask, gateway and DNS, but address pools that do not overlap.

## Quiz

### What identifies the receiving application?
- [ ] The MAC address
- [ ] The IP address
- [x] The destination port
> The port picks the application.

### Which are the DHCP ports?
- [ ] 80 and 443
- [x] 67 (server) and 68 (client)
- [ ] 53 and 25
> Client 68, server 67.

### Order of DHCP messages?
- [ ] Offer, Discover, Ack, Request
- [x] Discover, Offer, Request, Acknowledge
- [ ] Request, Offer, Discover, Ack
> DORA.

### Why can UDP reorder data?
- [ ] It sorts segments
- [x] There is no sequencing, and equal cost paths can deliver segments in a different order
- [ ] It is too slow
> That is why web and mail use TCP.

### Source IP of a DHCP Discover?
- [x] 0.0.0.0
- [ ] 255.255.255.255
- [ ] The server's IP
> The client has no address yet.

### What is configured on a DHCP client?
- [ ] IP, mask and gateway
- [x] Only "obtain an address automatically"
- [ ] The pool and the lease
> The server holds the settings.

### A client renews its lease at T1. How is the Request sent?
- [ ] Broadcast
- [x] Unicast to its server
> It has an IP and knows the server.

### The lease is 6 hours. When is T1?
- [ ] 1 hour
- [x] 3 hours
- [ ] 5 hours 15 minutes
> T1 is half of the lease. 5 h 15 min is T2.

## Practice

1. List the addresses and ports used in a DHCP Discover at each layer.
   <details><summary>Solution</summary>

   UDP: source port 68, destination port 67. IP: source `0.0.0.0`, destination `255.255.255.255`. MAC: source is the client's MAC, destination is `FF:FF:FF:FF:FF:FF`.

   </details>

2. A client has an 8 hour lease. When does it first try to renew, and what happens if the server stays silent?
   <details><summary>Solution</summary>

   At 4 hours it sends a unicast Request to the server. If there is no ACK it keeps retrying, then in the last hour it declares the server down and sends a new Discover to find another server before the lease ends.

   </details>

3. A LAN `10.10.0.0/24` has gateway 10.10.0.1 and DNS 10.10.0.2. Two DHCP servers sit on 10.10.0.3 and 10.10.0.4. The lease is 12 hours. Give each server's settings, then T1 and T2.
   <details><summary>Solution</summary>

   Both: mask 255.255.255.0, gateway 10.10.0.1, DNS 10.10.0.2, lease 12 hours. Pools that do not overlap and skip .1 to .4, for example 10.10.0.10 to 10.10.0.129 and 10.10.0.130 to 10.10.0.249.

   T1 is half of 12 h, so 6 h (unicast Request). T2 is 87.5 % of 12 h, so 10 h 30 min (broadcast Request).

   </details>

4. Two DHCP servers each make an offer to a new PC. The PC takes the first one. Which messages follow, and how is each sent?
   <details><summary>Solution</summary>

   The PC broadcasts a Request naming the first server. The second server sees it and frees the address it offered. The first server sends an Ack to the PC. Later, at T1, the PC renews with a unicast Request to the first server.

   </details>
