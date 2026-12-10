---
id: routing-nat
title: Routing, NAT and PAT
lang: en
minutes: 30
tags: [network, routing, nat, pat]
prereqs: [ipv4-subnetting]
---

## Learn

### What a router does

When a packet must go from one network to another, a **router** decides the best path. A router:

- knows the networks it is **directly connected** to;
- learns other networks through configured or learned routes (static or dynamic);
- uses its **routing table** to forward packets.

At each router the IP source and destination are read, the right route is found, the MAC addresses are rewritten, and the IP addresses stay the same. The TTL field in the IP header is also decreased at each hop.

### Routing table

A routing table line has: the protocol (how the route was learned), the destination network, the next hop, the cost and the output interface.

| Protocol | Destination | Next hop | Interface |
| --- | --- | --- | --- |
| C (connected) | 1.0.0.0/8 | none | if1 |
| RIP | 3.0.0.0/8 | 2.0.0.2 | if2 |

- **Connected** route: the network is directly on a local interface.
- **Static (configured)** route: added manually by an administrator.
- **Dynamic** route: learned through a routing protocol such as RIP or OSPF.

### Default gateway

The **default gateway** is the route `0.0.0.0/0`. It is used when the destination is not found anywhere else in the table. Every host is configured with: IP address, mask, default gateway (and a DNS server). Router interfaces are configured manually.

### Choosing among several routes

The router picks the **most specific** route, which is the one with the longest mask.

Example: routes `10.0.0.0/8` and `10.0.1.0/24` both match `10.0.1.5`. The `/24` wins, because it covers fewer addresses so it is more precise.

### Static versus dynamic routing

| | Static | Dynamic |
| --- | --- | --- |
| Routes | Written by hand | Updated by a protocol |
| Good for | Small networks | Big networks |
| Advantage | Simple, stable | Tolerates failures (switches to another route) |
| Drawback | No automatic adaptation (a dead route stays) | More complex |

### RIP versus OSPF (short)

- **RIP**: distance vector. Each router periodically sends its table to its neighbours. Simple, slow.
- **OSPF**: link state. Each router knows the state of all links and computes the shortest path. Faster, better for large networks.

IGP protocols (RIP, OSPF) run inside one autonomous system. EGP (BGP) links autonomous systems. The RIP lesson goes deeper.

### NAT

A private network cannot go on the Internet as is. A **NAT** router translates between the private addresses of the LAN and one public address of the router.

1. A private client `192.168.0.10` contacts a server on the Internet.
2. The router replaces the private source address by its own public address.
3. The server answers to that public address, so the answer reaches the router.
4. The router reverses the translation and sends the answer to the right internal machine.

### PAT

If two machines use the same source port, the router could not tell their answers apart. **PAT** (port address translation) also changes the **port**, so each connection has a unique public (IP, port) pair.

| Private (IP, port) | Public (IP, port) |
| --- | --- |
| 10.0.0.1, 10 | 1.0.0.1, 100 |
| 172.10.0.5, 10 | 1.0.0.1, 101 |

Full example: `192.168.1.10:4567` sends HTTP to `200.0.0.1`. The NAT/PAT router rewrites the source to `41.226.10.5:40001`. The server answers to `41.226.10.5:40001`. The router looks in its table and delivers the answer to `192.168.1.10:4567`.

```mermaid
sequenceDiagram
  participant H as Host 192.168.1.10:4567
  participant R as Router NAT/PAT 41.226.10.5
  participant S as Server 200.0.0.1
  H->>R: src 192.168.1.10:4567, dst 200.0.0.1
  R->>S: src 41.226.10.5:40001, dst 200.0.0.1
  S->>R: dst 41.226.10.5:40001
  R->>H: dst 192.168.1.10:4567
```

## Learn (beginner)

### The router is a post office

A parcel arrives. The clerk looks at the **destination address** and checks a big book (the routing table) to decide which road to use. He does not open the parcel. He only changes the transport sticker (MAC), and the final address (IP) stays.

### Where does the parcel go if I do not know the road?

There is a rule at the end of the book: "If you find nothing, send it to the main city." That is the **default gateway**. Every machine has one.

### The most precise rule wins

Two rules: "send everything starting with 10 to road A" and "send everything starting with 10.0.1 to road B". A parcel to `10.0.1.5` matches both. The second is more precise, so road B is used. Longer mask means more precise.

### Static or dynamic?

- **Static** is like a map drawn by hand. Easy, but if a bridge falls the map is wrong.
- **Dynamic** is like a GPS that learns about closed roads and finds another way. It is smarter but heavier.

### NAT is the building's reception

In a building, many people have private extension numbers. When they call outside, the reception uses the **one public number** of the building. The caller outside only sees the building's number. When the answer comes, the reception knows which person to connect.

### PAT is the extra detail

Two people called outside at the same time and both used "line 10". The reception cannot tell who is who. So it gives each call a **new line number** (the port) and writes it in a notebook. That is PAT.

### Check yourself

What is a connected route?

<details><summary>Answer</summary>

A network directly reachable through a local interface of the router.

</details>

### In one sentence

Routers forward packets using the most specific route in their table, and NAT/PAT lets many private machines share one public address by remembering (IP, port) pairs.

## Key points

- Router uses its table, rewrites MAC, keeps IP, decreases TTL.
- Route types: connected, static, dynamic (RIP, OSPF).
- Default gateway = 0.0.0.0/0.
- Most specific (longest mask) route wins.
- Static: simple, no adaptation. Dynamic: fault tolerant, more complex.
- NAT: private address to public address. PAT: also translates the port.
- Private addresses are not routable on the Internet.

## Cards

Q: What does a router do with MAC and IP addresses?
A: It rewrites the MAC addresses at each hop and keeps the IP addresses unchanged.

Q: What is a connected route?
A: A network directly reachable through a local interface of the router.

Q: What is a static route?
A: A route added manually by an administrator.

Q: What is the default gateway?
A: The route 0.0.0.0/0, used when no other route matches.

Q: Which route is chosen when several match?
A: The most specific one: the longest mask.

Q: Static versus dynamic routing, main difference?
A: Static is manual and simple but does not adapt. Dynamic updates itself and tolerates failures but is more complex.

Q: What does NAT do?
A: It translates private addresses of a LAN into a public address of the router, and back.

Q: Why is PAT needed?
A: Two machines can use the same source port. PAT changes the port so answers can be told apart.

Q: What does the NAT table store?
A: The correspondence between (private IP, port) and (public IP, port).

Q: RIP versus OSPF type?
A: RIP is distance vector. OSPF is link state.

## Quiz

### Routes 10.0.0.0/8 and 10.0.1.0/24 both match. Which is used?
- [ ] 10.0.0.0/8
- [x] 10.0.1.0/24
- [ ] Both
> The longest mask is the most specific.

### What is changed by a router at each hop?
- [ ] The destination IP
- [x] The source and destination MAC
- [ ] The data
> The IP addresses stay.

### Why PAT?
- [ ] To speed up routing
- [x] To tell apart connections that use the same port
- [ ] To block ports
> The port is translated too.

### Which is a drawback of static routing?
- [ ] It is complex
- [x] It does not adapt automatically when a router fails
- [ ] It uses too much bandwidth
> A dead route stays in the table.

## Practice

1. A router has routes `0.0.0.0/0 via R9`, `10.0.0.0/8 via R1`, `10.5.0.0/16 via R2`. Where does a packet for `10.5.3.4` go?
   <details><summary>Solution</summary>

   It matches all three. The `/16` is the most specific, so it goes via R2.

   </details>

2. Two LAN hosts `10.0.0.1:10` and `172.10.0.5:10` send to `2.0.0.1:20`. The router public IP is `1.0.0.1`. Fill the PAT table.
   <details><summary>Solution</summary>

   For example `10.0.0.1:10` becomes `1.0.0.1:100` and `172.10.0.5:10` becomes `1.0.0.1:101`. Replies to `1.0.0.1:100` go back to `10.0.0.1:10`, and replies to `1.0.0.1:101` go to `172.10.0.5:10`.

   </details>
