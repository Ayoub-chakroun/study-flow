---
id: dhcp-config
title: Configuring DHCPv4 and DHCPv6
lang: en
minutes: 35
tags: [network, dhcp, dhcpv6, slaac, relay, cisco]
prereqs: [transport-dhcp, vlan-trunking]
sources:
  - title: TP Implémentation de DHCPv4
    url: https://drive.google.com/file/d/11UxSzl6PnG0uWXKbXOTnYj8WwKfNDwsS/view
  - title: TP Configurer DHCPv6
    url: https://drive.google.com/file/d/1OpQjtZYv02oYZgVyZ5GsyzEWuslFyddl/view
---

## Learn

### Reminder

DHCP gives a host its IP address, mask, gateway and DNS automatically, with the four DORA messages over UDP 67/68. The lesson "Transport layer, UDP and DHCP" explains the exchange. This lesson shows how the TPs configure it on a Cisco router.

### Step 1: split the address block (VLSM)

The DHCPv4 TP splits `192.168.1.0/24` into three subnets. Start with the biggest need.

| Subnet | Hosts needed | Prefix | Network | Usable range |
| --- | --- | --- | --- | --- |
| A, clients VLAN on R1 | 58 | /26 (62 hosts) | 192.168.1.0 | .1 – .62 |
| B, management VLAN on R1 | 28 | /27 (30 hosts) | 192.168.1.64 | .65 – .94 |
| C, client LAN on R2 | 12 | /28 (14 hosts) | 192.168.1.96 | .97 – .110 |

A /26 has 2⁶ − 2 = 62 usable addresses, enough for 58. The first usable address of each subnet goes to the router interface, the gateway.

### Step 2: a DHCPv4 server on the router

```
R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.5
R1(config)# ip dhcp pool R1_Client_LAN
R1(dhcp-config)# network 192.168.1.0 255.255.255.192
R1(dhcp-config)# default-router 192.168.1.1
R1(dhcp-config)# domain-name ccna-lab.com
```

- `excluded-address` keeps addresses for statically configured devices, such as router interfaces. The server never hands them out.
- `ip dhcp pool` creates a named pool. Each pool needs a unique name.
- `network` sets the subnet the pool serves.
- `default-router` sets the gateway given to clients.

The second pool, for subnet C:

```
R1(config)# ip dhcp excluded-address 192.168.1.97 192.168.1.101
R1(config)# ip dhcp pool R2_Client_LAN
R1(dhcp-config)# network 192.168.1.96 255.255.255.240
R1(dhcp-config)# default-router 192.168.1.97
R1(dhcp-config)# domain-name ccna-lab.com
```

### Step 3: a relay on the other router

DHCP Discover is a **broadcast**, and routers do not forward broadcasts. PC-B sits behind R2, so its request would never reach R1.

The fix is a **DHCP relay**. R2 catches the broadcast on its LAN interface and sends it as **unicast** to the server:

```
R2(config)# interface g0/0/1
R2(config-if)# ip helper-address 10.0.0.1
```

`10.0.0.1` is R1's address on the link between the routers. Both routers also need a route to each other's LANs. The TP uses default routes: `ip route 0.0.0.0 0.0.0.0 10.0.0.2` on R1.

<figure class="fig">
<svg viewBox="0 0 340 261" role="img" aria-label="DHCP relay: R2 forwards PC-B request to R1">
<rect class="f-a" x="3" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="57" y="29.7">PC-B</text>
<rect class="f-a" x="116" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="170" y="21.7">R2</text>
<text class="f-xs" x="170" y="37.7">relay</text>
<rect class="f-a" x="230" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="283" y="21.7">R1</text>
<text class="f-xs" x="283" y="37.7">DHCP server</text>
<path class="f-conn f-dash" d="M57,48 V259 M170,48 V259 M283,48 V259"/>
<text class="f-s f-ink f-halo" x="113" y="79.0">Discover (broadcast)</text>
<path class="f-line" d="M57,91 L160.0,91"/>
<polygon class="f-head" points="168.0,91 157.0,85 157.0,97"/>
<text class="f-s f-ink f-halo" x="227" y="122.0">unicast to 10.0.0.1</text>
<path class="f-line" d="M170,134 L273.3,134"/>
<polygon class="f-head" points="281.3,134 270.3,128 270.3,140"/>
<text class="f-s f-ink f-halo" x="227" y="165.0">Offer for</text>
<text class="f-s f-ink f-halo" x="227" y="182.0">192.168.1.96/28</text>
<path class="f-line" d="M283,194 L180.0,194"/>
<polygon class="f-head" points="172.0,194 183.0,188 183.0,200"/>
<text class="f-s f-ink f-halo" x="113" y="225.0">Offer</text>
<path class="f-line" d="M170,237 L66.7,237"/>
<polygon class="f-head" points="58.7,237 69.7,231 69.7,243"/>
</svg>
</figure>
<p class="caption">The relay turns a local broadcast into a unicast the server can receive.</p>

### Checking DHCPv4

| Where | Command | Shows |
| --- | --- | --- |
| Router | `show ip dhcp pool` | Pools, networks, free and leased addresses |
| Router | `show ip dhcp binding` | Leased IP ↔ client MAC (empty until a client asks) |
| PC | `ipconfig /renew` | Asks for a new lease |
| PC | `ipconfig` | Shows the address received |

### IPv6: three ways to get an address

IPv6 routers send **Router Advertisements** (RA). Two flags in the RA tell hosts what to do.

| Method | Address from | DNS and domain from | Router flag |
| --- | --- | --- | --- |
| **SLAAC** | The host builds it from the RA prefix | Not given | None |
| **Stateless DHCPv6** | SLAAC | DHCPv6 server | **O** flag: `ipv6 nd other-config-flag` |
| **Stateful DHCPv6** | DHCPv6 server | DHCPv6 server | **M** flag: `ipv6 nd managed-config-flag` |

"Stateless" means the server does not track who has which address. "Stateful" means it does, like DHCPv4.

### Router preparation for IPv6

```
R1(config)# ipv6 unicast-routing
R1(config)# interface g0/0/1
R1(config-if)# ipv6 address fe80::1 link-local
R1(config-if)# ipv6 address 2001:db8:acad:1::1/64
R1(config-if)# no ipv6 nd ra suppress
R1(config-if)# no shutdown
R1(config)# ipv6 route ::/0 2001:db8:acad:2::2
```

`ipv6 unicast-routing` turns the router into an IPv6 router that sends RAs. With only this, PC-A configures itself by **SLAAC**: an address in `2001:db8:acad:1::/64` and the gateway `fe80::1`.

### Stateless DHCPv6

```
R1(config)# ipv6 dhcp pool R1-STATELESS
R1(config-dhcpv6)# dns-server 2001:db8:acad::254
R1(config-dhcpv6)# domain-name STATELESS.com
R1(config)# interface g0/0/1
R1(config-if)# ipv6 nd other-config-flag
R1(config-if)# ipv6 dhcp server R1-STATELESS
```

PC-A keeps its SLAAC address and also receives the DNS server and domain name.

### Stateful DHCPv6 with a relay

R1 holds a pool for the LAN behind R2:

```
R1(config)# ipv6 dhcp pool R2-STATEFUL
R1(config-dhcpv6)# address prefix 2001:db8:acad:3:aaaa::/80
R1(config)# interface g0/0/0
R1(config-if)# ipv6 dhcp server R2-STATEFUL
```

R2 sets the M flag and relays requests to R1:

```
R2(config)# interface g0/0/1
R2(config-if)# ipv6 nd managed-config-flag
R2(config-if)# ipv6 dhcp relay destination 2001:db8:acad:2::1 g0/0/0
```

PC-B then gets an address in `2001:db8:acad:3:aaaa::/80` from R1.

<details><summary>Check yourself</summary>

A host has an IPv6 address from SLAAC but no DNS server. Which flag and command on the router fix this without changing the address method?

The O flag: `ipv6 nd other-config-flag`, plus a stateless DHCPv6 pool with `dns-server`, applied by `ipv6 dhcp server` on the interface.

</details>

### Worked example: a PC behind R2 gets no address

**Task** (exam style): the DHCP server is on R1. PC-B is on R2's LAN, 192.168.1.96/28. `ipconfig` on PC-B shows `169.254.20.7`. Find the cause and fix it.

**Step 1: read the symptom.** An address in 169.254.0.0/16 is one Windows gives itself when no DHCP server answers. So PC-B's Discover got no Offer.

**Step 2: where does the Discover stop?** Discover is a broadcast. R2 does not forward broadcasts, so it never reaches R1.

**Step 3: is there a relay?** `show running-config` on R2 shows no `ip helper-address` on G0/0/1, the LAN interface. **This is the cause.**

**Step 4: fix it** on the interface that faces PC-B:

```
R2(config)# interface g0/0/1
R2(config-if)# ip helper-address 10.0.0.1
```

**Step 5: check the rest.** R1 has a pool for 192.168.1.96/28, and both routers have routes to each other's LANs, so the Offer can come back.

**Check the result.** `ipconfig /renew` on PC-B gives an address between .102 and .110 (.97 to .101 are excluded). `show ip dhcp binding` on R1 lists it with PC-B's MAC.

### Common mistakes

- **Putting `ip helper-address` on the wrong interface.** It goes on the interface that faces the **clients**, where their broadcast arrives.
- **Using the wrong mask in `network`.** A /26 pool needs 255.255.255.192, not 255.255.255.0.
- **Forgetting to exclude the gateway.** Exclude the router's address, as the TP does, so it is never offered to a PC.
- **Sorting VLSM from smallest to largest.** Start with the biggest need, or the blocks will not line up.
- **Forgetting the − 2.** A /27 gives 30 usable addresses, not 32.
- **Mixing up the O and M flags.** O ("other"): only DNS and domain from DHCPv6. M ("managed"): the address too.
- **Forgetting `ipv6 unicast-routing`.** Without it the router sends no RA, so SLAAC cannot start.

### In one sentence

Give each VLSM subnet a pool with exclusions and a gateway, relay across routers with `ip helper-address`, and pick SLAAC, O or M in IPv6.

## Learn (beginner)

### What you will be able to do

- Say what DHCP gives a host and name the four DORA messages.
- Split an address block with VLSM.
- Write a DHCPv4 pool with exclusions on a Cisco router.
- Explain why a remote LAN needs a relay, and configure it.
- Choose between SLAAC, stateless DHCPv6 and stateful DHCPv6 from the router flags.

### Step 1: what DHCP does

A new PC knows nothing: no IP address, no gateway, no DNS. **DHCP** gives it all of them automatically, for a while: a **lease**. It is like a hotel desk that hands you a room key until checkout.

It takes four messages, **DORA**, over UDP (server port 67, client port 68):

1. **Discover**: the PC shouts "is there a DHCP server?" (broadcast).
2. **Offer**: a server proposes an address.
3. **Request**: the PC says "I take this one".
4. **Ack**: the server confirms.

<details><summary>Try it: why is Discover a broadcast?</summary>

The PC has no address yet and does not know the server's, so it can only ask everyone.

</details>

### Step 2: cut the block into subnets (VLSM)

Before configuring DHCP, each LAN needs a subnet. **VLSM** gives each LAN a block of the right size.

1. Sort the LANs from **most** hosts to **fewest**.
2. For each, find the smallest block with enough usable addresses: 2^(host bits) − 2.
3. Place the blocks one after the other.

| Prefix | Mask | Usable hosts |
| --- | --- | --- |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |
| /28 | 255.255.255.240 | 14 |

The **first usable address** of each subnet usually goes to the router: the gateway.

<details><summary>Try it: a LAN needs 40 hosts. Which prefix?</summary>

/26: 62 usable. A /27 gives only 30.

</details>

### Step 3: keep some addresses for yourself (exclusions)

Some devices have fixed addresses: the router, a printer, a server. Tell the DHCP server never to give them out:

```
R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.5
```

This keeps .1 to .5 out of every pool.

<details><summary>Try it: why exclude the gateway's address?</summary>

So no PC gets the router's address, which would cause an address conflict.

</details>

### Step 4: write the pool

```
R1(config)# ip dhcp pool R1_Client_LAN
R1(dhcp-config)# network 192.168.1.0 255.255.255.192
R1(dhcp-config)# default-router 192.168.1.1
R1(dhcp-config)# domain-name ccna-lab.com
```

Line by line: create a pool with a unique name; give the subnet it serves (network address and mask); give the gateway; give the domain name. `dns-server` adds a DNS server the same way.

<details><summary>Try it: which line tells PCs their gateway?</summary>

`default-router 192.168.1.1`.

</details>

### Step 5: a LAN behind another router (relay)

Routers do **not** forward broadcasts. If the server is on R1 and the PC is behind R2, the Discover stops at R2.

The fix: on R2, on the interface that faces the PCs, add a **relay**. R2 catches the broadcast and sends it as a **unicast** to the server:

```
R2(config)# interface g0/0/1
R2(config-if)# ip helper-address 10.0.0.1
```

10.0.0.1 is R1's address. Both routers also need routes to each other's networks, so the answer can come back.

<details><summary>Try it: on which R2 interface does `ip helper-address` go?</summary>

The one facing the clients, where their broadcast arrives (G0/0/1 here).

</details>

### Step 6: check it works

| Where | Command | Shows |
| --- | --- | --- |
| Router | `show ip dhcp pool` | Pools and how many addresses are leased |
| Router | `show ip dhcp binding` | Each leased IP with the client's MAC |
| PC | `ipconfig /renew` | Asks for a new lease |
| PC | `ipconfig` | The address received |

A PC showing **169.254.x.x** got no answer from any server.

### Step 7: IPv6, three ways

An IPv6 router sends **Router Advertisements (RA)** with a prefix and two flags.

| Flags | Method | Address from | DNS from |
| --- | --- | --- | --- |
| None | **SLAAC** | The PC builds it from the prefix | Nobody |
| O | **Stateless DHCPv6** | SLAAC | DHCPv6 server |
| M | **Stateful DHCPv6** | DHCPv6 server | DHCPv6 server |

"Stateless": the server does not remember who has which address. "Stateful": it does, like DHCPv4.

The router sends RAs only after `ipv6 unicast-routing`. The O flag is `ipv6 nd other-config-flag`. The M flag is `ipv6 nd managed-config-flag`. A relay in IPv6 is `ipv6 dhcp relay destination <server address>` on the client side.

<details><summary>Try it: the PC must get its address from the server. Which flag?</summary>

M, with `ipv6 nd managed-config-flag`.

</details>

### Exam recipe: plan the subnets

1. Sort the needs from largest to smallest.
2. For each, take the smallest prefix whose 2^(32 − prefix) − 2 is enough.
3. Start the first block at the network address. Each next block starts right after the previous broadcast address.
4. For each block, write network, mask, first usable (gateway), last usable, broadcast.

### Exam recipe: write a DHCPv4 server

1. `ip dhcp excluded-address first last` for fixed addresses.
2. `ip dhcp pool NAME`.
3. `network address mask`, with the subnet's own mask.
4. `default-router gateway`, then `dns-server` and `domain-name` if asked.
5. One pool per subnet. For a subnet behind another router, add `ip helper-address` on that router.

### Exam-style exercise, solved slowly

**Exercise.** You have 192.168.20.0/24. LAN1, on R1, needs 100 hosts. LAN2, behind R2, needs 25 hosts. The DHCP server is R1. R1 and R2 are linked by 10.0.0.0/30 (R1 10.0.0.1, R2 10.0.0.2). Plan the subnets, exclude the first ten addresses of LAN1 and the first five of LAN2, and write the configuration.

1. **Sort.** LAN1 (100), then LAN2 (25).
2. **LAN1.** 100 hosts need 7 host bits: 2⁷ − 2 = 126. **/25**, mask 255.255.255.128. Network 192.168.20.0, usable .1 to .126, broadcast .127. Gateway .1.
3. **LAN2.** 25 hosts need 5 host bits: 2⁵ − 2 = 30. **/27**, mask 255.255.255.224. It starts after .127: network 192.168.20.128, usable .129 to .158, broadcast .159. Gateway .129.
4. **Exclusions on R1.**

   ```
   R1(config)# ip dhcp excluded-address 192.168.20.1 192.168.20.10
   R1(config)# ip dhcp excluded-address 192.168.20.129 192.168.20.133
   ```

5. **Pools on R1.**

   ```
   R1(config)# ip dhcp pool LAN1
   R1(dhcp-config)# network 192.168.20.0 255.255.255.128
   R1(dhcp-config)# default-router 192.168.20.1
   R1(dhcp-config)# ip dhcp pool LAN2
   R1(dhcp-config)# network 192.168.20.128 255.255.255.224
   R1(dhcp-config)# default-router 192.168.20.129
   ```

6. **Relay on R2**, on the LAN2 interface:

   ```
   R2(config)# interface g0/0/1
   R2(config-if)# ip helper-address 10.0.0.1
   ```

7. **Routes.** R1 needs a route to 192.168.20.128/27 through 10.0.0.2, and R2 a route back through 10.0.0.1, so the Offer can reach R2.

**Answer:** LAN1 is 192.168.20.0/25 (PCs get .11 to .126), LAN2 is 192.168.20.128/27 (PCs get .134 to .158), two pools on R1 and `ip helper-address 10.0.0.1` on R2's LAN interface.

The drawing shows the plan, then how a PC on LAN2 gets its address through the relay. Use Next.

```graph
R1 router at 0 0 "DHCP server"
R2 router at 3 0
PC1 pc at 0 1.8 "LAN1 · .0/25"
PC2 pc at 3 1.8 "LAN2 · .128/27"
R1:.1 - R2:.2 10.0.0.0/30
R1 - PC1
R2:G0/0/1 - PC2
step: The plan: LAN1 is 192.168.20.0/25 with gateway .1 on R1. LAN2 is 192.168.20.128/27 with gateway .129 on R2. R1 holds both pools.
note PC1 gw .1
note PC2 gw .129
step: A PC on LAN2 starts and broadcasts a DHCP Discover. A broadcast stops at the first router: R2.
focus PC2
seen R2-PC2
step: Thanks to `ip helper-address 10.0.0.1` on G0/0/1, R2 sends the Discover to R1 as a normal unicast. It adds its LAN2 address, .129, so R1 knows which pool to use.
plain PC2 R2-PC2
port R2 PC2 helper
good R1-R2
step: R1 picks the LAN2 pool. .129 to .133 are excluded, so it offers .134. The Offer goes back through R2 to the PC: this is why R1 needs a route to LAN2.
plain R1-R2
done R1-R2 R2-PC2
focus PC2
note PC2 .134, gw .129
```

### Remember this

- DHCP gives address, mask, gateway and DNS with DORA over UDP 67/68.
- VLSM: biggest need first, usable = 2^(host bits) − 2.
- `ip dhcp excluded-address`, then `ip dhcp pool` with `network` and `default-router`.
- Routers stop broadcasts: `ip helper-address` on the clients' side of every other router.
- IPv6: no flag SLAAC, O flag stateless, M flag stateful. `ipv6 unicast-routing` first.

## Key points

- Split the block with VLSM, largest need first. The gateway takes the first usable address.
- `ip dhcp excluded-address`, then `ip dhcp pool` with `network` and `default-router`.
- Routers drop broadcasts, so a remote LAN needs `ip helper-address` (DHCP relay).
- `show ip dhcp binding` lists leases. `ipconfig /renew` asks for one.
- IPv6: SLAAC (no flag), stateless DHCPv6 (O flag), stateful DHCPv6 (M flag).
- `ipv6 unicast-routing` is needed before a router sends RAs.

## Cards

Q: Why use `ip dhcp excluded-address`?
A: To keep addresses used by static devices (router interfaces, servers) out of the pool.

Q: Which pool command sets the gateway given to clients?
A: `default-router`

Q: Why does a remote LAN need a DHCP relay?
A: The Discover is a broadcast and routers do not forward broadcasts.

Q: Cisco command for a DHCPv4 relay?
A: `ip helper-address <server IP>` on the interface facing the clients.

Q: Which command shows which client got which address?
A: `show ip dhcp binding`

Q: Prefix for 58 hosts? For 28? For 12?
A: /26 (62 hosts), /27 (30 hosts), /28 (14 hosts).

Q: What is SLAAC?
A: Stateless address autoconfiguration: the host builds its IPv6 address from the prefix in the router advertisement.

Q: Stateless DHCPv6 gives what?
A: Only extra information (DNS, domain). The address still comes from SLAAC.

Q: Which flag means stateful DHCPv6?
A: The M flag (managed): `ipv6 nd managed-config-flag`.

Q: Which flag means stateless DHCPv6?
A: The O flag (other): `ipv6 nd other-config-flag`.

Q: Command to make a router route IPv6 and send RAs?
A: `ipv6 unicast-routing`

Q: DHCPv6 relay command?
A: `ipv6 dhcp relay destination <server address> <interface>`

Q: Some DHCP clients get no address, but the server still has free leases, and some PCs have fixed addresses. Likely cause?
A: The fixed addresses were not excluded from the pool. The server offers an address a fixed PC already uses, so the client gets a conflict and no working address.

## Quiz

### PCs behind R2 get no address from the DHCP server on R1. What is missing on R2?
- [ ] `ip dhcp pool`
- [x] `ip helper-address` on the LAN interface
- [ ] `ipv6 unicast-routing`
> R2 must relay the broadcast to R1.

### Which prefix fits a subnet of 28 hosts with the fewest wasted addresses?
- [ ] /26
- [x] /27
- [ ] /28
> /27 gives 30 usable, /28 only 14.

### The router sets only the O flag. The host gets its address from:
- [x] SLAAC
- [ ] The DHCPv6 server
- [ ] DHCPv4
> O means "other information only".

### Which command lists the leases given by a Cisco DHCP server?
- [ ] `show ip dhcp pool`
- [x] `show ip dhcp binding`
- [ ] `show ip interface brief`
> The pool command shows counters, not who has which address.

## Practice

1. Split `10.1.1.0/24` for LAN X (100 hosts), LAN Y (50 hosts) and LAN Z (20 hosts). Give the pool commands for LAN Y, excluding its first three addresses.
   <details><summary>Solution</summary>

   - X: /25, network 10.1.1.0, usable .1 – .126.
   - Y: /26, network 10.1.1.128, usable .129 – .190.
   - Z: /27, network 10.1.1.192, usable .193 – .222.

   ```
   R(config)# ip dhcp excluded-address 10.1.1.129 10.1.1.131
   R(config)# ip dhcp pool LAN_Y
   R(dhcp-config)# network 10.1.1.128 255.255.255.192
   R(dhcp-config)# default-router 10.1.1.129
   ```

   </details>

2. PC-B is behind R2, and the DHCPv6 server is R1 at `2001:db8:acad:2::1`, reached through R2's G0/0/0. PC-B must get its address from the server. Configure R2's G0/0/1.
   <details><summary>Solution</summary>

   ```
   R2(config)# interface g0/0/1
   R2(config-if)# ipv6 nd managed-config-flag
   R2(config-if)# ipv6 dhcp relay destination 2001:db8:acad:2::1 g0/0/0
   ```

   The M flag tells PC-B to use stateful DHCPv6. The relay forwards its request to R1.

   </details>

3. Past exam (revision set, exercise 2 A). You have the class C network 199.150.30.0/24. a) You need 4 subnets A, B, C, D of about ten machines each. Which mask? How many stations per subnet at most? In which subnet is 199.150.30.19? b) Now cut the same network into three subnets: one of 100 hosts and two of 50. Give each mask, network address and broadcast address. c) Why is VLSM not used everywhere?
   <details><summary>Solution</summary>

   a) About ten machines need 4 host bits: 2⁴ − 2 = 14 ≥ 10, while 3 bits give only 6. So the mask is /28, **255.255.255.240**, with at most **14 stations** per subnet. The blocks are 16 addresses wide: 0, 16, 32… Since 16 ≤ 19 < 32, 199.150.30.19 is in subnet **199.150.30.16**.

   A /26 (4 subnets of 62 hosts) would also give 4 subnets. The correction picks /28 because it fits the hosts and leaves 12 more subnets free for later.

   b) Biggest first.

   | Subnet | Hosts | Prefix and mask | Network | Usable | Broadcast |
   | --- | --- | --- | --- | --- | --- |
   | 1 | 100 | /25, 255.255.255.128 | 199.150.30.0 | .1 – .126 | .127 |
   | 2 | 50 | /26, 255.255.255.192 | 199.150.30.128 | .129 – .190 | .191 |
   | 3 | 50 | /26, 255.255.255.192 | 199.150.30.192 | .193 – .254 | .255 |

   100 hosts need 7 host bits (2⁷ − 2 = 126). 50 hosts need 6 (2⁶ − 2 = 62). The three blocks fill the /24 exactly: 128 + 64 + 64 = 256.

   c) Every router must understand masks of different lengths. RIPv1 does not send the mask in its updates, so it cannot handle VLSM. RIPv2 and OSPF can.

   </details>

4. Past exam (revision set, exercises 1 and 3). a) A network has DHCP clients and machines with fixed IP addresses. Some DHCP clients complain they get no address, yet the server has not given out all its leases. What is wrong? b) Which IP addresses does a DHCP Discover use? c) Which settings does a DHCP server hand out?
   <details><summary>Solution</summary>

   a) The fixed addresses were not excluded. The server offers an address that a fixed machine already uses, and the client finds it taken. Fix: `ip dhcp excluded-address` for every fixed address.

   b) Source `0.0.0.0`, because the client has no address yet. Destination `255.255.255.255`, because it does not know the server and must ask everyone. The exam's correction gives only 0.0.0.0, which is the source. Give both.

   c) The IP address and mask, the default gateway and the DNS server. The correction also lists a WINS server, an old Windows name service.

   </details>
