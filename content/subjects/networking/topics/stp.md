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

Each link has a cost that depends on its speed. The values used in the TDs:

| Speed | Cost |
| --- | --- |
| 10 Mb/s | 100 |
| 100 Mb/s | 19 |
| 1 Gb/s | 4 |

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

## Key points

- Redundant links make loops and broadcast storms. STP (802.1D) blocks spare ports.
- Bridge ID = priority (default 32768) + MAC. Lowest becomes root.
- Steps: root, one RP per switch, one DP per segment, block the rest.
- All root ports and designated ports forward. All ports of the root are DPs.
- Costs: 100 (10 Mb/s), 19 (100 Mb/s), 4 (1 Gb/s), summed along the path.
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

   S2 now reaches S1 through S3 for 4 + 19 = 23, so the S2–S3 link must forward. S3's port towards S2 was blocked. It waits for max age (20 s), then listening (15 s) and learning (15 s): about 50 s. With RSTP it would take about 21 s at most.

   </details>

3. Why is the root usually placed at the distribution layer, not at the access layer?
   <details><summary>Solution</summary>

   All traffic between branches of the tree goes through the root. A root at the access layer would carry other departments' traffic on small links and saturate. The distribution layer sits in the middle with fast links, so the admin lowers its priority (or uses `root primary`) to make it root.

   </details>
