---
id: switched-networks
title: Switched networks (chapter 1)
lang: en
minutes: 30
tags: [network, switch, ethernet, collision, broadcast]
prereqs: [network-recap]
sources:
  - title: Chapitre 1, initiation aux réseaux commutés
    url: https://drive.google.com/file/d/1PKIg5JFTFPe2kzGAHFLGGhO0gueEYfTZ/view
  - title: TD 1, correction
    url: https://drive.google.com/file/d/12DYmTjY1CoU0xp3v_GDVJ_AKek5HwRfW/view
  - title: DS Services des réseaux 2026, correction
    url: https://drive.google.com/file/d/1wY3VmIT9QMg-4yZ_sNNOdurMYh7-iPw6/view
---

## Learn

### Network services

Devices are networked so some can offer **services** to others. A protocol is the language one service speaks between client and server. One computer can be a server for one service and a client for another.

| Service | Protocols |
| --- | --- |
| File sharing | SMB/CIFS, FTP, HTTP, NFS, WebDAV, POP/SMTP |
| Authentication | LANMAN, NIS (Yellow Pages), LDAP |
| Name resolution | ARP/RARP (IP ↔ MAC), DNS (name → IP) |
| Control and management | ICMP (ping), SNMP, Telnet, HTTPS, DHCP |
| Routing | Static routes, iptables (filter and NAT), proxy, RIP |
| Printer sharing | NetBIOS, CUPS |

### Converged networks

A **converged** network carries voice, data and video on one shared network. Everything is digitised, so common systems can handle it. There is one network to manage, which saves a lot on installation and operation.

Cisco's **borderless** switched network connects anyone, anywhere, on any device, safely. Its design follows four principles: **hierarchical**, **modular**, **resilient** and **flexible**.

### The three-layer hierarchy

<figure class="fig">
<svg viewBox="0 0 340 238" role="img" aria-label="Three-tier design: core, distribution, access">
<path class="f-line" d="M155,19 H185 M85,34 V104 M255,34 V104 M70,134 L42,204 M100,134 L128,204 M240,134 L212,204 M270,134 L298,204"/>
<rect class="f-a" x="15" y="4" width="140" height="30" rx="6"/>
<text class="f-b" x="85" y="24.4">Core</text>
<rect class="f-a" x="185" y="4" width="140" height="30" rx="6"/>
<text class="f-b" x="255" y="24.4">Core</text>
<rect class="f-a" x="10" y="104" width="150" height="30" rx="6"/>
<text class="f-b" x="85" y="124.4">Distribution</text>
<rect class="f-a" x="180" y="104" width="150" height="30" rx="6"/>
<text class="f-b" x="255" y="124.4">Distribution</text>
<rect class="f-a" x="4" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="42" y="224.4">Access</text>
<rect class="f-a" x="90" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="128" y="224.4">Access</text>
<rect class="f-a" x="174" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="212" y="224.4">Access</text>
<rect class="f-a" x="260" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="298" y="224.4">Access</text>
</svg>
</figure>
<p class="caption">Core at the top, distribution in the middle, access next to the users.</p>

| Layer | Role |
| --- | --- |
| **Core** | Switch packets as fast as possible. Never inspect their content |
| **Distribution** | Broadcast and multicast domains, **inter-VLAN routing**, security, media change |
| **Access** | Entry point for users: shared or switched bandwidth, MAC filtering |

A **switch block** is distribution plus access. Access switches have redundant links, made safe by Spanning Tree. A block is too big when distribution routers congest, or when broadcasts slow everything down.

A **core block** is needed once there are two switch blocks or more. All traffic between blocks, the WAN and the Internet crosses it. Use at least two core devices for redundancy.

### Switch form factors

- **Fixed**: a set number of ports, no expansion.
- **Modular** (chassis): accepts extra line cards.
- **Stackable**: several switches linked and managed as one.

### The MAC address table

A switch keeps a **MAC table**, also called the **CAM** table. It maps each MAC address to a port.

1. A frame arrives. The switch **learns** its **source** MAC on the incoming port.
2. If the **destination** MAC is in the table, the frame goes out of that port only.
3. If it is unknown, the switch **floods** it to all ports except the incoming one.

Example from TD 1, with PC-A on port 1, PC-B on port 2, PC-C on port 3:

| Frame | Learned | Forwarding | Table after |
| --- | --- | --- | --- |
| A → B | A on P1 | B unknown: flood to P2, P3 | A-P1 |
| B → A | B on P2 | A known: P1 only | A-P1, B-P2 |
| C → B | C on P3 | B known: P2 only | A-P1, B-P2, C-P3 |

### Two forwarding methods

| | **Store and forward** | **Cut-through** |
| --- | --- | --- |
| Starts sending | After the whole frame is stored | As soon as the destination MAC is read (about 10 µs) |
| FCS check | Yes, bad frames are dropped | No |
| Buffering | Yes | No |
| Drawback | Slower | Corrupted frames can pass |

### Ethernet II versus IEEE 802.3

Both frames carry: preamble, start delimiter, destination MAC, source MAC, a 2 byte field, data and **FCS** (a CRC). The source is always unicast. The destination can be unicast, multicast or broadcast.

The 2 byte field decides the type:

- **≤ 1500**: it is a **length**, so the frame is **802.3**.
- **> 1500**: it is a **type** (EtherType), so the frame is **Ethernet II**. `0x0800` means IPv4.

A frame is at least **64 bytes** (6 + 6 + 2 + 46 + 4). When data is shorter than 46 bytes, zero bytes called **padding** (PAD) fill the gap.

### Collision and broadcast domains

A **collision domain** is a segment where devices compete for the medium. Every **switch port** is its own collision domain. All ports of a **hub** share one.

A **broadcast domain** is the area where a broadcast frame is heard. A switch floods broadcasts, so all its ports share one broadcast domain, and so do linked switches. Only a **router** (or a VLAN) splits broadcast domains.

| Device | Splits collision domains? | Splits broadcast domains? |
| --- | --- | --- |
| Hub | No | No |
| Switch | Yes, one per port | No |
| Router | Yes | Yes |

Switches reduce congestion: they segment the LAN, run in full duplex, buffer frames and use fast ports. Redundant links between switches create **loops** and **broadcast storms**, which Spanning Tree prevents.

<details><summary>Check yourself</summary>

Four PCs are on a hub. The hub is linked to port 1 of a switch. Three more PCs are on ports 2, 3 and 4. How many collision and broadcast domains are there?

Four collision domains: the hub segment and ports 2, 3, 4. One broadcast domain, because nothing routes.

</details>

### Worked example: counting collision and broadcast domains

**Task** (exam style): router R has two interfaces. G0/0 goes to switch SW. On SW are PC1, PC2 and hub H1, with PC3 and PC4 on H1. G0/1 goes to hub H2, with PC5 and PC6 on it. Count the collision and broadcast domains.

**Step 1: collision domains on the switch.** Every switch port in use is one domain: the port to R, PC1, PC2 and the port to H1. That is **4**. PC3 and PC4 share H1's domain, so they add nothing.

**Step 2: collision domains on the other side.** H2 does not split anything, so R's G0/1, PC5 and PC6 form **1** domain.

**Step 3: total collision domains.** 4 + 1 = **5**.

**Step 4: broadcast domains.** Only the router splits them, one per interface in use: **2**. Hubs and switches do not.

**Check the result.** A broadcast from PC3 reaches PC1, PC2, PC4 and R's G0/0, but never PC5 or PC6.

### Exam example: the November DS, a hub and two switches

The 2026 DS (graded on 8 points) used this network. PC1 and PC2 sit on hub H1, which goes to port 1 of switch S1. Port 2 of S1 goes to port 1 of S2. PC3 is on port 2 of S2 and PC4 on port 3.

```graph
H1 hub at 0 1
S1 switch at 1.5 0
S2 switch at 3.3 0
PC1 pc at -0.4 2.3
PC2 pc at 0.7 2.3
PC3 pc at 2.7 1.6
PC4 pc at 3.9 1.6
PC1 - H1
PC2 - H1
H1 - S1:p1
S1:p2 - S2:p1
S2:p2 - PC3
S2:p3 - PC4
step: The DS network. Port numbers are written next to each switch.
step: **Collision domains: 4.** Everything on the hub is one domain (1). Each other switch link is its own (2, 3, 4).
note PC1-H1 1
note PC2-H1 1
note H1-S1 1
note S1-S2 2
note S2-PC3 3
note S2-PC4 4
focus PC1-H1 PC2-H1 H1-S1
step: **3a. PC1 sends to PC2, tables empty.** H1 repeats to everyone. S1 and S2 learn PC1 on port 1, don't know PC2, so they flood.
plain PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3 S2-PC4
note PC1-H1
note PC2-H1
note H1-S1
note S1-S2
note S2-PC3
note S2-PC4
focus PC1
done PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3 S2-PC4
note S1 PC1: p1
note S2 PC1: p1
step: **3b. PC3 sends to PC1.** Both switches learn PC3 on port 2. They know PC1, so PC4 gets nothing. H1 still copies to PC2.
plain PC1 PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3 S2-PC4
focus PC3
done PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3
dim S2-PC4
note S1 PC1: p1, PC3: p2
note S2 PC1: p1, PC3: p2
step: **3d. PC1 sends to PC3.** Tables are full, so S1 and S2 each send to port 2 only. PC2 still gets a copy from the hub.
plain PC3
focus PC1
```

**1. Collision domains: 4.** The hub repeats everything, so PC1, PC2, H1 and port 1 of S1 share one domain. The link S1–S2 is a second one, and the links to PC3 and PC4 make two more.

**2. Broadcast domains: 1.** There is no router, and hubs and switches pass broadcasts on.

**3a. Tables empty, PC1 sends to PC2.** H1 repeats the frame to PC2 and to S1. S1 learns PC1 on port 1; PC2 is unknown, so S1 floods to port 2. S2 learns PC1 on port 1; PC2 is unknown, so S2 floods to PC3 and PC4.
Receivers: **H1, PC2, S1, S2, PC3, PC4**.

**3b. PC3 sends to PC1.** S2 learns PC3 on port 2. PC1 is known on port 1, so the frame goes to S1 only. S1 learns PC3 on port 2 and sends to port 1, where H1 repeats it to PC1 and PC2.
Receivers: **S2, S1, H1, PC1, PC2**. PC4 gets nothing.

**3c. The tables now.**

| Switch | MAC | Port |
| --- | --- | --- |
| S1 | PC1 | 1 |
| S1 | PC3 | 2 |
| S2 | PC1 | 1 |
| S2 | PC3 | 2 |

**3d. PC1 sends to PC3.** H1 repeats the frame to PC2 and S1. Both switches know PC3, so S1 sends to port 2 and S2 to port 2.
Receivers: **H1, PC2, S1, S2, PC3**. PC2 still gets a copy because of the hub, but PC4 gets nothing.

**4. H1 replaced by a switch S3.** Every link is now its own collision domain: PC1–S3, PC2–S3, S3–S1, S1–S2, S2–PC3 and S2–PC4. That makes **6 collision domains**, and still **1 broadcast domain**.

The teacher's notes say every answer needs its reason. So write the learning step and the reason for each forwarding decision, as above, not only the list of devices.

### Common mistakes

- **Saying the switch learns the destination MAC.** It learns the **source** MAC, on the port the frame came in.
- **Sending an unknown destination back out the incoming port.** Flooding goes to every port **except** the incoming one.
- **Saying a switch splits broadcast domains.** Without VLANs, all its ports share one. Only a router or VLANs split them.
- **Counting one collision domain per PC behind a hub.** All devices on a hub share one.
- **Counting a link between two switches twice.** The two ports at its ends form one collision domain.
- **Forgetting the hub and the switches in a "who receives" list.** List every device the frame passes through.
- **Reading 0x0800 as a length.** 0x0800 is 2048, above 1500, so it is a type: IPv4 in an Ethernet II frame.
- **Saying cut-through checks the FCS.** It starts sending before the end of the frame, so it cannot.

### In one sentence

A switch learns source MAC addresses, sends known destinations to one port and floods unknown ones, gives each port its own collision domain and keeps one broadcast domain.

## Learn (beginner)

### What you will be able to do

- Name the three layers of a switched network and the role of each.
- Fill a switch's MAC table frame by frame.
- Choose between store and forward and cut-through.
- Tell an Ethernet II frame from an 802.3 frame and compute padding.
- Count collision and broadcast domains.

### Step 1: services and converged networks

Devices are linked so some can **offer services** to others: file sharing, printing, name resolution (DNS), addresses (DHCP). The machine that offers is the **server**, the one that asks is the **client**. The same computer can be server for one service and client for another.

A **converged** network carries voice, data and video on one shared network. One network instead of three costs less to install and to run.

<details><summary>Try it: your PC shares a folder and also browses the web. Server or client?</summary>

Both: server for the shared folder, client of the web server.

</details>

### Step 2: three layers, like roads

A big switched network is built in three layers. Think of roads.

- **Access**: the local streets. Users plug in here.
- **Distribution**: the main roads. Rules apply here: security, broadcast limits, **inter-VLAN routing**.
- **Core**: the motorway. It only moves traffic as fast as possible and never looks inside the packets.

A **switch block** is distribution plus its access switches. Once there are two blocks or more, a **core** links them.

<details><summary>Try it: in which layer does routing between VLANs happen?</summary>

Distribution.

</details>

### Step 3: how a switch learns (the MAC table)

A switch keeps a **MAC table** (also called the **CAM** table): which MAC address is behind which port. It starts empty. For each frame, it does three things:

1. **Learn**: write the frame's **source** MAC next to the port it came in on.
2. **Known destination**: send the frame out of that one port.
3. **Unknown destination**: **flood** it to all ports except the incoming one.

A broadcast frame (`FF:FF:FF:FF:FF:FF`) is always flooded.

It is like a new receptionist. When someone hands in a letter, the receptionist notes which office that person came from. Later letters for that person go straight there. A letter for an unknown name goes to every office.

<details><summary>Try it: the table is empty and PC-A (port 1) sends to PC-B. What does the switch write, and where does the frame go?</summary>

It writes A on port 1. B is unknown, so the frame goes to every port except port 1.

</details>

### Step 4: two ways to forward

- **Store and forward**: the switch receives the whole frame, checks its **FCS** (the error code at the end) and drops it if it is damaged. Safer, a little slower.
- **Cut-through**: the switch starts sending as soon as it has read the destination MAC. Faster, but a damaged frame passes because the FCS is not checked.

<details><summary>Try it: which method can drop a damaged frame?</summary>

Store and forward, because it reads the FCS before sending.

</details>

### Step 5: inside an Ethernet frame

A frame carries, in order: preamble, start delimiter, **destination MAC**, **source MAC**, a 2 byte field, the data, and the **FCS**.

That 2 byte field has two meanings:

- value **≤ 1500**: it is the **length** of the data, so the frame is **IEEE 802.3**;
- value **> 1500**: it is the **type** of what is inside, so the frame is **Ethernet II**. `0x0800` means IPv4.

A frame is at least **64 bytes**: 6 (destination) + 6 (source) + 2 (field) + 46 (data) + 4 (FCS). With less than 46 bytes of data, zeros called **padding** fill the gap.

<details><summary>Try it: a frame carries 20 bytes of data. How many padding bytes?</summary>

46 − 20 = 26 bytes.

</details>

### Step 6: collision domains and broadcast domains

A **collision domain** is a part of the network where devices can talk over each other, like people sharing one walkie-talkie channel.

- A **hub** reads no address. It repeats every frame to all its other ports, so all its ports share **one** collision domain.
- A **switch** gives **each port** its own collision domain.

A **broadcast domain** is everywhere a broadcast is heard, like everyone who hears an announcement in one building.

- A hub and a switch both pass broadcasts on: **one** broadcast domain.
- A **router** stops broadcasts: each router interface starts a new broadcast domain. VLANs also split them.

| Device | Splits collision domains | Splits broadcast domains |
| --- | --- | --- |
| Hub | No | No |
| Switch | Yes, one per port | No |
| Router | Yes | Yes |

<details><summary>Try it: a switch has 12 PCs plugged in and no VLANs. How many domains of each kind?</summary>

12 collision domains, 1 broadcast domain.

</details>

<details><summary>Try it: PC1 and PC2 are on a hub, and the hub is plugged into port 1 of a switch. PC1 sends a frame to PC2. Which devices receive it?</summary>

The hub, PC2 and the switch. The hub repeats the frame to all its other ports, so the switch gets a copy too. The switch learns PC1 on port 1. If it already knows PC2 on port 1, it drops the frame, because PC2 already has it. If PC2 is unknown, it floods the frame to its other ports.

</details>

### Exam recipe: fill the MAC table

1. Start from the table given (often empty).
2. For each frame, in order: write source MAC → incoming port, unless it is already there.
3. Look up the destination. Known: one port. Unknown or broadcast: all ports except the incoming one.
4. Write the table after each frame. Do not use a later frame to answer an earlier one.

### Exam recipe: count the domains

1. **Collision**: count the cables that end on a switch port or a router interface, one domain per cable. A cable between two switches, or between a switch and a router, counts **once**, not once per end.
2. A hub and everything plugged into it count as **one** domain, together with the cable from the hub to the switch or router.
3. **Broadcast**: count router interfaces in use (and VLANs, if any). Hubs and switches add nothing.

### Exam recipe: who receives the frame?

1. Start at the sender and follow the frame one device at a time.
2. **Hub**: it repeats the frame to every other port and learns nothing.
3. **Switch**: first learn the source MAC on the incoming port. Then, if the destination is known, send to that port only (drop the frame if it is the incoming port). If it is unknown or a broadcast, send to every port except the incoming one.
4. List every device the frame reaches, hubs and switches included. Update the tables before you answer the next question.

### Exam-style exercise, solved slowly

**Exercise.** A switch has PC-A on port 1, PC-B on port 2, PC-C on port 3 and PC-D on port 4. Its MAC table is empty. These frames are sent in order: A → D, D → A, B → broadcast, C → B. For each one, give what the switch learns, where the frame goes, and the table after.

Follow the four frames with Next. The note next to the switch is its MAC table. Thick dark links get a copy of the frame (flooding). Green is the one port used for a known destination.

```graph
SW switch at 1.5 1.2
A pc at 0 0
B pc at 3 0
C pc at 0 2.4
D pc at 3 2.4
SW:1 - A
SW:2 - B
SW:3 - C
SW:4 - D
note SW empty
step: The MAC table is empty. Four PCs, one per port.
step: **A → D.** Learn A on port 1. D is unknown, so the frame is flooded to ports 2, 3 and 4.
focus A
note SW A-1
seen SW-B SW-C SW-D
step: **D → A.** Learn D on port 4. A is known: port 1 only.
plain A SW-B SW-C SW-D
focus D
note SW A-1, D-4
good SW-A
step: **B → broadcast.** Learn B on port 2. A broadcast is always flooded: ports 1, 3 and 4.
plain D SW-A
focus B
note SW A-1, D-4, B-2
seen SW-A SW-C SW-D
step: **C → B.** Learn C on port 3. B is known: port 2 only. The table now holds all four PCs.
plain B SW-A SW-C SW-D
focus C
note SW A-1, D-4, B-2, C-3
good SW-B
```

1. **A → D.** Learn A on port 1. D is unknown: flood to ports 2, 3, 4. Table: A-1.
2. **D → A.** Learn D on port 4. A is known: port 1 only. Table: A-1, D-4.
3. **B → broadcast.** Learn B on port 2. A broadcast is always flooded: ports 1, 3, 4. Table: A-1, D-4, B-2.
4. **C → B.** Learn C on port 3. B is known: port 2 only. Table: A-1, D-4, B-2, C-3.

**Answer:** after four frames the switch knows all four PCs, and only the first and third frames were flooded.

### Remember this

- Core moves fast, distribution applies rules, access connects users.
- The switch learns **source** MACs and floods unknown destinations and broadcasts.
- Store and forward checks the FCS. Cut-through does not.
- 2 byte field ≤ 1500: 802.3 length. Above 1500: Ethernet II type.
- Minimum frame 64 bytes, with padding up to 46 bytes of data.
- Switch: one collision domain per port, one broadcast domain. Router splits both.

## Key points

- Hierarchy: core (speed), distribution (policy, inter-VLAN routing), access (users).
- The switch learns **source** MACs and floods unknown **destinations**.
- Store and forward checks the FCS. Cut-through is faster but checks nothing.
- Field ≤ 1500 means 802.3 length. Above 1500 means Ethernet II type.
- Minimum frame 64 bytes. Short data gets padding.
- Switch: one collision domain per port, one broadcast domain. Router splits broadcasts.

## Cards

Q: What does the core layer do?
A: It switches packets as fast as possible, without processing their content.

Q: Which layer does inter-VLAN routing?
A: The distribution layer.

Q: What is the CAM table?
A: The switch's MAC address table: each MAC address mapped to a port.

Q: What does a switch do with a frame for an unknown MAC?
A: It floods it to every port except the one it came in on.

Q: Which MAC does a switch learn from a frame?
A: The source MAC, tied to the incoming port.

Q: Store and forward: one advantage and one drawback.
A: It checks the FCS and drops bad frames, but it is slower.

Q: The type/length field reads 0x0800. Which frame type?
A: 0x0800 = 2048 > 1500, so Ethernet II carrying IPv4.

Q: Minimum Ethernet frame size?
A: 64 bytes: 6 + 6 + 2 + 46 data + 4 FCS.

Q: What is padding?
A: Zero bytes added so the frame reaches the minimum size.

Q: Does a switch split broadcast domains?
A: No. Only a router (or VLANs) does.

Q: Three switch form factors?
A: Fixed, modular, stackable.

Q: Two switches are linked port to port. How many collision domains does that link make?
A: One. Each link with no hub on it is one collision domain.

Q: PC1 and PC2 share a hub on switch port 1. PC1 sends to PC2. Does the switch receive the frame?
A: Yes. The hub repeats it to all its ports, so the switch gets it and learns PC1 on port 1.

Q: A switch finds the destination MAC on the same port the frame came in. What does it do?
A: It drops (filters) the frame. The destination already got it on that segment.

Q: In the November DS, hub H1 is replaced by switch S3. How many collision and broadcast domains then?
A: 6 collision domains, one per link, and still 1 broadcast domain.

Q: Three advantages of a switch over a hub?
A: Each port is its own collision domain (fewer collisions), frames go only to the destination's port (less traffic, more privacy), and ports can run in full duplex.

## Quiz

### A frame's type/length field is 0x05DC (1500). What is it?
- [x] An 802.3 frame, the field is a length
- [ ] An Ethernet II frame, the field is a type
- [ ] An invalid frame
> At most 1500 means length, so 802.3.

### Which method lets corrupted frames through?
- [ ] Store and forward
- [x] Cut-through
> Cut-through starts sending before the FCS arrives.

### A switch with 24 ports in use, no VLANs. How many broadcast domains?
- [x] 1
- [ ] 24
- [ ] 2
> Switches flood broadcasts to every port.

### Which device breaks a broadcast domain?
- [ ] Hub
- [ ] Switch
- [x] Router
> A router does not forward broadcasts.

### Why does the core layer avoid processing packet content?
- [x] To switch as fast as possible
- [ ] Because it has no IP address
- [ ] Because STP blocks it
> Policies belong to the distribution layer.

## Practice

1. A capture shows destination `01:00:5E:00:00:01`, source `00:1A:2B:3C:4D:5E`, field `08 00`, then data ending with zero bytes. Analyse it.
   <details><summary>Solution</summary>

   The destination is a multicast address (it starts with 01:00:5E). The source is unicast. The field is 0x0800 = 2048 > 1500, so this is Ethernet II and the payload is IPv4. The trailing zeros are padding up to the 64 byte minimum. The FCS is missing because the network card removes it before the capture.

   </details>

2. Two PCs on a hub, the hub on port 1 of switch S, two PCs on ports 2 and 3, and port 4 of S to a router whose other side has one PC. Count the domains.
   <details><summary>Solution</summary>

   Collision domains: hub segment, port 2, port 3, the link S–router, and the router's other link. That is 5. Broadcast domains: the switch side and the router's other side, so 2.

   </details>

3. Same network as the November DS, with the tables as in 3c (S1: PC1 port 1, PC3 port 2; S2: PC1 port 1, PC3 port 2). PC2 sends a frame to PC4. Who receives it, and what are the tables after?
   <details><summary>Solution</summary>

   H1 repeats the frame to PC1 and S1. S1 learns PC2 on port 1; PC4 is unknown, so it floods to port 2. S2 learns PC2 on port 1; PC4 is unknown, so it floods to ports 2 and 3.

   Receivers: H1, PC1, S1, S2, PC3, PC4.

   | Switch | Table after |
   | --- | --- |
   | S1 | PC1 port 1, PC3 port 2, PC2 port 1 |
   | S2 | PC1 port 1, PC3 port 2, PC2 port 1 |

   </details>

4. Next, PC4 answers PC2. Who receives the frame, and what does each switch learn?
   <details><summary>Solution</summary>

   S2 learns PC4 on port 3. PC2 is known on port 1, so the frame goes to S1 only. S1 learns PC4 on port 2 and sends to port 1. H1 repeats it to PC1 and PC2.

   Receivers: S2, S1, H1, PC1, PC2. PC3 gets nothing.

   </details>

5. Then PC2 sends a frame to PC1. Who receives it?
   <details><summary>Solution</summary>

   H1 repeats the frame to PC1 and S1. S1 already knows PC2 on port 1. It finds PC1 on port 1 too, which is the incoming port, so it drops (filters) the frame.

   Receivers: H1, PC1, S1. S2, PC3 and PC4 get nothing.

   </details>

6. TD 1, exercises 4 and 5. a) Give one advantage and one drawback of store and forward, then of cut-through. b) Name the three layers of the Cisco model. Why must the core switch as fast as possible without looking inside packets? c) Name the three switch form factors. d) Three switches A, B, C are linked in a triangle. What happens without STP, and what does STP do?
   <details><summary>Solution</summary>

   a) **Store and forward** stores the whole frame first. Advantage: it checks the FCS and drops damaged frames. Drawback: it is slower, because it waits for the end of the frame. **Cut-through** starts sending once the destination MAC is read. Advantage: very fast, about 10 µs. Drawback: no FCS check, so a damaged frame passes.

   b) Core, distribution, access. All traffic between switch blocks, the WAN and the Internet crosses the core. Any extra work there would slow everyone down, so the rules (filters, inter-VLAN routing) stay at the distribution layer.

   c) Fixed (a set number of ports), modular (extra line cards in a chassis), stackable (several switches managed as one).

   d) The triangle is a physical loop. A broadcast or a frame for an unknown MAC is flooded round the triangle forever: a **broadcast storm** that saturates the links. STP keeps one of the three links logically blocked and turns it back on if another link fails.

   </details>

7. Past exam question (revision set, exercise 1): name three advantages of using switches instead of hubs in an Ethernet network.
   <details><summary>Solution</summary>

   - **Less traffic.** A switch learns where each MAC is and sends a frame only to that port. A hub copies every frame to every port.
   - **Fewer collisions.** Each switch port is its own collision domain, and it can run in full duplex. All the ports of a hub share one collision domain.
   - **More privacy.** Other PCs do not receive frames that are not for them, so they cannot read them as easily.

   The exam's correction gives one more reason: the size of the network, and the number of switches between two stations, is not limited. Any three correct reasons, each with its "because", earn the points.

   </details>
