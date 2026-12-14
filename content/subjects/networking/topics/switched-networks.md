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
