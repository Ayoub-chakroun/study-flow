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
