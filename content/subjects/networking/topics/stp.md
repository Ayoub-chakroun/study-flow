---
id: stp
title: Spanning Tree Protocol (chapter 2)
lang: en
minutes: 40
tags: [network, switch, stp, rstp, loops]
prereqs: [switched-networks]
sources:
  - title: Chapitre 2, protocole STP
    url: https://drive.google.com/file/d/1HqPSAxi6NncMeAzyr7hvL8kUTDJ_rewA/view
  - title: TD 2 STP, énoncé
    url: https://drive.google.com/file/d/1-nn7ow0dfhSqScei8Z-SySgpZ5x6_dcS/view
  - title: TD 2 STP, solution
    url: https://drive.google.com/file/d/1TF36WPC-6LK1x2XHbr0RIFoyixbKCddX/view
  - title: Exercices STP
    url: https://drive.google.com/file/d/1FqhZhuvGmQQwg0AUcfbJ_xuYyiomaq0m/view
  - title: DS Services des réseaux 2026, correction
    url: https://drive.google.com/file/d/1wY3VmIT9QMg-4yZ_sNNOdurMYh7-iPw6/view
---

## Learn

### Why loops appear

Switches are cascaded with **redundant links**, so one broken cable does not cut the network. Redundancy creates a **physical loop**.

Take switches X, Y, Z in a triangle. A frame for an unknown MAC is flooded by X to Y and Z. Each one floods it to the other, and back to X, forever. This is a **switching loop**. With broadcasts it becomes a **broadcast storm** that saturates the network.

The fix: keep the spare link **logically off** while the others work, and turn it on automatically when one fails. That is the **Spanning Tree Protocol**, IEEE **802.1D**. It is on by default on every switch.

### Bridge ID and BPDUs

Every switch has a **Bridge ID**:

**Bridge ID = priority (2 bytes) + MAC address (6 bytes)**

The default priority is **32768**. The **lowest** ID wins: compare priorities first, then MACs.

Switches exchange **BPDUs** (Bridge Protocol Data Units). BPDUs travel inside Ethernet frames, not IP, so switches need no IP address for STP. PCs ignore them.

### Port costs

Each link has a cost that depends on its speed. The values used in the course exercises and the TDs:

| Speed | Cost |
| --- | --- |
| 10 Mb/s | 100 |
| 100 Mb/s | 19 |
| 1 Gb/s | 4 |
| 10 Gb/s | 2 |

A path cost to the root is the **sum** of the link costs along it.

### The algorithm in four steps

1. **Elect the root switch**: lowest Bridge ID.
2. **One root port (RP)** on every other switch: the port with the lowest cumulative cost to the root.
3. **One designated port (DP)** on every segment: the port on that segment closest to the root.
4. **Block** every remaining port between switches.

Tie-breakers:

- For a root port: lowest cost, then the neighbour with the lowest Bridge ID, then the neighbour's lowest port ID.
- For a designated port: lowest root cost of the switch, then the lowest Bridge ID.

Three rules follow:

- Every **root port** forwards.
- Every port of the **root switch** is designated.
- Every **designated port** forwards.

A port to a PC or printer is designated too. A segment is one collision domain: a switch-to-switch link, or a hub with everything on it.

### Worked example

Three switches, all priority 32768, all links at 100 Mb/s (cost 19). MAC addresses: S1 `…01`, S2 `…02`, S3 `…03`.

<figure class="fig">
<svg viewBox="0 0 340 272" role="img" aria-label="Spanning tree: S3 blocks its port towards S2">
<rect class="f-a" x="100" y="6" width="140" height="30" rx="6"/>
<text class="f-b" x="170" y="26.4">S1 (root)</text>
<rect class="f-a" x="10" y="212" width="100" height="30" rx="6"/>
<text class="f-b" x="60" y="232.4">S2</text>
<rect class="f-a" x="230" y="212" width="100" height="30" rx="6"/>
<text class="f-b" x="280" y="232.4">S3</text>
<path class="f-line" d="M130,46 L72,212 M210,46 L268,212 M110,232 L230,232"/>
<text class="f-s f-b f-acc" x="116" y="80.0">DP</text>
<text class="f-s f-b" x="68" y="190.0">RP</text>
<text class="f-s f-b f-acc" x="224" y="80.0">DP</text>
<text class="f-s f-b" x="272" y="190.0">RP</text>
<text class="f-s f-b f-acc" x="116" y="224.0">DP</text>
<text class="f-s f-b f-bad" x="224" y="260.0">blocked</text>
<path class="f-line-r" d="M210,225 L222,239 M222,225 L210,239"/>
</svg>
</figure>
<p class="caption">S3's port towards S2 is blocked. The loop is gone.</p>

1. Same priority, so the lowest MAC wins: **S1 is root**.
2. S2 reaches S1 directly for 19, or through S3 for 38. Its RP faces S1. The same holds for S3.
3. Segments S1–S2 and S1–S3: S1's ports are DPs (cost 0).
4. Segment S2–S3: both switches are 19 from the root. Tie, so the lower Bridge ID wins: **S2's port is DP**.
5. S3's port towards S2 is neither RP nor DP: **blocked**.

If the link S1–S3 breaks, STP runs again and the blocked port starts forwarding.

### Why care, if it is automatic

The election can pick a badly placed root, for example a switch far from the server. Its links then saturate. The admin lowers the **priority** of a better switch, usually at the **distribution** layer.

The IEEE recommends a **diameter** of at most **7 switches** between two end stations with the default timers.

### Exam example: the November DS, eight switches

The 2026 DS gave this network. Every switch has the default priority, so the MAC address decides: **SW1** (11-11-11-11-11-11) has the lowest Bridge ID and is root. The other MACs are 22-22-… for SW2 up to 88-88-… for SW8.

```graph
SW1 switch at 0 0 "11-11-…"
SW2 switch at 1.7 0 "22-22-…"
SW3 switch at 3.4 0 "33-33-…"
SW4 switch at 1.7 1.5 "44-44-…"
SW5 switch at 3.4 1.5 "55-55-…"
SW6 switch at 0 3 "66-66-…"
SW7 switch at 3.4 3 "77-77-…"
SW8 switch at 1.7 4.2 "88-88-…"
SW1 - SW2 4
SW2 - SW3 4
SW1 - SW4 19
SW3 - SW4 19
SW3 - SW5 19
SW4 - SW5 4
SW4 - SW6 19
SW5 - SW7 19
SW6 - SW8 4
SW7 - SW8 4
step: Every switch has the default priority, so the lowest MAC wins: **SW1 is root**. Numbers on the links are costs.
good SW1
note SW1 root
step: Neighbours of the root: SW2 costs 4, SW4 costs 19. Both root ports face SW1.
note SW2 4
note SW4 19
port SW2 SW1 RP
port SW4 SW1 RP
done SW1-SW2 SW1-SW4
step: SW3: through SW2, $4 + 4 = 8$. Through SW4, $19 + 19 = 38$. Its root port faces SW2.
note SW3 8
port SW3 SW2 RP
done SW2-SW3
step: SW5: through SW4, $19 + 4 = 23$. Through SW3, $8 + 19 = 27$. Its root port faces SW4.
note SW5 23
port SW5 SW4 RP
done SW4-SW5
step: SW6 costs $19 + 19 = 38$ through SW4. SW7 costs $23 + 19 = 42$ through SW5.
note SW6 38
note SW7 42
port SW6 SW4 RP
port SW7 SW5 RP
done SW4-SW6 SW5-SW7
step: SW8: through SW6, $38 + 4 = 42$. Through SW7, $42 + 4 = 46$. Its root port faces SW6.
note SW8 42
port SW8 SW6 RP
done SW6-SW8
step: Three links have no root port: SW3–SW4, SW3–SW5, SW7–SW8. On SW3–SW4, SW3 is closer (8 against 19): **SW3's port is DP, SW4's is blocked**.
port SW3 SW4 DP
port SW4 SW3 BLK
bad SW3-SW4
step: SW3–SW5: SW3 costs 8, SW5 costs 23. **SW3's port is DP, SW5's is blocked**.
port SW3 SW5 DP
port SW5 SW3 BLK
bad SW3-SW5
step: SW7–SW8: both cost 42. Tie, so the lower Bridge ID wins: SW7 (77-…) beats SW8 (88-…). **SW8's port is blocked**.
port SW7 SW8 DP
port SW8 SW7 BLK
bad SW7-SW8
step: The root's ports are always DP. Done: 7 blue links form the tree, one fewer than the 8 switches, and 3 are blocked. Every other port is DP.
port SW1 SW2 DP
port SW1 SW4 DP
```

**Step 1: each switch's cost to the root.** Add the costs along the cheapest path. The other path is shown so you can see why it loses.

| Switch | Cost to root | Root port faces | The other path |
| --- | --- | --- | --- |
| SW2 | 4 | SW1 | none cheaper |
| SW3 | 8 | SW2 | via SW4: 19 + 19 = 38 |
| SW4 | 19 | SW1 | via SW3: 8 + 19 = 27 |
| SW5 | 23 | SW4 | via SW3: 8 + 19 = 27 |
| SW6 | 38 | SW4 | via SW8: 42 + 4 = 46 |
| SW7 | 42 | SW5 | via SW8: 42 + 4 = 46 |
| SW8 | 42 | SW6 | via SW7: 42 + 4 = 46 |

**Step 2: the links with no root port on them.** Each one needs a designated port. Compare the two switches' own costs to the root:

- **SW3–SW4**: SW3 costs 8, SW4 costs 19. SW3's port is DP, **SW4's port is blocked**.
- **SW3–SW5**: SW3 costs 8, SW5 costs 23. SW3's port is DP, **SW5's port is blocked**.
- **SW7–SW8**: both cost 42. Tie, so the lower Bridge ID wins: SW7 (77-…) beats SW8 (88-…). **SW8's port is blocked**.

Every other link has a root port on one end, so the other end is DP.

**Check the result.** There are 10 links between 8 switches. A tree keeps 8 − 1 = 7 links, so exactly 3 links must be blocked, and we found 3.

The same DS opened with two questions that come back every year. Here are full-mark answers:

- **What problem appears without STP?** The redundant links form a layer 2 loop. A broadcast or an unknown frame turns forever, which gives a **broadcast storm**, unstable MAC tables and a saturated network.
- **Is there a solution?** Yes, STP (IEEE 802.1D). It puts some ports in blocking state without removing the cables. If an active link fails, it brings a blocked port back to forwarding.

<details><summary>Check yourself</summary>

The link SW4–SW5 fails. What is SW5's new root port, and which ports change state?

SW5 now reaches the root through SW3 for 8 + 19 = 27, so its root port faces SW3 and that port goes to forwarding. SW7 now costs 27 + 19 = 46, more than SW8's 42. So on SW7–SW8 the roles swap: SW8's port forwards and SW7's port blocks.

</details>

### BPDU types and timers

| BPDU | Direction | Use |
| --- | --- | --- |
| Configuration (CBPDU) | From the root outwards | Builds the tree |
| TCN | Switch → root | Reports a topology change |
| TCA | Root → that switch | Acknowledges the TCN |

| Timer | Default | Range |
| --- | --- | --- |
| **Hello** | 2 s | 1–10 s |
| **Forward delay** | 15 s listening + 15 s learning | 4–30 s |
| **Max age** | 20 s (10 × hello) | 6–40 s |

The root sends a BPDU every 2 s. In 802.1D, other switches only relay BPDUs they receive on their root port.

### Port states

| State | Data frames | Learns MACs | BPDUs |
| --- | --- | --- | --- |
| **Blocking** | No | No | Receives only |
| **Listening** | No | No | Sends and receives |
| **Learning** | No | Yes | Sends and receives |
| **Forwarding** | Yes | Yes | Yes |
| **Disabled** | No | No | No (admin shut) |

A blocked port that must forward goes: blocking (max age 20 s) → listening (15 s) → learning (15 s) → forwarding. **Convergence = 20 + 15 + 15 = 50 s.** A blocked port that hears no BPDU before max age goes down.

### PortFast, UplinkFast, BPDU guard

- **PortFast**: only on ports to **users** (PCs, servers). The port goes straight from blocking to forwarding, so users never wait 50 s.
- **UplinkFast**: only between **switches**. Convergence drops below 6 s.
- **BPDU guard**: protects a user port. If a BPDU arrives, for example from an intruder's switch claiming to be root, the port is blocked at once.

```
Sw(config)# interface fa0/1
Sw(config-if)# spanning-tree portfast
Sw(config)# interface range fa0/1-10
Sw(config-if-range)# spanning-tree portfast
```

### STP modes on Cisco switches

| Mode | Idea |
| --- | --- |
| **CST** (Common STP) | One tree for all VLANs, works on any switch |
| **PVST / PVST+** | One tree per VLAN. PVST+ also accepts non-Cisco BPDUs. Cisco default |
| **Rapid PVST+** | RSTP per VLAN |
| **MSTP** | Several VLANs share one tree, to save CPU |

### Rapid STP (RSTP)

Classic STP takes 30 to 50 s, and blocking and listening ports look the same from outside. RSTP (802.1D-2004, first published as 802.1w) fixes both.

- Max age becomes **3 × hello = 6 s** instead of 20 s.
- Listening and learning merge: states are **discarding → learning → forwarding**.
- **Convergence: up to 6 + 15 = 21 s.**
- Every switch sends its own BPDU every hello, even without one from the root.

RSTP gives each port a **role**, separate from its state:

| Role | Meaning |
| --- | --- |
| Root port | Best path to the root |
| Designated port | Best port on its segment |
| **Alternate** port | Spare for the root port: another path to the root, forwards at once if the RP fails |
| **Backup** port | Spare for a designated port |

Alternate and backup ports replace the old blocked role. No new calculation is needed when they take over.

An **edge port** goes to a user and always forwards, like PortFast. Links are **P2P** (exactly two switches) or **shared** (several switches).

```
Switch(config)# spanning-tree mode rapid-pvst
Sw1(config)# spanning-tree vlan 1 root primary
Sw2(config)# spanning-tree vlan 1 root secondary
```

`root primary` makes Sw1 the root of VLAN 1. `root secondary` makes Sw2 its replacement.

<details><summary>Check yourself</summary>

Two switches are both 38 from the root on a shared segment. Switch P has priority 32768 and MAC `…0A`. Switch Q has priority 4096 and MAC `…FF`. Whose port is designated?

Q's. Priority is compared before the MAC, and 4096 < 32768.

</details>

### Common mistakes

- **Making the highest priority the root.** The **lowest** Bridge ID wins.
- **Comparing MACs before priorities.** Priority comes first. The MAC only breaks a tie.
- **Giving the root switch a root port.** The root has none: all its ports are designated.
- **Taking the cost of one link only.** A root port uses the **sum** of the costs along the whole path to the root.
- **Choosing the designated port by Bridge ID first.** First compare the two switches' costs to the root. The Bridge ID only breaks a tie.
- **Thinking a blocked port is deaf.** It still receives BPDUs, which is how it knows when to take over.
- **Giving 30 s for classic convergence from blocking.** Count max age too: 20 + 15 + 15 = 50 s.
- **Putting PortFast between switches.** PortFast is for user ports. UplinkFast is for links between switches.

### In one sentence

STP elects the lowest Bridge ID as root, keeps each switch's cheapest path to it and one designated port per segment, and blocks the rest.

## Learn (beginner)

### What you will be able to do

- Explain why redundant links cause loops.
- Elect the root switch from priorities and MAC addresses.
- Find the root port of each switch by adding link costs.
- Find the designated port of each segment and the blocked ports.
- Give the port states and the convergence time of STP and RSTP.

### Step 1: why a spare cable is a problem

Switches are linked with **extra cables**, so one broken cable does not cut the network. But extra cables make a **loop**.

Take three switches in a triangle. A switch floods a broadcast on all its other ports. Each neighbour floods it again, and it comes back, round and round, forever. Ethernet frames have no counter that stops them. The copies pile up until the network is full: a **broadcast storm**.

The fix is to keep one link **switched off logically**, and turn it on only if another link breaks. That is the job of the **Spanning Tree Protocol** (STP, IEEE 802.1D). It runs by itself on every switch.

<details><summary>Try it: why not just remove the spare cable?</summary>

Then one broken cable cuts the network. STP keeps the spare ready and turns it on when needed.

</details>

### Step 2: elect the boss (the root switch)

Every switch has a **Bridge ID** = **priority** + **MAC address**. The default priority is **32768**.

The switch with the **lowest** Bridge ID becomes the **root**. Compare like this:

1. Lowest **priority** wins.
2. If priorities are equal, the lowest **MAC** wins.

Switches compare IDs by sending each other **BPDUs**, small messages in Ethernet frames. PCs ignore them.

<details><summary>Try it: S1 has priority 32768 and MAC 00-05. S2 has priority 28672 and MAC 00-09. Who is root?</summary>

S2. Priority is compared first, and 28672 < 32768. The MAC does not matter here.

</details>

### Step 3: each switch picks its way to the boss (root port)

Each link has a **cost** that depends on its speed:

| Speed | Cost |
| --- | --- |
| 10 Mb/s | 100 |
| 100 Mb/s | 19 |
| 1 Gb/s | 4 |
| 10 Gb/s | 2 |

Faster link, lower cost. The cost of a path is the **sum** of its links. Every switch except the root picks **one root port (RP)**: the port with the cheapest path to the root. It is like taking the fastest route home, not the shortest-looking one.

If two paths cost the same, take the one through the neighbour with the lowest Bridge ID. If both paths go to the same neighbour (two cables between the same two switches), take the cable plugged into the neighbour's lowest port number.

<details><summary>Try it: S3 reaches the root directly over 100 Mb/s, or through S4 over two 1 Gb/s links. Which is its root port?</summary>

The port to S4. Direct costs 19. Through S4 costs 4 + 4 = 8.

</details>

<details><summary>Try it: B has two 100 Mb/s cables to the root A. One goes from A's port 1 to B's port 3, the other from A's port 2 to B's port 4. Which is B's root port?</summary>

Port 3. Both paths cost 19 and both go to A, so the Bridge ID cannot decide. The next rule looks at the neighbour's port: A's port 1 is lower than its port 2, so B keeps the cable from port 1, which arrives on its port 3. B's port 4 is blocked.

</details>

### Step 4: one guard per cable (designated port), block the rest

A **segment** is one cable between two switches (or a hub with everything on it). On each segment, exactly one port is **designated (DP)**: the port of the switch that is closer to the root.

- All ports of the root are designated (their cost is 0).
- If both switches on a segment have the same cost to the root, the lower Bridge ID wins.
- A port to a PC is designated too.

Every port between switches that is neither a root port nor a designated port is **blocked**.

Root ports and designated ports **forward**. Blocked ports do not, but they keep listening to BPDUs.

<details><summary>Try it: on the cable between S2 (cost 19 to the root) and S3 (cost 8), which port is designated?</summary>

S3's, because 8 < 19.

</details>

### Step 5: how a port wakes up (states and timers)

A port goes through states:

| State | Sends data | Learns MACs |
| --- | --- | --- |
| Blocking | No | No |
| Listening | No | No |
| Learning | No | Yes |
| Forwarding | Yes | Yes |

The root sends a BPDU every **2 s** (hello). If a blocked port hears nothing for **20 s** (max age), it moves on: **15 s** listening, **15 s** learning, then forwarding. Total: **20 + 15 + 15 = 50 s**.

<details><summary>Try it: in which state does a port fill the MAC table without sending data?</summary>

Learning.

</details>

### Step 6: going faster

- **PortFast**: on a port to a PC, skip the waiting and forward at once.
- **BPDU guard**: if a BPDU arrives on a PC port, block it. It stops someone plugging in a switch that claims to be root.
- **UplinkFast**: between switches, recovery in under 6 s.
- **RSTP** (Rapid STP): max age is 3 × hello = 6 s, states are discarding, learning, forwarding, and convergence takes up to **21 s**. An **alternate** port is a ready spare for the root port.

<details><summary>Try it: which feature belongs on the port of a classroom PC?</summary>

PortFast, ideally with BPDU guard.

</details>

### Exam recipe: elect the spanning tree

1. **Root**: lowest priority, then lowest MAC. Write it down.
2. **Root ports**: for every other switch, list each path to the root and add the costs. The cheapest path gives the RP. Tie: neighbour with the lowest Bridge ID, then the neighbour's lowest port number.
3. **Designated ports**: for every segment between switches, compare the two switches' costs to the root. Lower cost gets the DP. Tie: lower Bridge ID. All ports of the root switch are DP.
4. **Blocked ports**: every switch-to-switch port that is neither RP nor DP.
5. Check: blocked links = links between switches − (number of switches − 1).

### Exam recipe: timer questions

1. Classic STP, from blocking: 20 (max age) + 15 (listening) + 15 (learning) = **50 s**.
2. Classic STP, from listening only: 15 + 15 = **30 s**.
3. RSTP: 6 (max age) + 15 = **21 s** at most.

### Exam-style exercise, solved slowly

**Exercise.** Four switches form a square: S2–S1, S1–S4, S4–S3, S3–S2.

| Switch | Priority | MAC |
| --- | --- | --- |
| S1 | 32768 | 00-0A |
| S2 | 4096 | 00-0C |
| S3 | 32768 | 00-01 |
| S4 | 32768 | 00-0B |

S2–S1 and S1–S4 are 1 Gb/s (cost 4). S3–S2 and S4–S3 are 100 Mb/s (cost 19). Find the root, the root ports, the designated ports and the blocked port.

Follow the answer on the drawing with Next. The number on a link is its cost.

```graph
S2 switch at 0 0 "4096 · 00-0C"
S1 switch at 3 0 "32768 · 00-0A"
S3 switch at 0 2.4 "32768 · 00-01"
S4 switch at 3 2.4 "32768 · 00-0B"
S2 - S1 4
S1 - S4 4
S4 - S3 19
S3 - S2 19
step: The square: two links at cost 4 (1 Gb/s), two at cost 19 (100 Mb/s). One loop, so one port will be blocked.
step: **Root.** S2 has the lowest priority (4096), so S2 is root, even though S3 has the lowest MAC.
good S2
note S2 root
step: **S1 and S3.** S1 reaches S2 for 4, S3 for 19, both directly. Their root ports face S2.
note S1 4
note S3 19
port S1 S2 RP
port S3 S2 RP
done S2-S1 S3-S2
step: **S4.** Through S1: 4 + 4 = 8. Through S3: 19 + 19 = 38. Its root port faces S1.
note S4 8
port S4 S1 RP
done S1-S4
step: **Designated ports.** Both ports of the root are DP. On S1–S4, S1 is closer (4 against 8): S1's port is DP.
port S2 S1 DP
port S2 S3 DP
port S1 S4 DP
step: **S4–S3.** S4 costs 8, S3 costs 19, so S4's port is DP. S3's port is neither RP nor DP: **blocked**. The loop is cut.
port S4 S3 DP
port S3 S4 BLK
bad S4-S3
```

1. **Root.** S2 has the lowest priority, 4096. S3 has the lowest MAC, but priority comes first. **S2 is root.**
2. **S1's root port.** Directly to S2: 4. Through S4 and S3: 4 + 19 + 19 = 42. **RP: towards S2** (cost 4).
3. **S3's root port.** Directly to S2: 19. Through S4 and S1: 19 + 4 + 4 = 27. **RP: towards S2** (cost 19).
4. **S4's root port.** Through S1: 4 + 4 = 8. Through S3: 19 + 19 = 38. **RP: towards S1** (cost 8).
5. **Segments S2–S1 and S3–S2.** S2 is root, so S2's ports are **DP**.
6. **Segment S1–S4.** S1 costs 4, S4 costs 8. **S1's port is DP.** S4's port is its RP.
7. **Segment S4–S3.** S4 costs 8, S3 costs 19. **S4's port is DP.** S3's port there is neither RP nor DP: **blocked**.

**Answer:** root S2; RPs S1 → S2, S3 → S2, S4 → S1; S3's port towards S4 is blocked. One loop, one blocked port.

### Remember this

- Extra cables make loops and broadcast storms. STP blocks the spare.
- Bridge ID = priority (32768 by default) + MAC. Lowest is root. Priority first.
- Costs 100, 19, 4, 2 for 10 Mb/s, 100 Mb/s, 1 Gb/s, 10 Gb/s, added along the path.
- One RP per non-root switch, one DP per segment, block the rest.
- Classic STP 50 s, RSTP up to 21 s. PortFast for PCs.

## Key points

- Redundant links make loops and broadcast storms. STP (802.1D) blocks spare ports.
- Bridge ID = priority (default 32768) + MAC. Lowest becomes root.
- Steps: root, one RP per switch, one DP per segment, block the rest.
- All root ports and designated ports forward. All ports of the root are DPs.
- Costs: 100 (10 Mb/s), 19 (100 Mb/s), 4 (1 Gb/s), 2 (10 Gb/s), summed along the path.
- Timers: hello 2 s, forward delay 15 + 15 s, max age 20 s. STP convergence 50 s.
- RSTP: discarding/learning/forwarding, alternate and backup roles, about 21 s.
- PortFast and edge ports for users, UplinkFast between switches, BPDU guard against rogue switches.

## Cards

Q: What problem does STP solve?
A: Switching loops and broadcast storms caused by redundant links between switches.

Q: What is a Bridge ID made of?
A: A 2 byte priority (default 32768) and the 6 byte MAC address.

Q: How is the root switch elected?
A: Lowest Bridge ID: lowest priority, then lowest MAC address.

Q: What is a root port?
A: On a non-root switch, the port with the lowest cumulative cost to the root.

Q: How many designated ports per segment?
A: Exactly one: the port on that segment closest to the root.

Q: Which ports of the root switch are designated?
A: All of them.

Q: Cost of a 100 Mb/s link? A 1 Gb/s link?
A: 19 and 4.

Q: Do BPDUs need an IP address?
A: No. They are carried directly in Ethernet frames.

Q: TCN and TCA?
A: TCN: a switch tells the root the topology changed. TCA: the root acknowledges it.

Q: Default hello, forward delay and max age?
A: 2 s, 15 s (per state), 20 s.

Q: STP convergence time for a blocked port?
A: 50 s: max age 20 + listening 15 + learning 15.

Q: In which state does a port learn MAC addresses but not forward data?
A: Learning.

Q: Where do you use PortFast?
A: Only on ports connected to end devices (PCs, servers, printers).

Q: What does BPDU guard do?
A: It blocks a user port as soon as a BPDU arrives on it.

Q: RSTP port states?
A: Discarding, learning, forwarding.

Q: Alternate port versus backup port?
A: Alternate replaces the root port. Backup replaces a designated port.

Q: RSTP max age and convergence?
A: Max age 3 × 2 = 6 s. Convergence up to 6 + 15 = 21 s.

Q: Command to make a switch root of VLAN 1?
A: `spanning-tree vlan 1 root primary`

Q: Which STP mode is the Cisco default?
A: PVST+, one spanning tree per VLAN.

Q: On a link between two switches with no root port on it, what decides the designated port?
A: Each switch's own cost to the root: the lower one wins. Tie: the lower Bridge ID.

Q: A network has N switches and L links between switches. How many links does STP block?
A: L − (N − 1). The tree keeps N − 1 links.

Q: Exam question: what problem appears in a switched network with redundant links and no STP?
A: A layer 2 loop: frames turn forever, broadcast storms, unstable MAC tables, a saturated network.

Q: Two switches both 42 from the root share a link: SW7 (77-77-…) and SW8 (88-88-…). Which port blocks?
A: SW8's port. Same cost, so the higher Bridge ID loses.

## Quiz

### Switches A (priority 32768, MAC 00-11), B (priority 32768, MAC 00-0F), C (priority 36864, MAC 00-01). Which is root?
- [ ] A
- [x] B
- [ ] C
> Priority first: A and B tie at 32768, lower than C. Then the MAC: B's is lower.

### A switch reaches the root through port 1 (cost 19 + 19) or port 2 (cost 4 + 19). Its root port is:
- [ ] Port 1
- [x] Port 2
> 23 < 38.

### Which ports always forward?
- [x] Root ports and designated ports
- [ ] Only root ports
- [ ] Every port of every switch
> Only the leftover ports are blocked.

### In which STP state does a port learn MAC addresses without forwarding data?
- [ ] Listening
- [x] Learning
- [ ] Blocking
> Listening only handles BPDUs.

### Classic STP convergence for a blocked port is:
- [ ] 15 s
- [ ] 30 s
- [x] 50 s
> 20 + 15 + 15.

### Which feature belongs on a port connected to a PC?
- [x] PortFast
- [ ] UplinkFast
- [ ] Root primary
> UplinkFast is for links between switches.

### In RSTP, the spare of a root port is called:
- [ ] Backup port
- [x] Alternate port
- [ ] Edge port
> A backup port is the spare of a designated port.

### In which port states does a switch learn MAC addresses?
- [ ] Blocking and listening
- [x] Learning and forwarding
- [ ] Listening and learning
> Listening only handles BPDUs. Learning fills the MAC table, and forwarding keeps doing it while it sends data.

## Practice

1. Four switches. S1 has priority 4096. S2, S3, S4 have 32768, with MACs S2 < S3 < S4. Links at 100 Mb/s (cost 19): S1–S2, S1–S3, S2–S4, S3–S4. One gigabit link (cost 4): S2–S3. Run STP.
   <details><summary>Solution</summary>

   **Root**: S1, lowest priority.

   **Root ports**:
   - S2: direct 19, via S3 4 + 19 = 23. RP faces S1.
   - S3: direct 19, via S2 23. RP faces S1.
   - S4: via S2 19 + 19 = 38, via S3 38. Tie, so the neighbour with the lower Bridge ID: S2. RP faces S2.

   **Designated ports**:
   - S1–S2 and S1–S3: S1's ports (root).
   - S2–S4: S4's side is a root port, so S2's port is DP.
   - S2–S3: both are 19 from the root. Tie, lower Bridge ID: S2's port is DP.
   - S3–S4: S3 is 19 from the root, S4 is 38. S3's port is DP.

   **Blocked**: S3's port towards S2, and S4's port towards S3. Five links with four switches leave three active links: a tree.

   </details>

2. After that, the link S1–S2 fails. Which path does traffic from S2 to S1 take with classic STP, and how long does it take to recover?
   <details><summary>Solution</summary>

   S2 now reaches S1 through S3 for 4 + 19 = 23, so the path is S2 → S3 → S1. Through S4 it would cost 19 + 19 + 19 = 57, which is worse.

   Two ports change role:

   - S3's port towards S2 was blocked. It now carries S2's traffic, so it becomes DP and must start forwarding.
   - S4 now costs 42 through S2 (23 + 19) but 38 through S3 (19 + 19). Its root port moves to S3, so its port towards S3, blocked until now, starts forwarding. Its port towards S2 becomes the blocked one (S2 costs 23, S4 costs 38, so S2's port is DP).

   Each port that wakes up waits for max age (20 s), then listening (15 s) and learning (15 s): about 50 s. With RSTP it would take about 21 s at most.

   Check: 4 links are left for 4 switches, so 4 − 3 = 1 blocked link, the one between S2 and S4.

   </details>

3. Why is the root usually placed at the distribution layer, not at the access layer?
   <details><summary>Solution</summary>

   All traffic between branches of the tree goes through the root. A root at the access layer would carry other departments' traffic on small links and saturate. The distribution layer sits in the middle with fast links, so the admin lowers its priority (or uses `root primary`) to make it root.

   </details>

4. TD 2, exercise 1. Four switches A, B, C, D. Priorities: A 10, B 8, C 12, D 12. Second identifiers (the MAC part): A 4, B 7, C 5, D 10. Links: A2–B1 cost 19, A1–C1 cost 19, B2–C2 cost 19, A3–D1 cost 2, C3–D2 cost 2. Run STP and say which ports forward.
   <details><summary>Solution</summary>

   **Root**: B, lowest priority (8).

   **Root ports**:
   - A: A2 direct 19, A1 through C 38, A3 through D 2 + 21 = 23. RP **A2**.
   - C: C2 direct 19. RP **C2**.
   - D: D1 through A 2 + 19 = 21, D2 through C 2 + 19 = 21. Tie, so the neighbour with the lower Bridge ID: A (10) beats C (12). RP **D1**.

   **Designated ports**:
   - B1 and B2: ports of the root.
   - A3: D1 is a root port, so A3 is DP.
   - A1–C1: A and C both cost 19. Tie, lower Bridge ID: A. **A1 is DP, C1 is blocked**.
   - C3–D2: C costs 19, D costs 21. **C3 is DP, D2 is blocked**.

   **Forwarding**: B1, B2, A2, A1, A3, C2, C3, D1. **Blocked**: C1 and D2.

   The official correction's last answer lists A1 and C3 as blocked. Its own step 3 found both of them designated, and a designated port always forwards (rule 3 of the course). So A1 and C3 forward, and only C1 and D2 are blocked. Check: 5 links, 4 switches, so 5 − 3 = 2 blocked links.

   </details>

5. TD 2, exercise 2. Five switches; each switch's number is its priority. Links: S1–S3 at 10 Mb/s, S3–S4 at 10 Mb/s, S4–S5 at 10 Mb/s, S3–S5 at 100 Mb/s, S5–S2 at 100 Mb/s. PCs of LAN 1 (with M1) are on S1, PCs of LAN 2 (with M2) are on S2, printers on S4 and S5. Run STP, then give the path of a frame from M1 to M2.
   <details><summary>Solution</summary>

   Costs: 10 Mb/s is 100, 100 Mb/s is 19. **Root**: S1, lowest number.

   | Switch | Cost to root | Root port faces |
   | --- | --- | --- |
   | S3 | 100 | S1 |
   | S5 | 100 + 19 = 119 | S3 |
   | S2 | 119 + 19 = 138 | S5 |
   | S4 | 100 + 100 = 200 (through S5: 219) | S3 |

   **Designated ports**: all of S1's ports; S3 towards S4 and towards S5; S5 towards S2; every port to a PC or a printer.

   **Link S4–S5**: no root port on it. S5 costs 119, S4 costs 200, so S5's port is DP and **S4's port towards S5 is blocked**.

   **Path M1 → M2**: M1 → S1 → S3 → S5 → S2 → M2. The direct S4–S5 link is never used.

   In its step 2, the official correction writes 119 next to S4's root port. 119 is S5's cost. Its own step 3 then uses 200 for S4, which is the right value: 100 + 100 through S3.

   </details>

6. TD 2, exercise 3. Six Cisco switches, all with priority 32769. MACs: Sw1 000D.BDD2.A9E8, Sw2 0001.4218.1E43, Sw3 0090.0C39.3C69, Sw4 0001.C907.582B, Sw5 00D0.BA59.9E18, Sw6 0005.5E4E.C412. Links: Sw1 G0/1–Sw4 G0/1 (cost 4). All the others cost 19: Sw1 F0/1–Sw2 F0/1, Sw1 F0/2–Sw3 F0/2, Sw2 F0/3–Sw3 F0/1, Sw2 F0/2–Sw5 F0/1, Sw3 F0/4–Sw4 F0/2, Sw3 F0/3–Sw5 F0/2, Sw4 F0/1–Sw5 F0/3, Sw4 F0/3–Sw6 F0/1, Sw5 F0/4–Sw6 F0/2. Find the root, root ports, designated ports and blocked ports.
   <details><summary>Solution</summary>

   **Root**: same priority, so compare MACs. 0001.4218… (Sw2) is lower than 0001.C907… (Sw4). **Sw2 is root.**

   Why 32769 and not 32768? Cisco switches add the VLAN number to the priority, here VLAN 1: 32768 + 1. The revision QCM calls this part the extended system ID. Every switch gets the same + 1, so the comparison does not change.

   | Switch | Cost to root | Root port |
   | --- | --- | --- |
   | Sw1 | 19 | F0/1 |
   | Sw3 | 19 | F0/1 |
   | Sw5 | 19 | F0/1 |
   | Sw4 | 19 + 4 = 23, through Sw1 | G0/1 |
   | Sw6 | 19 + 19 = 38, through Sw5 | F0/2 |

   **Links with no root port on them**, compared with each switch's own cost:
   - Sw1–Sw3: 19 against 19. Tie, lower MAC: Sw1. **Sw3 F0/2 blocked.**
   - Sw3–Sw5: 19 against 19. Tie, lower MAC: Sw3 (0090… < 00D0…). **Sw5 F0/2 blocked.**
   - Sw3–Sw4: Sw3 costs 19, Sw4 costs 23. **Sw4 F0/2 blocked.**
   - Sw4–Sw5: Sw5 costs 19, Sw4 costs 23. **Sw4 F0/1 blocked.**
   - Sw4–Sw6: Sw4 costs 23, Sw6 costs 38. **Sw6 F0/1 blocked.**

   Check: 10 links, 6 switches, so 10 − 5 = 5 blocked links. Found 5.

   The TD correction gives Sw4 the DP on Sw3–Sw4 and Sw4–Sw5. It compares the cost through each port (38 against 38) instead of the switches' own costs. Chapter 2 uses each switch's own cost, so write your costs in the exam to show the method.

   </details>

7. Course example (chapter 2). Switch A is root. Switch B is linked to A by two 100 Mb/s cables: A port 1 to B port 3, and A port 2 to B port 4. Find B's root port, the designated ports and the blocked port.
   <details><summary>Solution</summary>

   **Root**: A, given.

   **B's root port**: both cables cost 19, and both lead to the same neighbour A. Same cost and same Bridge ID, so the course looks at the sending port on A. A's port 1 is lower than its port 2. **B's port 3, facing A's port 1, is the RP.**

   **Designated ports**: A is root, so its ports 1 and 2 are both DP (rule 2 of the course).

   **Blocked**: B's port 4 is neither RP nor DP, so it is blocked. Check: 2 links, 2 switches, so 2 − 1 = 1 blocked link.

   </details>
