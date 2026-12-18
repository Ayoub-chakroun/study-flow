---
id: vlan-trunking
title: VLANs, trunks and inter-VLAN routing
lang: en
minutes: 55
tags: [network, vlan, trunk, 802.1q, router-on-a-stick, cisco]
prereqs: [switched-networks]
sources:
  - title: Chapitre 3, les VLAN
    url: https://drive.google.com/file/d/1id59bOyuRqgZp1abwYvw6SYcCpOp6bCn/view
  - title: TD 3 VLAN, correction
    url: https://drive.google.com/file/d/12HRtF5kD561opKUgo9EN-44GbB2ICLWl/view
  - title: TP Configurer les VLAN et le trunking
    url: https://drive.google.com/file/d/1BfY04-OKOMEPE2RDivh71H_3fnIKFXXX/view
  - title: TP Routage inter-VLAN router-on-a-stick
    url: https://drive.google.com/file/d/1J8rhjCqxVGayzT52N2ySjpWZdfN7GgwO/view
---

## Learn

### What a VLAN is

A **VLAN** splits one physical switched network into several **logical** networks. Each VLAN is its own **broadcast domain**.

Two gains:

- **Performance**: smaller broadcast domains mean less useless broadcast traffic.
- **Security**: groups of devices are isolated, and only routing with filters lets them talk.

Two PCs in **different VLANs cannot talk directly** at layer 2. They need **inter-VLAN routing**, by a router or a layer 3 switch.

### Default VLANs

Every port of a Cisco switch starts in **VLAN 1**, the default VLAN. VLANs 1002 to 1005 are reserved (fddi-default, token-ring-default and so on). The VLAN database is saved in **flash** as `vlan.dat`.

### VLAN numbers

A VLAN number, the **VID**, is written on 12 bits, so it goes from 0 to 4095. Numbers 0 and 4095 are reserved.

| Range | Numbers | Notes |
| --- | --- | --- |
| Standard (normal) | 1 to 1005 | Saved in `vlan.dat`. You can create 2 to 1001. |
| Reserved inside it | 1 and 1002 to 1005 | Exist from the start and cannot be deleted |
| Extended | 1006 to 4094 | Saved in the running configuration, for large networks |

### How a device is put in a VLAN

The course gives three ways, one per layer:

- **By port** (layer 1): the switch port decides. Plug the PC into another port and its VLAN can change. This is the usual way on Cisco.
- **By MAC address** (layer 2): the switch looks up the PC's MAC address in a table. The PC keeps its VLAN wherever it plugs in.
- **By subnet or protocol** (layer 3): the VLAN follows the IP subnet or the protocol carried by the frame.

A VLAN set by hand on a port is **static**. A VLAN picked from a table that follows the device (MAC, subnet) is **dynamic**.

### Kinds of VLAN on a Cisco switch

| Kind | What it carries |
| --- | --- |
| **Data VLAN** | User traffic. It splits users into groups. Also called user VLAN. |
| **Default VLAN** | VLAN 1. Every port starts in it. |
| **Native VLAN** | Untagged frames on a trunk. VLAN 1 until you change it. |
| **Management VLAN** | Traffic to manage the switch (SSH, Telnet, HTTPS, SNMP), through an SVI. VLAN 1 until you change it. |
| **Voice VLAN** | IP phone traffic, which needs priority and less than 150 ms of delay. |

Good practice: move the native and management VLANs off VLAN 1, and give them different numbers. Keep voice and management traffic out of the data VLANs.

### Access ports and trunk ports

- An **access** port belongs to one VLAN and connects an end device.
- A **trunk** port carries **several VLANs** on one link, between switches or to a router.

On a trunk, **IEEE 802.1Q** tags each frame with its VLAN number, so VLANs stay separate. Frames of the **native VLAN** travel untagged. Both ends of a trunk must use the same native VLAN.

The course calls the native VLAN of a trunk port its **PVID** (port VLAN ID). An untagged frame that arrives on the trunk is put in that VLAN. With `switchport trunk native vlan 666`, the PVID is 666.

<figure class="fig">
<svg viewBox="0 0 340 402" role="img" aria-label="PC-A and PC-B in VLAN 10 across a trunk">
<path class="f-line" style="stroke-width:7" d="M100,148 V238"/>
<path class="f-line" d="M100,50 V118 M100,268 V352"/>
<rect class="f-a" x="25" y="4" width="150" height="46" rx="6"/>
<text class="f-b" x="100" y="24.4">PC-A</text>
<text class="f-xs" x="100" y="40.4">VLAN 10</text>
<rect class="f-a" x="25" y="118" width="150" height="30" rx="6"/>
<text class="f-b" x="100" y="138.4">S1</text>
<rect class="f-a" x="25" y="238" width="150" height="30" rx="6"/>
<text class="f-b" x="100" y="258.4">S2</text>
<rect class="f-a" x="25" y="352" width="150" height="46" rx="6"/>
<text class="f-b" x="100" y="372.4">PC-B</text>
<text class="f-xs" x="100" y="388.4">VLAN 10</text>
<text class="f-s f-ink" x="118" y="90.9">access F0/6</text>
<text class="f-s f-ink f-b" x="118" y="188.0">trunk F0/1</text>
<text class="f-s" x="118" y="206.0">VLANs 10, 20, 99</text>
<text class="f-s f-ink" x="118" y="315.9">access F0/18</text>
</svg>
</figure>
<p class="caption">PC-A and PC-B share VLAN 10 across two switches thanks to the trunk.</p>

### ISL and 802.1Q

Two protocols can tag frames on a trunk:

| | **ISL** | **IEEE 802.1Q** |
| --- | --- | --- |
| Owner | Cisco only | Open standard, every vendor |
| How it marks a frame | Wraps the whole frame in a new 26-byte header and a 4-byte trailer | Inserts a 4-byte tag inside the frame |
| Native VLAN | No | Yes, sent untagged |
| Today | Obsolete | Used everywhere |

### Inside the 802.1Q tag

The 4-byte tag sits right after the source MAC address, before the Type field. The frame has changed, so the switch computes a new FCS.

| Field | Size | Meaning |
| --- | --- | --- |
| TPID | 16 bits | Always 0x8100. It says "a tag follows". |
| PRI | 3 bits | Priority 0 to 7 (802.1p), used for voice |
| CFI | 1 bit | Usually 0 |
| VID | 12 bits | The VLAN number |

PRI, CFI and VID together make the 16-bit **TCI**. PRI and CFI fill exactly the first hex digit of the TCI. So the VLAN number is the **last three hex digits**.

### Worked example: read the VLAN in a capture

**Task** (like TD 3 exercise 3): a capture shows the tag bytes `81 00 A0 14`. Give the priority and the VLAN.

**Step 1: is it a tag?** The first two bytes are `81 00`, the TPID. So this is an 802.1Q frame.

**Step 2: split the TCI.** The TCI is 0xA014, in binary 1010 0000 0001 0100.

**Step 3: priority.** PRI is the first 3 bits: 101 = **5**. CFI is the next bit: 0.

**Step 4: VLAN.** VID is the last 12 bits, 0x014 = 1 × 16 + 4 = **20**.

So the priority is 5 and the VLAN is **20**. In TD 3 the VID field reads 0x020, so the VLAN is 2 × 16 + 0 = **32**.

<details><summary>Check yourself</summary>

The TCI is 0x0063. Which VLAN, and which priority?

The last three hex digits are 063, so the VLAN is 6 × 16 + 3 = 99. The first digit is 0, so the priority is 0.

</details>

### Creating VLANs and assigning ports

```
S1(config)# vlan 10
S1(config-vlan)# name Operations
S1(config-vlan)# vlan 99
S1(config-vlan)# name Management
S1(config-vlan)# end

S1(config)# interface f0/6
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
```

Unused ports go into a "parking lot" VLAN and are shut down:

```
S1(config)# interface range f0/2-5, f0/7-24, g0/1-2
S1(config-if-range)# switchport mode access
S1(config-if-range)# switchport access vlan 20
S1(config-if-range)# shutdown
```

### The management interface (SVI)

A switch gets an IP address on a virtual VLAN interface (an **SVI**), only for management. The TP moves it from VLAN 1 to VLAN 99:

```
S1(config)# interface vlan 1
S1(config-if)# no ip address
S1(config-if)# interface vlan 99
S1(config-if)# ip address 192.168.1.11 255.255.255.0
S1(config-if)# no shutdown
```

`show ip interface brief` may then show `Vlan99 … up down`. The SVI is enabled, but no active port in VLAN 99 carries it yet.

<details><summary>Check yourself (chapter 3 example)</summary>

The switch's management address is on `interface vlan 1`. Your PC is plugged into an access port of VLAN 10, and pings that address. Does it work? And if the port were in VLAN 1?

From VLAN 10 the ping fails. The SVI belongs to VLAN 1, and the switch keeps VLAN 10 frames inside VLAN 10. From a port in VLAN 1 the ping works, because the PC and the SVI share a VLAN.

</details>

### Configuring a trunk

The command goes on **both ends** of the link:

```
S1(config)# interface f0/1
S1(config-if)# switchport mode trunk
S1(config-if)# switchport trunk native vlan 8
S1(config-if)# switchport trunk allowed vlan 3,4,8
```

Before the trunk exists, PC-A and PC-B (both VLAN 10, same subnet) cannot ping. The link F0/1 is still an access port in VLAN 1. After the trunk, they can, if the VLAN exists on both switches and is allowed on the trunk.

### DTP: how a port turns into a trunk

Cisco switches can agree on a trunk by themselves with **DTP** (Dynamic Trunking Protocol), a Cisco protocol. Each port has a mode, and the pair of modes decides the link:

| One end \ other end | trunk | dynamic desirable | dynamic auto | access |
| --- | --- | --- | --- | --- |
| **trunk** | Trunk | Trunk | Trunk | Error |
| **dynamic desirable** | Trunk | Trunk | Trunk | Access |
| **dynamic auto** | Trunk | Trunk | Access | Access |
| **access** | Error | Access | Access | Access |

A port in dynamic auto only waits to be asked. So two ports in dynamic auto give an **access** link, since neither one asks. Many Cisco switches ship in dynamic auto, which is why links between new switches stay access ports.

Good practice: set trunks by hand with `switchport mode trunk`, and turn DTP off with `switchport nonegotiate`. Turn it off too when the other end is not a Cisco device, and on ports facing users, where a forged DTP message could open a trunk.

### A few more commands

```
S(config)# vlan 101,102-107                   ! several VLANs at once
S(config)# no vlan 100                        ! deletes only VLAN 100
S(config-if)# no switchport access vlan 30    ! the port goes back to VLAN 1
S# show interfaces f0/1 switchport            ! mode, access VLAN, voice VLAN
S# show vlan id 10
S# show vlan name Students
```

- After `no vlan 100`, the ports of VLAN 100 do not move to VLAN 1. They stay tied to the deleted VLAN and become **inactive** until you give them another VLAN.
- If you put a port in a VLAN that does not exist yet, the switch prints "% Access VLAN does not exist. Creating vlan 30" and creates it.

A port can carry a PC and an IP phone plugged behind each other, with one VLAN each:

```
S(config)# interface f0/18
S(config-if)# switchport mode access
S(config-if)# switchport access vlan 20       ! data VLAN, for the PC
S(config-if)# mls qos trust cos               ! trust the phone's priority
S(config-if)# switchport voice vlan 150       ! voice VLAN, for the phone
```

### Verification commands

| Command | Shows |
| --- | --- |
| `show vlan brief` | VLANs and their access ports |
| `show interfaces trunk` | Trunk ports, mode, encapsulation, native VLAN, allowed VLANs |
| `show ip interface brief` | Interfaces, IP addresses, status |
| `show flash:` | Whether `vlan.dat` exists |
| `delete vlan.dat` | Resets the VLAN database (confirm twice) |
| `copy running-config startup-config` | Saves the configuration |

### Inter-VLAN routing: router-on-a-stick

One router interface is linked to a **trunk** port of the switch. It is split into **sub-interfaces**, one per VLAN. Each sub-interface uses 802.1Q and is the **default gateway** of its VLAN.

```
R1(config)# interface g0/0/1
R1(config-if)# no shutdown
R1(config)# interface g0/0/1.3
R1(config-subif)# description Management
R1(config-subif)# encapsulation dot1Q 3
R1(config-subif)# ip address 192.168.3.1 255.255.255.0
R1(config)# interface g0/0/1.4
R1(config-subif)# encapsulation dot1Q 4
R1(config-subif)# ip address 192.168.4.1 255.255.255.0
R1(config)# interface g0/0/1.8
R1(config-subif)# encapsulation dot1Q 8 native
```

The native VLAN sub-interface has **no IP address**. A packet from PC-B (VLAN 4) to PC-A (VLAN 3) goes up the trunk tagged 4, is routed by R1, and comes back tagged 3. `tracert` from PC-B shows `192.168.4.1`, then `192.168.3.3`.

<figure class="fig">
<svg viewBox="0 0 340 295" role="img" aria-label="Router on a stick: VLAN 4 to VLAN 3">
<rect class="f-a" x="3" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="42" y="21.7">PC-B</text>
<text class="f-xs" x="42" y="37.7">VLAN 4</text>
<rect class="f-a" x="88" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="128" y="21.7">Switch</text>
<text class="f-xs" x="128" y="37.7">trunk</text>
<rect class="f-a" x="173" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="212" y="21.7">R1</text>
<text class="f-xs" x="212" y="37.7">G0/0/1</text>
<rect class="f-a" x="258" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="298" y="21.7">PC-A</text>
<text class="f-xs" x="298" y="37.7">VLAN 3</text>
<path class="f-conn f-dash" d="M42,48 V293 M128,48 V293 M212,48 V293 M298,48 V293"/>
<text class="f-s f-ink f-halo" x="85" y="79.0">frame to gateway</text>
<text class="f-s f-ink f-halo" x="85" y="96.0">192.168.4.1</text>
<path class="f-line" d="M42,108 L117.5,108"/>
<polygon class="f-head" points="125.5,108 114.5,102 114.5,114"/>
<text class="f-s f-ink f-halo" x="170" y="139.0">tagged VLAN 4 on the</text>
<text class="f-s f-ink f-halo" x="170" y="156.0">trunk</text>
<path class="f-line" d="M128,168 L202.5,168"/>
<polygon class="f-head" points="210.5,168 199.5,162 199.5,174"/>
<text class="f-s f-ink f-halo" x="170" y="199.0">routed, tagged VLAN 3</text>
<path class="f-line" d="M212,211 L137.5,211"/>
<polygon class="f-head" points="129.5,211 140.5,205 140.5,217"/>
<text class="f-s f-ink f-halo" x="212" y="242.0">untagged on the access</text>
<text class="f-s f-ink f-halo" x="212" y="259.0">port</text>
<path class="f-line" d="M128,271 L287.5,271"/>
<polygon class="f-head" points="295.5,271 284.5,265 284.5,277"/>
</svg>
</figure>
<p class="caption">One physical link, two trips: up in VLAN 4, down in VLAN 3.</p>

<details><summary>Check yourself</summary>

In the TP, `show interfaces trunk` on S1 lists F0/1 but not F0/5, the port to the router, even though F0/5 is configured as a trunk. Why?

The router's G0/0/1 is still shut down, so the link is down. A trunk only appears once the link is up. After `no shutdown` on R1, F0/5 shows up.

</details>

### Other ways to route between VLANs

| Method | How | Limit |
| --- | --- | --- |
| **Legacy** | One router port per VLAN, each wired to an access port | You run out of router ports fast |
| **Router-on-a-stick** | One trunk link, one sub-interface per VLAN | One link carries all the traffic between VLANs |
| **Layer 3 switch** | One SVI per VLAN as gateway, with `ip routing` | Costs more, but routes in hardware, so it is the fastest |

On a layer 3 switch:

```
S(config)# ip routing
S(config)# interface vlan 10
S(config-if)# ip address 192.168.10.1 255.255.255.0
S(config-if)# no shutdown
S(config)# interface vlan 20
S(config-if)# ip address 192.168.20.1 255.255.255.0
S(config-if)# no shutdown
```

PCs of VLAN 10 use 192.168.10.1 as gateway. An SVI only comes up if its VLAN exists and at least one port of that VLAN is up. With `no switchport`, a port of a layer 3 switch becomes a **routed port**. It gets an IP address like a router port and belongs to no VLAN.

### Worked example: why can't the two PCs ping?

**Task** (exam style): PC-A (192.168.10.3/24) is on S1 F0/6, PC-B (192.168.10.4/24) on S2 F0/18. Both ports are access ports in VLAN 10. S1 F0/1 and S2 F0/1 are linked. PC-A cannot ping PC-B. Find the cause.

**Step 1: same VLAN and same subnet?** Both in VLAN 10, both in 192.168.10.0/24. No router is needed.

**Step 2: does VLAN 10 exist on both switches?** `show vlan brief` on each lists VLAN 10 with the right port. Yes.

**Step 3: is the link a trunk?** `show interfaces trunk` on S1 lists F0/1, mode on, 802.1q, native VLAN 1. Yes.

**Step 4: is VLAN 10 allowed on the trunk?** The same output says "Vlans allowed on trunk: 20,99". VLAN 10 is missing: **this is the cause**.

**Step 5: fix it** on both ends:

```
S1(config)# interface f0/1
S1(config-if)# switchport trunk allowed vlan add 10
```

**Check the result.** `show interfaces trunk` now lists 10,20,99 and the ping works.

### Exam example: four VLANs on three switches (TD 3, exercises 4 and 5)

S1 sits in the middle. Its G0/1 goes to S2 G0/1 and its G0/2 goes to S3 G0/2. On S2 and S3, ports F0/1, F0/2 and F0/3 connect PCs of VLAN 11 (Etudiants), 12 (Enseignants) and 13 (Invites). VLAN 88 is Management. The task is to configure it all, with VLAN 88 as native VLAN on the trunks.

The TD calls two of these PCs PC-A and PC-B, and its addressing table puts them in different VLANs. The labels Q1 to Q7 below are the TD's own question numbers.

```graph
S1 switch at 2 0
S2 switch at 0.6 1.5
S3 switch at 3.4 1.5
PC1 pc at -0.2 3
PC2 pc at 0.6 3
PC3 pc at 1.4 3
PC4 pc at 2.6 3
PC5 pc at 3.4 3
PC6 pc at 4.2 3
S1:G0/1 - S2:G0/1
S1:G0/2 - S3:G0/2
S2 - PC1
S2 - PC2
S2 - PC3
S3 - PC4
S3 - PC5
S3 - PC6
step: **Q1 and Q2.** Out of the box every port is in VLAN 1, so the six PCs share one broadcast domain.
port PC1 S2 1
port PC2 S2 1
port PC3 S2 1
port PC4 S3 1
port PC5 S3 1
port PC6 S3 1
step: **Q3 to Q6.** Create VLANs 11, 12, 13 and 88 on all three switches. On S2 and S3, F0/1 goes to VLAN 11, F0/2 to 12, F0/3 to 13.
port PC1 S2 11
port PC2 S2 12
port PC3 S2 13
port PC4 S3 11
port PC5 S3 12
port PC6 S3 13
step: **Q7.** The links between switches are still access ports in VLAN 1. So PC1 and PC4, both in VLAN 11, can't reach each other yet.
bad S1-S2 S1-S3
note S1-S2 VLAN 1
note S1-S3 VLAN 1
step: **Exercise 5.** G0/1 and G0/2 become trunks: native VLAN 88, allowed 11, 12, 13 and 88. PC1 reaches PC4 now. PC1 and PC2 still need a router.
plain S1-S2 S1-S3
good S2-PC1 S1-S2 S1-S3 S3-PC4
note S1-S2 trunk
note S1-S3 trunk
note S1 native 88
```

**Q1 and Q2. Default configuration? Can PC-A and PC-B talk?** Every port is in VLAN 1, the default VLAN. So before any change, all PCs share one broadcast domain, and PC-A and PC-B can talk: they are both in VLAN 1.

**Q3 and Q4. Create the VLANs, then check them.** On all three switches, S1 included:

```
S1(config)# vlan 11
S1(config-vlan)# name Etudiants
S1(config-vlan)# vlan 12
S1(config-vlan)# name Enseignants
S1(config-vlan)# vlan 13
S1(config-vlan)# name Invites
S1(config-vlan)# vlan 88
S1(config-vlan)# name Management
```

Why on S1 too? It has no PC, but frames of VLANs 11 to 13 pass through it. A switch drops frames of a VLAN it does not know. Check with `show vlan`.

**Q5 and Q6. Assign the access ports, then check them.** On S2, and the same on S3:

```
S2(config)# interface fa0/1
S2(config-if)# switchport mode access
S2(config-if)# switchport access vlan 11
S2(config-if)# interface fa0/2
S2(config-if)# switchport mode access
S2(config-if)# switchport access vlan 12
S2(config-if)# interface fa0/3
S2(config-if)# switchport mode access
S2(config-if)# switchport access vlan 13
```

Check with `show vlan brief`: F0/1 is listed under VLAN 11, F0/2 under 12, F0/3 under 13.

**Q7. Why can PC-A and PC-B no longer ping?** They are now in different VLANs, so in different broadcast domains, and there is no router. Also, the links between the switches are still access ports in VLAN 1. So even two PCs of VLAN 11, one on S2 and one on S3, cannot reach each other yet.

**Exercise 5. Configure the trunks with native VLAN 88.**

```
S1(config)# interface range g0/1-2
S1(config-if-range)# switchport mode trunk
S1(config-if-range)# switchport trunk native vlan 88
S1(config-if-range)# switchport trunk allowed vlan 11,12,13,88
```

S2 on G0/1 and S3 on G0/2 get the same three commands. The reasons, one per line:

- `mode trunk` on both ends, because two ports in dynamic auto would stay access.
- The same native VLAN on both ends, or the switches report a native VLAN mismatch.
- The correction writes `allowed vlan 11,12,13`. That is enough for the PCs. But VLAN 88 is then blocked on the trunks, so a management address in VLAN 88 could not cross. Adding 88 costs nothing.

Now `show interfaces trunk` on S1 lists G0/1 and G0/2, mode on, native 88, VLANs 11,12,13,88. Two PCs of the same VLAN on S2 and S3 now ping. PCs of different VLANs still cannot: that needs routing.

Cisco advises a native VLAN that is not the management VLAN. TD 3 exercise 6 does it that way: native 99, management 88.

### Common mistakes

- **Thinking two VLANs can talk without a router.** Each VLAN is its own broadcast domain. They need inter-VLAN routing.
- **Putting an IP address on the native VLAN sub-interface.** In the TP it has none: only `encapsulation dot1Q 8 native`.
- **Forgetting `no shutdown` on the router's physical port.** The sub-interfaces stay down until the physical port is up.
- **Using different native VLANs on the two ends.** They must match.
- **Giving the PCs the wrong gateway.** Each PC's gateway is the address of its own VLAN's sub-interface.
- **Taking the SVI for a router.** On a layer 2 switch the VLAN 99 interface is only for managing the switch.
- **Trying to delete VLAN 1.** It is the default VLAN and cannot be deleted.
- **Creating the VLANs only on the switches that have PCs.** A switch in the middle drops frames of a VLAN it does not know.
- **Leaving a needed VLAN out of the allowed list.** The native or management VLAN is then dropped on the trunk.
- **Counting on DTP.** Two ports in dynamic auto stay access ports. Write `switchport mode trunk`.
- **Reading the whole TCI as the VLAN number.** Only the last 12 bits, the last three hex digits, are the VID.
- **Thinking `no vlan 100` moves its ports to VLAN 1.** They stay tied to the deleted VLAN and go inactive.

### In one sentence

VLANs split a switch into broadcast domains, 802.1Q trunks carry several VLANs on one link, and a router with one sub-interface per VLAN lets them talk.

## Learn (beginner)

### What you will be able to do

- Say what a VLAN is and what it improves.
- Tell an access port from a trunk port, and say what the native VLAN is.
- Write the commands that create VLANs, assign ports and build a trunk.
- Configure router-on-a-stick and give each PC its gateway.
- Check step by step why two PCs cannot ping.

### Step 1: one switch, several separate networks

Without VLANs, every PC on a switch hears every broadcast. A **VLAN** splits one physical switch into several **logical** networks. Each VLAN is its own **broadcast domain**.

Think of one building with several companies. They share the walls and the cables, but each company has its own locked floor. A message shouted on one floor stays on that floor.

Two gains: **less broadcast traffic** (performance) and **separated groups** (security). Two PCs in different VLANs cannot talk directly, even on the same switch.

<details><summary>Try it: PC1 is in VLAN 10 and PC2 in VLAN 20, on the same switch. Can PC2 hear PC1's broadcast?</summary>

No. Each VLAN is its own broadcast domain.

</details>

### Step 2: the default VLAN

On a new Cisco switch, every port is in **VLAN 1**, the default VLAN. VLANs **1002 to 1005** are reserved. The list of VLANs is saved in flash, in the file **`vlan.dat`**.

<details><summary>Try it: you erase the startup configuration, but your VLANs come back after a reboot. Why?</summary>

They live in `vlan.dat`, not in the startup configuration. `delete vlan.dat` removes them.

</details>

### Step 3: access ports and trunk ports

- An **access port** belongs to **one VLAN**. A PC or a printer plugs into it.
- A **trunk port** carries **several VLANs** on one cable, between two switches or to a router.

On a trunk, the switch adds a small **802.1Q tag** to each frame with its VLAN number, like a coloured sticker on a parcel. The other switch reads the sticker and keeps the VLANs apart. One VLAN travels **without** a tag: the **native VLAN**. Both ends must agree on it.

<details><summary>Try it: which kind of port connects a PC?</summary>

An access port.

</details>

### Step 4: create VLANs and put ports in them

```
S1(config)# vlan 10
S1(config-vlan)# name Operations
S1(config-vlan)# exit
S1(config)# interface f0/6
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
```

Read it as: create VLAN 10 and name it, then make F0/6 an access port in VLAN 10. `interface range f0/2-5` does the same for several ports at once. Unused ports go into a spare VLAN and get `shutdown`.

<details><summary>Try it: which command puts the port in VLAN 10?</summary>

`switchport access vlan 10`.

</details>

### Step 5: build a trunk

On **both** switches, on the port of the link between them:

```
S1(config)# interface f0/1
S1(config-if)# switchport mode trunk
S1(config-if)# switchport trunk native vlan 8
S1(config-if)# switchport trunk allowed vlan 3,4,8
```

`native vlan` sets the untagged VLAN. `allowed vlan` lists the VLANs that may cross. A VLAN missing from that list cannot cross, even if it exists on both switches.

<details><summary>Try it: the trunk allows VLANs 3,4,8. A PC in VLAN 10 on S1 pings a PC in VLAN 10 on S2. Does it work?</summary>

No. VLAN 10 is not allowed on the trunk.

</details>

### Step 6: an address to manage the switch (SVI)

To reach the switch by Telnet or SSH, give it an IP address on a virtual VLAN interface, the **SVI**:

```
S1(config)# interface vlan 99
S1(config-if)# ip address 192.168.1.11 255.255.255.0
S1(config-if)# no shutdown
```

It stays **up/down** until a working port in VLAN 99 exists. The SVI is for management only.

<details><summary>Try it: `show ip interface brief` shows Vlan99 up, protocol down. What is missing?</summary>

An active port (access or trunk) carrying VLAN 99.

</details>

### Step 7: let VLANs talk (router-on-a-stick)

One router port is linked to a **trunk** port of the switch. The router splits its port into **sub-interfaces**, one per VLAN. Each sub-interface reads the tag of its VLAN and is that VLAN's **default gateway**.

```
R1(config)# interface g0/0/1
R1(config-if)# no shutdown
R1(config)# interface g0/0/1.3
R1(config-subif)# encapsulation dot1Q 3
R1(config-subif)# ip address 192.168.3.1 255.255.255.0
```

A packet from VLAN 4 to VLAN 3 goes up the trunk tagged 4, is routed by R1, and comes back down tagged 3. One cable, two trips.

<details><summary>Try it: what gateway does a PC in VLAN 3 use?</summary>

192.168.3.1, the address of sub-interface g0/0/1.3.

</details>

### Step 8: check your work

| Command | Tells you |
| --- | --- |
| `show vlan brief` | Which VLANs exist and which access ports are in each |
| `show interfaces trunk` | Which ports are trunks, the native VLAN and the allowed VLANs |
| `show ip interface brief` | Interfaces, IP addresses, up or down |

### Exam recipe: "can PC-X ping PC-Y?"

1. Same VLAN? If not, is there a router (or layer 3 switch) with a gateway for each VLAN, and is each PC's gateway right?
2. Same VLAN on two switches: does the VLAN exist on both (`show vlan brief`)?
3. Is the link between them a trunk on both ends (`show interfaces trunk`)?
4. Is the VLAN in the allowed list, and do the native VLANs match?
5. Are the IP addresses in the right subnet?

### Exam recipe: write router-on-a-stick

1. On the switch: create the VLANs, assign the access ports, set the port to the router as a trunk.
2. On the router: `no shutdown` on the physical port.
3. For each VLAN: `interface g0/0/1.N`, `encapsulation dot1Q N`, `ip address` (the gateway).
4. Give each PC the address of its VLAN's sub-interface as gateway.

### Exam recipe: the VLAN number in a capture

1. Find the 4 bytes after the source MAC. If they start with `81 00`, it is an 802.1Q tag.
2. The next 2 bytes are the TCI, four hex digits.
3. Drop the first hex digit. It only holds the priority and the CFI.
4. Convert the last three digits: first × 256 + second × 16 + third.
5. Example: TCI 0x0020 gives 020, so 0 × 256 + 2 × 16 + 0 = **VLAN 32**.

If they ask for the priority: write the first hex digit in binary and keep its first 3 bits.

### Exam recipe: VLANs across several switches

1. Create every VLAN on every switch, even a switch with no PC.
2. Each PC port: `switchport mode access`, then `switchport access vlan N`.
3. Each link between switches: `switchport mode trunk`, with the same native VLAN on both ends.
4. If you write an allowed list, put in every VLAN that must cross, native and management included.
5. Different VLANs still need a router or a layer 3 switch.
6. Justify each command in one line. The DS gives points for the reason, not only the command.

### Exam-style exercise, solved slowly

**Exercise.** On switch S1, VLAN 10 (Sales, 192.168.10.0/24) uses ports F0/2 and F0/3. VLAN 20 (IT, 192.168.20.0/24) uses port F0/4. Router R1's G0/0/1 is linked to S1's F0/1. Write the configuration so the two VLANs can talk, and give each PC's gateway.

Here is the network, and what happens when a Sales PC pings the IT PC once the configuration is in place. Use Next.

```graph
R1 router at 1.5 0
S1 switch at 1.5 1.6
A pc at 0 3.2 "F0/2 · VLAN 10"
B pc at 1.5 3.2 "F0/3 · VLAN 10"
C pc at 3 3.2 "F0/4 · VLAN 20"
R1:G0/0/1 - S1:F0/1
S1 - A
S1 - B
S1 - C
port S1 R1 trunk
step: S1 with its ports: F0/2 and F0/3 in VLAN 10 (Sales), F0/4 in VLAN 20 (IT), and F0/1 a trunk to R1. Without R1, A and C cannot talk.
step: A pings C. C is in another subnet, so A sends to its gateway 192.168.10.1. The frame goes up the trunk with **tag 10** and reaches sub-interface G0/0/1.10.
focus A
good S1-A R1-S1
note R1 .10.1 and .20.1
step: R1 routes the packet to 192.168.20.0/24 and sends it back down the **same trunk** with **tag 20** (sub-interface G0/0/1.20). S1 delivers it on F0/4 only.
plain A S1-A
focus C
good S1-C
done R1-S1
```

1. **Create the VLANs on S1.**

   ```
   S1(config)# vlan 10
   S1(config-vlan)# name Sales
   S1(config-vlan)# vlan 20
   S1(config-vlan)# name IT
   S1(config-vlan)# exit
   ```

2. **Assign the access ports.**

   ```
   S1(config)# interface range f0/2-3
   S1(config-if-range)# switchport mode access
   S1(config-if-range)# switchport access vlan 10
   S1(config-if-range)# interface f0/4
   S1(config-if)# switchport mode access
   S1(config-if)# switchport access vlan 20
   ```

3. **Make the port to the router a trunk.** It must carry both VLANs.

   ```
   S1(config)# interface f0/1
   S1(config-if)# switchport mode trunk
   ```

4. **Wake up the router port.**

   ```
   R1(config)# interface g0/0/1
   R1(config-if)# no shutdown
   ```

5. **One sub-interface per VLAN**, each with the first address of its subnet.

   ```
   R1(config)# interface g0/0/1.10
   R1(config-subif)# encapsulation dot1Q 10
   R1(config-subif)# ip address 192.168.10.1 255.255.255.0
   R1(config-subif)# interface g0/0/1.20
   R1(config-subif)# encapsulation dot1Q 20
   R1(config-subif)# ip address 192.168.20.1 255.255.255.0
   ```

6. **Gateways.** Sales PCs use 192.168.10.1. The IT PC uses 192.168.20.1.

**Answer:** VLANs and access ports on S1, F0/1 as a trunk, `no shutdown` on G0/0/1, sub-interfaces .10 and .20 with `encapsulation dot1Q`, and gateways .10.1 and .20.1.

### Remember this

- A VLAN is a broadcast domain. Different VLANs need a router.
- All ports start in VLAN 1. VLANs are saved in `vlan.dat`.
- Access port: one VLAN, for a PC. Trunk: many VLANs, tagged with 802.1Q, native VLAN untagged.
- A VLAN crosses a trunk only if it is allowed there.
- Router-on-a-stick: trunk link, one `encapsulation dot1Q` sub-interface per VLAN, each the VLAN's gateway.
- Standard VLANs: 1 to 1005 (you create 2 to 1001). Extended: 1006 to 4094.
- 802.1Q tag: 0x8100, then 3 bits of priority, 1 bit CFI, 12 bits of VLAN. The last three hex digits are the VLAN.
- DTP: two ports in dynamic auto stay access. Set trunks by hand.

## Key points

- A VLAN is a broadcast domain. Different VLANs need routing to talk.
- All ports start in VLAN 1. The VLAN database is `vlan.dat` in flash.
- Access port: one VLAN, end device. Trunk port: many VLANs, tagged with 802.1Q.
- The native VLAN is untagged and must match on both ends.
- `switchport mode trunk` goes on both ends of the link.
- Router-on-a-stick: one trunk link, one 802.1Q sub-interface per VLAN, each the VLAN's gateway.
- 802.1Q tag: TPID 0x8100, PRI 3 bits, CFI 1 bit, VID 12 bits. ISL is Cisco only and obsolete.
- Standard VLANs 1 to 1005, extended 1006 to 4094.
- Kinds of VLAN: data, default, native, management, voice. Keep native and management off VLAN 1 and apart.
- Routing between VLANs: legacy, router-on-a-stick, or a layer 3 switch with one SVI per VLAN.

## Cards

Q: What is a VLAN?
A: A logical network inside a switched network. Each VLAN is its own broadcast domain.

Q: Two benefits of VLANs?
A: Better performance (smaller broadcast domains) and better security (isolated groups).

Q: Can two PCs in different VLANs ping each other with only switches?
A: No. They need inter-VLAN routing (router or layer 3 switch).

Q: Default VLAN on a Cisco switch?
A: VLAN 1.

Q: Where is the VLAN database stored?
A: In flash, in the file `vlan.dat`.

Q: Access port versus trunk port?
A: Access: one VLAN, to an end device. Trunk: several VLANs on one link.

Q: Which standard tags frames on a trunk?
A: IEEE 802.1Q.

Q: What is special about the native VLAN?
A: Its frames cross the trunk untagged. Both ends must agree on it.

Q: Commands to put F0/6 in VLAN 10?
A: `switchport mode access` then `switchport access vlan 10`.

Q: Command to check trunks?
A: `show interfaces trunk`

Q: What is an SVI?
A: A virtual VLAN interface (for example `interface vlan 99`) that gives the switch an IP address for management.

Q: Router-on-a-stick in one sentence?
A: One router link to a switch trunk, split into 802.1Q sub-interfaces, one per VLAN, each being that VLAN's gateway.

Q: Sub-interface command for VLAN 3?
A: `encapsulation dot1Q 3`, then the gateway IP address.

Q: Does the native VLAN sub-interface get an IP address?
A: No.

Q: VLAN number ranges?
A: Standard 1 to 1005 (you can create 2 to 1001). Extended 1006 to 4094.

Q: Which VLANs exist from the start and cannot be deleted?
A: VLAN 1 and VLANs 1002 to 1005.

Q: Three ways to put a device in a VLAN?
A: By port (layer 1), by MAC address (layer 2), by subnet or protocol (layer 3).

Q: Five kinds of VLAN on a Cisco switch?
A: Data, default, native, management and voice.

Q: ISL versus 802.1Q?
A: ISL is Cisco only and wraps the whole frame. 802.1Q is a standard and inserts a 4-byte tag.

Q: Fields of the 802.1Q tag?
A: TPID 0x8100 (16 bits), PRI (3 bits), CFI (1 bit), VID (12 bits).

Q: The TCI is 0x0020. Which VLAN?
A: The last three hex digits are 020: 2 × 16 = 32.

Q: Both ends of a link are in dynamic auto. What does the link become?
A: An access link. No trunk forms.

Q: Command that turns DTP off on a port?
A: `switchport nonegotiate`

Q: What happens to the ports of a deleted VLAN?
A: They stay tied to it and become inactive until you give them another VLAN.

Q: Command that sets the phone's VLAN on a port?
A: `switchport voice vlan N`

Q: Three ways to route between VLANs?
A: Legacy (one router port per VLAN), router-on-a-stick, and a layer 3 switch with SVIs.

Q: Command that lets a layer 3 switch route between its SVIs?
A: `ip routing`

Q: What does `no switchport` do on a layer 3 switch port?
A: It turns it into a routed port, with its own IP address and no VLAN.

Q: Which devices make a VLAN network work?
A: Switches, plus a router (or layer 3 switch) to link the VLANs.

Q: What do you set on a PC to put it in a VLAN?
A: Nothing. The PC does not know its VLAN. The switch port decides.

Q: Why do VLANs help security?
A: Groups are kept apart, and traffic between them must cross a router, where the admin lets through only what the policy allows.

Q: With one subnet per VLAN, is a VLAN just a subnet?
A: No. A VLAN splits broadcast domains at layer 2, groups PCs wherever they plug in, and saves switches and cabling.

Q: Name two real cases where VLANs are needed.
A: A broadcast domain grown too big, and fixed cabling while the role of each desk changes.

Q: What is the PVID of a trunk port?
A: Its port VLAN ID: the native VLAN. Untagged frames that arrive on the trunk go into that VLAN.

Q: A school has a teachers VLAN and a students VLAN. How can a student email a teacher?
A: Through a router (or a layer 3 switch) between the two VLANs, as between two separate networks.

## Quiz

### What does a VLAN reduce?
- [ ] The number of collision domains
- [x] The size of broadcast domains
- [ ] The number of MAC addresses
> Each VLAN is a separate broadcast domain.

### PC-A and PC-B are both in VLAN 10 on two switches, linked by an access port in VLAN 1. Can they ping?
- [ ] Yes
- [x] No, the link must be a trunk carrying VLAN 10
> An access port in VLAN 1 only carries VLAN 1.

### Which command shows the VLANs and their ports?
- [x] `show vlan brief`
- [ ] `show interfaces trunk`
- [ ] `show ip route`

### On a trunk, frames of the native VLAN are:
- [ ] Tagged twice
- [x] Untagged
- [ ] Dropped

### In router-on-a-stick, the router port connects to a switch port in mode:
- [ ] Access
- [x] Trunk
> It must carry every VLAN.

### What resets the VLAN database?
- [ ] `erase startup-config`
- [x] `delete vlan.dat`
- [ ] `no vlan 1`
> VLANs live in `vlan.dat`, not in the startup configuration.

### On a trunk, which VLAN carries frames without a tag?
- [ ] The management VLAN
- [x] The native VLAN
- [ ] The voice VLAN
- [ ] A data VLAN

### Which kind of VLAN is used for SSH, Telnet, HTTPS and SNMP to the switch?
- [ ] Data
- [x] Management
- [ ] Native
- [ ] Voice

### Which kind of VLAN is built for less than 150 ms of delay?
- [ ] Data
- [ ] Native
- [x] Voice
> Phone calls break up when the delay is too long.

### A port in VLAN 30 gets `no switchport access vlan 30`. What happens?
- [ ] The port shuts down
- [x] The port goes back to VLAN 1
- [ ] VLAN 30 is deleted

### Which command deletes only VLAN 100?
- [ ] `delete vlan.dat`
- [x] `no vlan 100`
- [ ] `erase vlan 100`
> `delete vlan.dat` erases every VLAN.

### Both ends of a link are in dynamic auto. The link becomes:
- [ ] A trunk
- [x] An access link
- [ ] Shut down
> Each end waits for the other to ask.

### The VID field of an 802.1Q tag reads 0x020. The VLAN is:
- [ ] 20
- [x] 32
- [ ] 2
> The value is in hex: 2 × 16 + 0 = 32.

### Which command shows the mode, the access VLAN and the voice VLAN of F0/1?
- [ ] `show vlan brief`
- [x] `show interfaces f0/1 switchport`
- [ ] `show interfaces trunk`

### With SVI routing on a layer 3 switch, which is true?
- [x] Each VLAN gets an `interface vlan` holding its gateway address
- [ ] Each VLAN needs its own physical router port
- [ ] The switch routes without `ip routing`

## Practice

1. Write the switch configuration: VLAN 30 "Students" on F0/10, F0/24 as a trunk with native VLAN 99 allowing VLANs 30 and 99.
   <details><summary>Solution</summary>

   ```
   S(config)# vlan 30
   S(config-vlan)# name Students
   S(config-vlan)# vlan 99
   S(config-vlan)# exit
   S(config)# interface f0/10
   S(config-if)# switchport mode access
   S(config-if)# switchport access vlan 30
   S(config)# interface f0/24
   S(config-if)# switchport mode trunk
   S(config-if)# switchport trunk native vlan 99
   S(config-if)# switchport trunk allowed vlan 30,99
   ```

   The same trunk settings must go on the other end of the link.

   </details>

2. VLAN 10 uses 172.16.10.0/24 and VLAN 20 uses 172.16.20.0/24. Configure router-on-a-stick on G0/0, with the first address of each subnet as gateway.
   <details><summary>Solution</summary>

   ```
   R(config)# interface g0/0
   R(config-if)# no shutdown
   R(config)# interface g0/0.10
   R(config-subif)# encapsulation dot1Q 10
   R(config-subif)# ip address 172.16.10.1 255.255.255.0
   R(config)# interface g0/0.20
   R(config-subif)# encapsulation dot1Q 20
   R(config-subif)# ip address 172.16.20.1 255.255.255.0
   ```

   PCs in VLAN 10 use 172.16.10.1 as gateway, and PCs in VLAN 20 use 172.16.20.1. The switch port facing G0/0 must be a trunk.

   </details>

3. A capture shows the tag bytes `81 00 60 0A`. Give the priority and the VLAN.
   <details><summary>Solution</summary>

   `81 00` is the TPID, so this is an 802.1Q tag. The TCI is 0x600A, in binary 0110 0000 0000 1010.

   PRI is the first 3 bits, 011 = 3. CFI is 0. VID is the last three hex digits, 00A = 10.

   Priority 3, VLAN 10.

   </details>

4. Which link do these DTP pairs give? a) trunk and dynamic auto, b) dynamic auto and dynamic auto, c) dynamic desirable and dynamic auto, d) dynamic desirable and access.
   <details><summary>Solution</summary>

   a) Trunk: the trunk end asks and the auto end accepts. b) Access: nobody asks. c) Trunk: desirable asks. d) Access: an access port never becomes a trunk.

   </details>

5. TD 3 exercise 6, switch S1 only. Create VLANs 10 ventes, 20 Production, 30 Marketing, 88 Gestion and 99 Natif. S1 is managed at 172.31.88.2/24 with gateway 172.31.88.1. G0/1 and G0/2 are trunks with native VLAN 99. Write the configuration and justify it.
   <details><summary>Solution</summary>

   ```
   S1(config)# interface vlan 88
   S1(config-if)# ip address 172.31.88.2 255.255.255.0
   S1(config-if)# no shutdown
   S1(config-if)# exit
   S1(config)# ip default-gateway 172.31.88.1
   S1(config)# vlan 10
   S1(config-vlan)# name ventes
   S1(config-vlan)# vlan 20
   S1(config-vlan)# name Production
   S1(config-vlan)# vlan 30
   S1(config-vlan)# name Marketing
   S1(config-vlan)# vlan 88
   S1(config-vlan)# name Gestion
   S1(config-vlan)# vlan 99
   S1(config-vlan)# name Natif
   S1(config-vlan)# exit
   S1(config)# interface range g0/1-2
   S1(config-if-range)# switchport mode trunk
   S1(config-if-range)# switchport trunk native vlan 99
   S1(config-if-range)# switchport trunk allowed vlan 10,20,30,88,99
   ```

   The SVI in VLAN 88 gives S1 a management address. `ip default-gateway` lets it answer from other networks. The native VLAN 99 is not the management VLAN 88, as Cisco advises. The allowed list holds every VLAN that must cross, 88 and 99 included.

   </details>

6. A layer 3 switch must route between VLAN 10 (192.168.10.0/24) and VLAN 20 (192.168.20.0/24), with the first address of each subnet as gateway. Write the configuration. When does each SVI come up?
   <details><summary>Solution</summary>

   ```
   S(config)# ip routing
   S(config)# interface vlan 10
   S(config-if)# ip address 192.168.10.1 255.255.255.0
   S(config-if)# no shutdown
   S(config)# interface vlan 20
   S(config-if)# ip address 192.168.20.1 255.255.255.0
   S(config-if)# no shutdown
   ```

   An SVI comes up when its VLAN exists and at least one port of that VLAN is up. Without `ip routing`, the switch would not route between the two SVIs.

   </details>

7. TD 3, exercise 1. Answer the eight questions, with a reason for each. 1) Why are VLANs useful? 2) Why do they matter for security? 3) Which devices make a VLAN network work? 4) What must you set on a workstation to put it in a VLAN? 5) How can two VLANs talk? 6) With one IP subnet per VLAN, is a VLAN just a subnet? 7) Which protocols make VLANs work? 8) Give real cases where VLANs are needed.
   <details><summary>Solution</summary>

   1. They group PCs into broadcast domains by function, wherever they plug in. Broadcasts then stay inside each group, so there is less useless traffic.
   2. VLANs separate the groups. Traffic between them must cross a router, where the admin lets through only what the security policy allows.
   3. Switches, plus a router (or a layer 3 switch) to link the VLANs.
   4. Nothing. The PC does not know its VLAN: the switch port decides.
   5. With a router, exactly as between two separate physical networks.
   6. No. On one switch, VLANs save interfaces and switches. Across several switches, they free you from the cabling: a PC changes VLAN by a command, not by moving a cable.
   7. A tagging protocol on the trunks: ISL (Cisco) or IEEE 802.1Q. The correction also names VTP, which copies the VLAN list from switch to switch. Chapter 3 does not detail VTP.
   8. A broadcast domain that has grown too big and must be split. Users identified by their MAC address wherever they plug in. Fixed cabling while the role of each desk changes.

   </details>

8. TD 3, exercise 6, switch S2. VLANs 10, 20, 30, 88 and 99 exist, as on S1 in question 5. S2 is managed at 172.31.88.3/24 with gateway 172.31.88.1. G0/1 goes to S1. Ports F0/7 to F0/12 are for VLAN 10, F0/13 to F0/20 for VLAN 20, and F0/1 to F0/6 for VLAN 30. Write the configuration and justify it.
   <details><summary>Solution</summary>

   ```
   S2(config)# interface vlan 88
   S2(config-if)# ip address 172.31.88.3 255.255.255.0
   S2(config-if)# no shutdown
   S2(config-if)# exit
   S2(config)# ip default-gateway 172.31.88.1
   S2(config)# interface g0/1
   S2(config-if)# switchport mode trunk
   S2(config-if)# switchport trunk native vlan 99
   S2(config-if)# switchport trunk allowed vlan 10,20,30,88,99
   S2(config-if)# exit
   S2(config)# interface range fa0/7 - 12
   S2(config-if-range)# switchport mode access
   S2(config-if-range)# switchport access vlan 10
   S2(config-if-range)# interface range fa0/13 - 20
   S2(config-if-range)# switchport mode access
   S2(config-if-range)# switchport access vlan 20
   S2(config-if-range)# interface range fa0/1 - 6
   S2(config-if-range)# switchport mode access
   S2(config-if-range)# switchport access vlan 30
   ```

   - The VLANs must exist before this, created with the same commands and names as on S1 in question 5. A switch drops frames of a VLAN it does not know.
   - The SVI gets the next free address of the management subnet: .2 is S1, so S2 takes .3.
   - G0/1 has the same trunk settings as S1's G0/1, because both ends must agree on the native VLAN 99 and let the same VLANs cross.
   - `interface range` puts a whole block of PC ports in one VLAN in three lines.

   On S3, the correction adds a console password, `enable secret`, and port security on F0/6 (`switchport port-security maximum 2` with `mac-address sticky`). That port then accepts at most two MAC addresses and remembers them. Port security is not part of chapter 3.

   </details>

9. Past exam questions (revision set, exercise 1). a) Give three main advantages of VLANs in a large LAN. b) An engineering school has a "teachers" VLAN and a "students" VLAN. How can a student send an email to a teacher?
   <details><summary>Solution</summary>

   a) Each VLAN is its own broadcast domain, so fewer broadcasts and less traffic. Traffic between VLANs can be filtered (by the router or a firewall), which adds security. A user can move to another group by a command, without new cabling.

   b) Two VLANs are two separate broadcast domains, like two separate networks. So the mail must go through a router (or a layer 3 switch) that routes between them. Each PC uses its own VLAN's router address as gateway.

   </details>
