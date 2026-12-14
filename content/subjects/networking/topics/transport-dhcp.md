---
id: transport-dhcp
title: Transport layer, UDP and DHCP
lang: en
minutes: 30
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

## Learn (beginner)

### Street, house and room

The network layer brings the parcel to the house (the machine). But many people live in the house. The **port** is the room number. Port 80 is "the web room". So the parcel reaches the right person.

### UDP is a postcard, TCP is a registered letter

- **UDP**: you drop postcards in the box. Fast, no guarantee they arrive, no guarantee about order.
- **TCP**: registered letters with numbers and acknowledgements. Slower, but sure and in order.

Video calls use postcards, because a lost frame is no problem. A web page uses registered letters.

### DHCP is the hotel reception

You arrive at a hotel with nothing. You shout in the lobby: "I need a room!" (Discover). A receptionist says "Here is room 12, here is the wifi password, here is the exit" (Offer). You say "I take room 12" (Request). The receptionist confirms (Acknowledge).

Remember **DORA**: Discover, Offer, Request, Acknowledge.

Why shout? Because at the start you have no address and do not know who the receptionist is. So broadcast is the only way. And since broadcast does not work with TCP, DHCP uses UDP.

### The key is lent, not given

Your room key works for 8 hours. At 4 hours you ask the receptionist to extend. If she is away you keep trying. If she does not come back, you look for another receptionist before the key stops working.

### Check yourself

TCP versus UDP?

<details><summary>Answer</summary>

TCP is reliable and connected with error and flow control. UDP is unreliable, connectionless and fast.

</details>

### In one sentence

Ports tell which application gets the data. UDP is fast but unsafe. DHCP uses the four step DORA exchange over UDP, ports 68 and 67, to lease an IP configuration.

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

## Practice

1. List the addresses and ports used in a DHCP Discover at each layer.
   <details><summary>Solution</summary>

   UDP: source port 68, destination port 67. IP: source `0.0.0.0`, destination `255.255.255.255`. MAC: source is the client's MAC, destination is `FF:FF:FF:FF:FF:FF`.

   </details>

2. A client has an 8 hour lease. When does it first try to renew, and what happens if the server stays silent?
   <details><summary>Solution</summary>

   At 4 hours it sends a unicast Request to the server. If there is no ACK it keeps retrying, then in the last hour it declares the server down and sends a new Discover to find another server before the lease ends.

   </details>
