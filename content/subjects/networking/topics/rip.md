---
id: rip
title: RIP and distance vector routing
lang: en
minutes: 45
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

### The first table and the first announcements

When RIP starts, a router knows only its **connected networks**: the networks on its own interfaces. They have no next hop and no cost.

Example: R1 has the LAN `10.0.0.0/8` on 10.0.0.1 and the link `1.0.3.0/30` on 1.0.3.2.

| Protocol | Network | Next hop | Cost | Interface |
| --- | --- | --- | --- | --- |
| Connected | 10.0.0.0/8 | none | none | 10.0.0.1 |
| Connected | 1.0.3.0/30 | none | none | 1.0.3.2 |

Its first announcements give each connected network with **cost 0**. A network is not announced on its own interface, because everyone there already has it. So R1 sends `10.0.0.0/8, cost 0` toward R2, and `1.0.3.0/30, cost 0` onto the LAN.

<details><summary>Check yourself: a router has three connected networks A, B and C, one per interface. What does it announce on the interface of A?</summary>

B and C, each with cost 0. It does not announce A there, because the machines on A are already on it.

</details>

### Building the table after convergence

**Convergence** means every router has heard every route and the tables stop changing. To find the routes to one network, walk outward from it:

1. The router attached to the network has it as **connected**.
2. Its neighbours get cost 1 through it.
3. Their neighbours get cost 2, and so on. Each router keeps the **lowest** cost.
4. Two neighbours offering the same lowest cost give two routes (ECMP).

A router can hear the same network with a higher cost from another side. It does not keep that route.

```mermaid
flowchart LR
  N[172.16.0.0/24] --- R4["R4: connected"]
  R4 --- R2["R2: 1 via R4"]
  R4 --- R3["R3: 1 via R4"]
  R2 --- R1["R1: 2 via R2 and R3"]
  R3 --- R1
  R1 --- R5["R5: 3 via R1"]
```
<p class="caption">Each step away from the network adds 1. R1 has two equal routes, so it keeps both.</p>

### Who announces what: split horizon in practice

Exams often ask which routers announce a network, and to whom. Apply **split horizon**: a router announces a route on every interface except the ones toward its next hops for that route.

- In the diagram, R2 learned `172.16.0.0/24` from R4. It announces it only to R1, with cost 1.
- R1 learned it from R2 and from R3. It announces it only to R5, with cost 2.
- A router whose next hops are all its neighbours has nobody left. It announces nothing about that network.

<details><summary>Check yourself: R5 is a leaf router with one neighbour, R1. Does R5 announce 172.16.0.0/24?</summary>

No. Its only neighbour, R1, is its next hop for that network, so split horizon removes the only interface.

</details>

### Router failure or interface failure

Exams compare two failures, because RIP reacts very differently.

| What fails | Who notices, and when | Convergence |
| --- | --- | --- |
| A whole router | Its neighbours, when their **invalid timer** runs out | About 180 s, then the route is deleted after the hold-down (180 s more) |
| One interface of a router | That router itself, at once, because the network is directly connected | A few seconds: hold-down starts at once, with cost 16 and a flash update |

The **invalid timer** runs out in two typical cases: the neighbour router has crashed, or the link to it is cut. **Hold-down** starts when a route becomes unusable: the invalid timer ran out, a connected interface went down, or a neighbour announced cost 16.

If another path exists, look at the neighbours. A router with two equal routes just drops the dead one, with no outage. A router whose only route died must wait out its hold-down before it accepts a **worse** route from another neighbour.

<details><summary>Check yourself: why is an interface failure detected faster than a router failure?</summary>

The router owning the interface sees it go down at once, so it poisons the route immediately. When a whole router dies, nobody is told. Its neighbours only notice when 180 s pass with no update.

</details>

### Can we use RIP here?

To answer "can we use RIP?", check three things.

- **Hops**: the longest path must be 15 routers or fewer, since 16 means unreachable.
- **Masks**: RIP version 2 sends the mask with each network, so `/29` or `/30` networks work. Version 1 does not send masks.
- **Speed**: RIP counts routers, not bandwidth. Two paths with the same number of hops look equal, even if one link is 10 Mbps and the other 1000 Mbps. OSPF takes the speed into account.

The course past papers answer "yes, it works, but it ignores bandwidth" when the network is small.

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

### Worked example: RIP from start to failure

**Task.** R4 owns the LAN `172.16.0.0/24` (interface 172.16.0.1). R4 is linked to R2 (`10.0.24.0/30`) and to R3 (`10.0.34.0/30`). R2 and R3 are each linked to R1 (`10.0.12.0/30`, `10.0.13.0/30`). R1 is linked to R5 (`10.0.15.0/30`).

Addresses: R2 10.0.24.1 and R4 10.0.24.2, R3 10.0.34.1 and R4 10.0.34.2, R1 10.0.12.1 and R2 10.0.12.2, R1 10.0.13.1 and R3 10.0.13.2, R1 10.0.15.1 and R5 10.0.15.2.

Give the initial table of R4, the converged routes to the LAN, R1's announcements, then what happens if R4 fails, and if only 172.16.0.1 fails.

**Step 1: initial table of R4.** Only its connected networks.

| Protocol | Network | Next hop | Cost | Interface |
| --- | --- | --- | --- | --- |
| Connected | 172.16.0.0/24 | none | none | 172.16.0.1 |
| Connected | 10.0.24.0/30 | none | none | 10.0.24.2 |
| Connected | 10.0.34.0/30 | none | none | 10.0.34.2 |

**Step 2: routes to 172.16.0.0/24 after convergence.** Walk outward from R4 and add 1 per router.

| Router | Protocol | Next hop | Cost |
| --- | --- | --- | --- |
| R4 | Connected | none | none |
| R2 | RIP | R4 (10.0.24.2) | 1 |
| R3 | RIP | R4 (10.0.34.2) | 1 |
| R1 | RIP, two equal routes (ECMP) | R2 (10.0.12.2) and R3 (10.0.13.2) | 2 |
| R5 | RIP | R1 (10.0.15.1) | 3 |

R2 also hears the LAN from R1 with cost 3. That is worse than 1, so R2 keeps the route through R4.

**Step 3: R1's announcements.** R1 learned the LAN from R2 and R3. Split horizon forbids sending it back to them. So R1 announces `172.16.0.0/24, cost 2` only to R5.

**Step 4: R4 fails.** Nobody tells R2 and R3. After 180 s with no update, their invalid timers run out. They set the route to 16, start hold-down and send a flash update to R1. R1 loses both paths, sets 16 and warns R5. Convergence takes about **180 s**, and the routes are deleted after the hold-down.

**Step 5: only 172.16.0.1 fails.** R4 sees its own interface go down at once. It sets the LAN to cost 16, starts hold-down and sends a flash update to R2 and R3. They pass it to R1, then R5. Convergence takes **a few seconds**.

**Check the result.** The costs grow by exactly 1 per router (0, 1, 1, 2, 3). Every next hop is one step closer to the LAN. The two failures differ only in who notices first.

### Common mistakes

- **Putting RIP routes in the initial table.** At start a router knows only its connected networks. Learned routes come later.
- **Announcing a connected network with cost 1.** In this course a router announces its connected networks with cost 0, and the receiver adds 1.
- **Forgetting ECMP.** Two neighbours with the same lowest cost give two routes. Write both next hops.
- **Sending a route back to where it came from.** Split horizon forbids it. Check every interface against the next hops.
- **Using the invalid timer for an interface failure.** A directly connected failure starts hold-down at once. The 180 s wait is only for a silent neighbour.
- **Choosing the fast link.** RIP only counts routers. A 10 Mbps path with fewer hops wins over a 1000 Mbps path with more.

### In one sentence

RIP tables start with connected networks and grow one hop per router, split horizon shapes the announcements, and a dead router takes 180 s to notice.

## Learn (beginner)

### What you will be able to do

- Write a router's routing table when RIP has just started.
- Say what a router announces to each neighbour.
- Fill the routes to one network after convergence, with costs and next hops.
- Explain what RIP does when a router or an interface fails, and how long it takes.
- Say whether RIP suits a given network.

### Step 1: what a routing table is

A **router** is a box that links networks and forwards packets between them. Its **routing table** is its list of directions: "to reach this network, send to that neighbour". Think of signposts at a crossroads.

| Protocol | Network | Next hop | Cost | Interface |
| --- | --- | --- | --- | --- |
| Connected | 10.0.0.0/8 | none | none | 10.0.0.1 |
| RIP | 192.168.5.0/24 | R2 | 1 | 1.0.3.2 |

Line 1: the router is directly plugged into `10.0.0.0/8`, so no next hop is needed. Line 2: to reach `192.168.5.0/24`, give the packet to R2. **Cost 1** means one router to cross.

<details><summary>Try it: why does a connected network have no next hop?</summary>

The router is plugged into that network itself. It can deliver the packet directly, so there is nobody to pass it to.

</details>

### Step 2: the day RIP starts

**RIP** lets routers fill their tables by talking to their neighbours. On the first second, a router has heard nothing. It only knows the networks it is plugged into, its **connected networks**.

So the initial table has only "Connected" lines. Its first message to the neighbours lists those networks with **cost 0**, meaning "I am right there". It does not tell a network to the interface sitting on that network, because the machines there know it already.

<details><summary>Try it: R1 is plugged into the LAN 10.0.0.0/8 and the link 1.0.3.0/30 to R2. What does R1 tell R2 at start?</summary>

`10.0.0.0/8, cost 0`. It does not tell R2 about `1.0.3.0/30`, because R2 is plugged into that link too.

</details>

### Step 3: passing news on, adding 1

Every 30 seconds each router sends its table to its neighbours. That is the **update timer**. When a router hears "network N, cost c", it stores cost **c + 1**, with the sender as next hop.

Example: R2 hears from R1 "`10.0.0.0/8`, cost 0". R2 stores `RIP, 10.0.0.0/8, next hop R1, cost 1`. R2 then tells its other neighbours "`10.0.0.0/8`, cost 1", and they store 2.

If a router hears the same network from two sides, it keeps the **lowest** cost. With two equal lowest costs, it keeps both routes. We call that **ECMP** (equal cost multi path).

<details><summary>Try it: R3 hears 10.0.0.0/8 with cost 0 from R4 and with cost 1 from R2. What does R3 store?</summary>

Cost 1 through R4. From R2 it would be 2, which is worse, so R3 drops it.

</details>

### Step 4: do not send news back (split horizon)

Imagine you tell a friend some news, and they tell it back to you as if it were new. Silly, and dangerous if the news is out of date. RIP has a rule against it, **split horizon**: never announce a route through the interface where you learned it.

To find what a router announces about network N:

1. Find its next hops for N.
2. It announces N, with its own cost, on every other interface.
3. If all its neighbours are next hops, it announces nothing about N.

<details><summary>Try it: R1 reaches a network through R2 and R3, both cost 2. R1 has a third neighbour, R5. To whom does R1 announce that network?</summary>

Only to R5, with cost 2. R2 and R3 are its next hops, so split horizon blocks them.

</details>

### Step 5: when bad news arrives (timers)

Each good update restarts a countdown of 180 s, the **invalid timer**. If it reaches zero, the neighbour has gone quiet. The route becomes invalid.

Then the router **poisons** the route: it sets the cost to **16**, which means "unreachable". It starts a second countdown of 180 s, the **hold-down timer**, and sends a **flash update** (an immediate message) to its neighbours. During hold-down it ignores news that is worse than the old route. When hold-down ends, the route is deleted.

<details><summary>Try it: why ignore worse news during hold-down?</summary>

The worse news may be old gossip that still points through the dead router. Waiting gives the bad news time to reach everyone, which stops count to infinity.

</details>

### Step 6: a dead router or a dead interface

These two failures look alike but differ in timing.

- **Whole router dead.** It cannot warn anyone. Its neighbours notice only when their invalid timer runs out, after **180 s**.
- **One interface dead.** The router that owns it sees it at once. It poisons the route immediately and sends a flash update. Everyone knows within **a few seconds**.

In both cases the route is deleted after the hold-down. If another path exists, a router with two equal routes keeps the good one at once.

<details><summary>Try it: R6 crashes. When does R5, its neighbour, mark R6's network as unreachable?</summary>

After about 180 s, when R5's invalid timer runs out. R6 is dead, so it sent no warning.

</details>

### Step 7: can we use RIP?

RIP has three limits to check.

- At most **15** routers on a path, because 16 means unreachable.
- Version 2 carries the mask, so small networks like `/29` work.
- It counts routers, not speed. A slow link with fewer routers wins.

<details><summary>Try it: two paths reach a network in 2 hops, one over a 10 Mbps link and one over 1000 Mbps links. What does RIP do?</summary>

It sees two equal costs, so it keeps both (ECMP) and shares the traffic. Half goes over the slow link, which is a poor choice.

</details>

### Exam recipe: initial table and first announcements

1. List the router's interfaces and the network of each.
2. Write one "Connected" line per network: no next hop, no cost.
3. For announcements: on each interface, list all connected networks except the one on that interface, each with cost 0.

### Exam recipe: routes after convergence

1. Find the router(s) attached to the network. Write "Connected".
2. Their neighbours: cost 1, next hop = the attached router.
3. Keep going, adding 1 per router. Keep the lowest cost.
4. Equal lowest costs: write both next hops (ECMP).
5. Mention any higher-cost route the router hears but does not keep.

### Exam recipe: failure questions

1. Router dead? Neighbours wait for the invalid timer: 180 s. Then cost 16, hold-down, flash update.
2. Interface dead? The owner reacts at once: cost 16, hold-down, flash update. A few seconds.
3. Spread: each neighbour using the dead route sets 16 and passes it on (reverse poison).
4. Another path? ECMP routers keep the other route at once. Others accept a worse route only after hold-down.
5. Give the time: about 180 s, or a few seconds. Deletion comes after the hold-down.

### Exam-style exercise, solved slowly

**Exercise.** The LAN `10.1.0.0/24` links R1 (10.1.0.1) and R2 (10.1.0.2). R1 is linked to R3. R2 is linked to R4. R3 is linked to R4.

```mermaid
flowchart LR
  LAN[LAN 10.1.0.0/24]
  R1 --- LAN
  R2 --- LAN
  R1 --- R3
  R2 --- R4
  R3 --- R4
```

1. Give the routes to `10.1.0.0/24` after convergence.
2. What does R3 announce about the LAN?
3. R1 crashes. What happens at R3?
4. Instead, only the interface 10.1.0.1 of R1 fails. What happens?

**1. Routes.** R1 and R2 are plugged into the LAN, so it is **connected** for both. R3 is next to R1: cost 1 via R1. R4 is next to R2: cost 1 via R2.

R3 also hears the LAN from R4 with cost 2. That is worse than 1, so R3 does not keep it. Same for R4 hearing it from R3.

| Router | Protocol | Next hop | Cost |
| --- | --- | --- | --- |
| R1 | Connected | none | none |
| R2 | Connected | none | none |
| R3 | RIP | R1 | 1 |
| R4 | RIP | R2 | 1 |

**2. R3's announcements.** R3's next hop is R1, so split horizon blocks the interface to R1. R3 announces `10.1.0.0/24, cost 1` only to R4.

**3. R1 crashes.** R1 cannot warn anyone. After 180 s with no update, R3's invalid timer runs out. R3 sets the route to 16, starts hold-down and sends a flash update to R4. R4 keeps its own route through R2.

R4 keeps telling R3 "cost 1", which R3 would store as 2. That is worse than R3's old cost of 1, so hold-down ignores it. After the hold-down (180 s more), R3 accepts cost 2 through R4.

**4. Only 10.1.0.1 fails.** R1 sees its own interface go down at once. It sets the LAN to 16, starts hold-down and sends a flash update to R3. R3 also sets 16. R1 is still alive, so later R1 and R3 can reach the LAN again through R4 and R2, once their hold-down ends.

**Check.** Costs rise by 1 per router. Each announcement skips the next hop. The crash case waits 180 s, the interface case reacts at once.

### Remember this

- Initial table: only connected networks. Announce them with cost 0.
- Each router adds 1. Max 15. 16 = unreachable.
- Split horizon: never announce a route back toward its next hop.
- Timers: update 30 s, invalid 180 s, hold-down 180 s.
- Dead router: about 180 s. Dead interface: a few seconds.
- RIP counts routers, not speed.

## Key points

- Distance vector: send the table to neighbours periodically.
- RIP adds 1 per router. Max 15. 16 = unreachable.
- Priority: connected > static > OSPF > RIP.
- Timers: update 30 s, invalid 180 s, hold-down 180 s, flush.
- Count to infinity is stopped by split horizon, hold-down and poison reverse.
- ECMP: equal cost routes are all kept, traffic shared.
- IGP inside an AS (RIP, OSPF). EGP between ASes (BGP).
- OSPF is link state, faster, for large networks.
- Initial table: connected networks only. First announcements give them with cost 0.
- Router failure is noticed after the invalid timer (about 180 s). Interface failure is noticed at once.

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

Q: What is in a router's routing table when RIP has just started?
A: Only its connected networks, with no next hop and no cost.

Q: With what cost does a router announce its connected networks?
A: Cost 0. The neighbour that receives it stores cost 1.

Q: On which interfaces does a router announce a learned route?
A: On every interface except the ones toward its next hops for that route (split horizon).

Q: A whole router fails. How long before its neighbours react?
A: About 180 s, when their invalid timer runs out. Then cost 16, hold-down and a flash update.

Q: Only one interface of a router fails. How fast does RIP react?
A: At once. The router sees its own interface go down, sets cost 16, starts hold-down and sends a flash update.

Q: Can RIP use a /29 network?
A: Yes with RIP version 2, which sends the mask with each route.

Q: Why may RIP pick a slow link?
A: It counts routers, not bandwidth, so a slow path with fewer hops looks better.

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

### A router has just started RIP. Which routes are in its table?
- [x] Only its connected networks
- [ ] All networks of the AS
- [ ] Only the default route
> It has not heard any neighbour yet.

### R1 reaches a network through R2 and R3 (equal cost). R1's third neighbour is R5. Who hears the route from R1?
- [ ] R2, R3 and R5
- [ ] R2 and R3
- [x] Only R5
> Split horizon blocks the interfaces toward the next hops.

### Only one interface of a router fails. When does hold-down start?
- [x] At once
- [ ] After 30 s
- [ ] After 180 s
> The network is directly connected, so the router sees it immediately.

## Practice

1. R1 has no update about Net1 from R2 for 180 s. Describe what happens next.
   <details><summary>Solution</summary>

   The route becomes invalid. The router sets its cost to 16 (poison), starts the hold-down timer and sends a flash update to its neighbours. Neighbours that used it as next hop also set cost 16 (reverse poison). When hold-down ends with no valid news, the route is deleted.

   </details>

2. R1 has two RIP routes to `10.0.0.2/32`, both cost 3, via R2 and via R3. What happens?
   <details><summary>Solution</summary>

   Both are kept (ECMP). Traffic is shared, around 50% through each. Packets may arrive out of order.

   </details>

3. Seventeen routers form a chain R1, R2, ..., R17. R1 owns the network `10.9.0.0/16`. Which routers can reach it with RIP?
   <details><summary>Solution</summary>

   R1 has it connected. R2 stores cost 1, R3 cost 2, and so on: router Rn stores n − 1. R16 stores 15, the maximum. R17 would store 16, which means unreachable. So R1 to R16 can reach it, and R17 cannot.

   </details>

4. The LAN `192.168.7.0/24` is on R1 only. R1 is linked to R2 and R3. R2 and R3 are each linked to R4. R4 is linked to R5. Give the routes to the LAN after convergence, what R4 announces, and what happens if R1 crashes.
   <details><summary>Solution</summary>

   R1: connected. R2: cost 1 via R1. R3: cost 1 via R1. R4: cost 2 via R2 and R3 (ECMP). R5: cost 3 via R4.

   R4 learned the LAN from R2 and R3, so split horizon leaves only R5. R4 announces `192.168.7.0/24, cost 2` to R5.

   If R1 crashes, R2 and R3 notice after 180 s (invalid timer). They set cost 16, start hold-down and send flash updates to R4. R4 loses both routes and warns R5. Convergence takes about 180 s. No other path exists, so the LAN stays unreachable, and the routes are deleted after the hold-down.

   </details>
