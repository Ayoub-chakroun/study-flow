---
id: vlan-trunking
title: VLANs, trunks and inter-VLAN routing
lang: en
minutes: 35
tags: [network, vlan, trunk, 802.1q, router-on-a-stick, cisco]
prereqs: [switched-networks]
sources:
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

### Access ports and trunk ports

- An **access** port belongs to one VLAN and connects an end device.
- A **trunk** port carries **several VLANs** on one link, between switches or to a router.

On a trunk, **IEEE 802.1Q** tags each frame with its VLAN number, so VLANs stay separate. Frames of the **native VLAN** travel untagged. Both ends of a trunk must use the same native VLAN.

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

### Configuring a trunk

The command goes on **both ends** of the link:

```
S1(config)# interface f0/1
S1(config-if)# switchport mode trunk
S1(config-if)# switchport trunk native vlan 8
S1(config-if)# switchport trunk allowed vlan 3,4,8
```

Before the trunk exists, PC-A and PC-B (both VLAN 10, same subnet) cannot ping. The link F0/1 is still an access port in VLAN 1. After the trunk, they can, if the VLAN exists on both switches and is allowed on the trunk.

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

### Common mistakes

- **Thinking two VLANs can talk without a router.** Each VLAN is its own broadcast domain. They need inter-VLAN routing.
- **Putting an IP address on the native VLAN sub-interface.** In the TP it has none: only `encapsulation dot1Q 8 native`.
- **Forgetting `no shutdown` on the router's physical port.** The sub-interfaces stay down until the physical port is up.
- **Using different native VLANs on the two ends.** They must match.
- **Giving the PCs the wrong gateway.** Each PC's gateway is the address of its own VLAN's sub-interface.
- **Taking the SVI for a router.** On a layer 2 switch the VLAN 99 interface is only for managing the switch.
- **Trying to delete VLAN 1.** It is the default VLAN and cannot be deleted.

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

### Exam-style exercise, solved slowly

**Exercise.** On switch S1, VLAN 10 (Sales, 192.168.10.0/24) uses ports F0/2 and F0/3. VLAN 20 (IT, 192.168.20.0/24) uses port F0/4. Router R1's G0/0/1 is linked to S1's F0/1. Write the configuration so the two VLANs can talk, and give each PC's gateway.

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

## Key points

- A VLAN is a broadcast domain. Different VLANs need routing to talk.
- All ports start in VLAN 1. The VLAN database is `vlan.dat` in flash.
- Access port: one VLAN, end device. Trunk port: many VLANs, tagged with 802.1Q.
- The native VLAN is untagged and must match on both ends.
- `switchport mode trunk` goes on both ends of the link.
- Router-on-a-stick: one trunk link, one 802.1Q sub-interface per VLAN, each the VLAN's gateway.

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
