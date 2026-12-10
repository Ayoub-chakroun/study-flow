---
id: rip
title: RIP and distance vector routing
lang: en
minutes: 30
tags: [network, routing, rip]
prereqs: [routing-nat]
---

## Learn

### Distance vector

In distance vector routing each router learns routes through periodic exchanges. Every router **sends its routing table to its neighbours** at regular intervals. Each entry gives: protocol, destination network, next hop, cost (distance) and output interface.

Example table of router R1:

| Protocol | Network | Next hop | Cost | Interface |
| --- | --- | --- | --- | --- |
| connected | Net1 | none | none | if1 |
| connected | Net2 | none | none | if2 |
| RIP | Net3 | R2 | 1 | if2 |

### RIP

**RIP** (Routing Information Protocol) is a dynamic distance vector protocol. Other routers update their own table from the information they receive.

**Cost rule.** Each router adds **1** when it passes the information on. If R2 tells R1 "I am connected to Net3 with cost 0", R1 stores `(RIP, Net3, R2, 1, if2)`. The maximum cost is **15**. A cost of **16 means unreachable**.

**Route priority** when several sources know a network: connected, then static, then OSPF, then RIP.

### Timers

| Timer | Value | Meaning |
| --- | --- | --- |
| Update | 30 s | Each router sends its costs to its neighbours |
| Invalid | 180 s | No update received for a network during 180 s: the route is invalid |
| Hold-down | 180 s | After a route turns invalid it is kept with cost 16. Contradicting news is ignored |
| Flush | | Removes the route even if hold-down is not finished |

### Failure handling

1. Each valid announcement restarts the **invalid timer**.
2. If no announcement for 180 s, the route becomes invalid but is not removed.
3. The router then **poisons** the route: cost set to 16. It starts the hold-down timer and sends an immediate **flash update** to the neighbours.
4. A neighbour that used this router as next hop sets the route to 16 too and passes the news on (**reverse poison**).
5. When hold-down ends with no valid news, the route is deleted.

If the broken link is directly connected to the router, the hold-down timer starts at once, without waiting for the invalid timer.

### The count to infinity problem

In a loop (a triangle R1, R2, R3) routers may keep sending each other wrong information about a lost network. The cost increases at each exchange, again and again: **count to infinity**. Like ping pong.

Solutions:

- **Split horizon**: never announce a route to a neighbour **through the interface where you learned it**. It cuts the ping pong.
- **Hold-down timer**: during the delay no contradicting update is accepted (except from the same next hop, or with a better metric).
- **Poison reverse**: announce the dead route with cost 16 so everyone drops it fast.

### ECMP

When RIP learns several routes to the same destination with the **same cost**, it keeps them all (**Equal Cost Multi Path**). The IP layer then shares traffic, for example 50% through R2 and 50% through R3. This can reorder packets, which matters for UDP in the next lesson.

### IGP and EGP, RIP and OSPF

An **autonomous system (AS)** is a group of routers under one administration.

- **IGP** (interior): routes inside an AS. RIP and OSPF.
- **EGP** (exterior): links between ASes. **BGP**. It does not reveal the whole table, so it is safer.

| | RIP | OSPF |
| --- | --- | --- |
| Type | Distance vector | Link state |
| Knowledge | Only what neighbours say | Full map of link states |
| Convergence | Slow | Fast |
| Size | Small networks | Large networks |

## Learn (beginner)

### Rumours between neighbours

RIP is like neighbours passing news. Every 30 seconds each router tells its neighbours: "I can reach Net3 in 0 steps". The neighbour thinks: "Then I reach it in 1 step through you." It adds 1 and tells its own neighbours. The number is simply "how many routers to cross".

If the number reaches 16, it means "too far, forget it".

### Bad news travels badly

Suppose the road to Net1 is cut. R1 tells R2: "Net1 is dead".

But R2 had told R1 earlier "I can reach Net1 in 1". R1 might believe R2 and answer "OK I can reach Net1 in 2 through you". Then R2 thinks "R1 can, in 2, so I do in 3". They keep adding 1 forever. That is count to infinity.

### Three simple fixes

- **Split horizon**: do not give the news back to the person who gave it to you.
- **Poison**: shout "cost 16, it is dead" so everybody drops it.
- **Hold-down**: after hearing a road is dead, wait a few minutes and ignore anyone who says it is alive.

### Timers as a story

- Every 30 s you get a postcard (update).
- No postcard for 3 minutes (180 s): you suspect the road is dead (invalid).
- You mark it 16 and wait 3 more minutes to be sure (hold-down).
- Then you erase it.

### Check yourself

What type of protocol is RIP?

<details><summary>Answer</summary>

Dynamic distance vector.

</details>

### In one sentence

RIP shares tables every 30 seconds, counts hops up to 15, and uses split horizon, poison and hold-down to stop wrong news from looping.

## Key points

- Distance vector: send the table to neighbours periodically.
- RIP adds 1 per router. Max 15. 16 = unreachable.
- Priority: connected > static > OSPF > RIP.
- Timers: update 30 s, invalid 180 s, hold-down 180 s, flush.
- Count to infinity is stopped by split horizon, hold-down and poison reverse.
- ECMP: equal cost routes are all kept, traffic shared.
- IGP inside an AS (RIP, OSPF). EGP between ASes (BGP).
- OSPF is link state, faster, for large networks.

## Cards

Q: What does RIP use as a metric?
A: A cost increased by 1 at each router. Maximum 15, and 16 means unreachable.

Q: What type of protocol is RIP?
A: Dynamic distance vector.

Q: RIP update timer?
A: 30 seconds.

Q: RIP invalid timer?
A: 180 seconds without an update makes the route invalid.

Q: RIP hold-down timer?
A: About 180 seconds. The route keeps cost 16 and contradicting information is ignored.

Q: What is the count to infinity problem?
A: Routers exchange wrong information in a loop and the cost keeps growing.

Q: What is split horizon?
A: Never announce a route to a neighbour through the interface where it was learned.

Q: What is poison reverse?
A: Announcing a failed route with cost 16 so neighbours remove it quickly.

Q: What is ECMP?
A: Equal Cost Multi Path: several routes of equal cost are all kept and traffic is shared between them.

Q: Route priority order?
A: Connected, static, OSPF, then RIP.

Q: IGP versus EGP?
A: IGP routes inside an autonomous system (RIP, OSPF). EGP links autonomous systems (BGP).

Q: RIP versus OSPF?
A: RIP is distance vector, simple and slow. OSPF is link state, fast and suited to large networks.

## Quiz

### R2 tells R1 it reaches Net3 with cost 0. What does R1 store?
- [ ] Cost 0
- [x] Cost 1 with next hop R2
- [ ] Cost 16
> RIP adds 1.

### A cost of 16 means...
- [ ] The best route
- [x] Unreachable
- [ ] Sixteen routers
> Max usable is 15.

### Which mechanism prevents ping pong between two routers?
- [ ] ECMP
- [x] Split horizon
- [ ] NAT
> It stops announcing a route back to where it came from.

### How often does RIP send updates?
- [ ] 5 s
- [x] 30 s
- [ ] 180 s
> Update timer.

### Which protocol is link state?
- [ ] RIP
- [x] OSPF
- [ ] BGP
> OSPF knows all link states.

## Practice

1. R1 has no update about Net1 from R2 for 180 s. Describe what happens next.
   <details><summary>Solution</summary>

   The route becomes invalid. The router sets its cost to 16 (poison), starts the hold-down timer and sends a flash update to its neighbours. Neighbours that used it as next hop also set cost 16 (reverse poison). When hold-down ends with no valid news, the route is deleted.

   </details>

2. R1 has two RIP routes to `10.0.0.2/32`, both cost 3, via R2 and via R3. What happens?
   <details><summary>Solution</summary>

   Both are kept (ECMP). Traffic is shared, around 50% through each. Packets may arrive out of order.

   </details>
