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
