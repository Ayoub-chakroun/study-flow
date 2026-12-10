---
id: ipv4-subnetting
title: IPv4 addressing and subnetting
lang: en
minutes: 30
tags: [network, ip, subnet, cidr]
prereqs: [arp]
---

## Learn

### The IP address

An IP address identifies a machine (host, router, printer) in a network. Each interface needs an address that is unique in its subnet. IP uses it to locate the destination and carry packets to it.

An IPv4 address has **32 bits**, written as four numbers: *dotted decimal notation*, such as `192.168.10.15`. It has a **network part** (which network) and a **host part** (which machine in it).

Classic classes: class A uses 8 bits for the network, class B 16 bits, class C 24 bits.

### The subnet mask

The mask says how many bits belong to the network part. `255.255.255.0` is `/24`: 24 bits for the network, 8 bits for hosts.

With the address `192.168.10.15/24`:

- **network address**: set all host bits to 0, giving `192.168.10.0`;
- **broadcast address**: set all host bits to 1, giving `192.168.10.255`;
- **usable hosts**: from `192.168.10.1` to `192.168.10.254`.

With `h` host bits, a subnet has `2^h` addresses and `2^h - 2` usable hosts (network and broadcast are reserved).

### Subnetting

Subnetting cuts a big network into small ones to manage addresses better. To make `2^k` subnets you **borrow k bits** from the host part.

Example: cut `192.168.1.0/24` into 4 subnets. Borrow 2 bits, so the mask becomes `/26`. Each subnet has 64 addresses.

| Subnet | Network | Broadcast | Hosts |
| --- | --- | --- | --- |
| 00 | 192.168.1.0 | 192.168.1.63 | .1 to .62 |
| 01 | 192.168.1.64 | 192.168.1.127 | .65 to .126 |
| 10 | 192.168.1.128 | 192.168.1.191 | .129 to .190 |
| 11 | 192.168.1.192 | 192.168.1.255 | .193 to .254 |

### CIDR notation

`192.168.1.0/24` means 24 bits of network mask, which is `255.255.255.0`. CIDR gives flexibility: you choose the number of bits that fits the hosts you need.

### Who gives the addresses

**IANA** manages the allocation of public IP addresses, the blocks given to the regional registries (**RIR**), and also ports and protocol numbers. In Africa the RIR is **AFRINIC**, and Tunisia depends on it, with the **ATI** as the main member.

Example chain: IANA gives `197.0.0.0/8` (2^24 = 16 777 216 addresses) to AFRINIC. AFRINIC gives `197.1.0.0/16` to the ATI. The ATI gives `197.1.1.0/24` to Tunisie Telecom or Ooredoo. Your machine then gets `197.1.1.25`.

### Private ranges

Private addresses are used inside networks and are **not routable on the Internet**.

| Range | Mask | Number of addresses |
| --- | --- | --- |
| 10.0.0.0/8 | 255.0.0.0 | 2^24 (16 million) |
| 172.16.0.0/12 | 255.240.0.0 | 2^20 (1 million) |
| 192.168.0.0/16 | 255.255.0.0 | 2^16 = 65 536 |

<visual name="subnet-calc"></visual>

## Learn (beginner)

### An address is a street and a house number

`192.168.10.15`: the first part is the **street** (the network), the last part is the **house** (the host). The mask tells where the street name ends and the house number starts.

With `/24`, the first three numbers are the street, and the last number is the house. So `192.168.10.15` lives in street `192.168.10` at house `15`.

### Two special houses

In every street, two house numbers are reserved.

- House **0**: the name of the street itself (the network address).
- The **last** house, 255: the loudspeaker for the whole street (the broadcast address).

So in a `/24` street you have 256 numbers but only **254** real houses.

### Cutting a street into smaller streets

A street with 256 houses is too big. You cut it into 4 streets of 64 houses. Each new street needs its own name. To do that you borrow 2 bits from the house number: 2 bits can make 4 different combinations, so 4 streets. The mask grows from `/24` to `/26`.

The streets start at 0, 64, 128 and 192. Just add 64 each time.

### Quick method to find a subnet block

1. Write the mask length, for example `/26`.
2. Host bits = 32 - 26 = 6, so block size = 2^6 = 64.
3. Subnets start at multiples of 64: 0, 64, 128, 192.
4. Broadcast = next start minus 1.

### Public and private

Public addresses are like real phone numbers valid everywhere. Private addresses are like extension numbers inside one building. Many buildings can reuse the same extension number, but you cannot call an extension from outside.

### Check yourself

What does /24 mean?

<details><summary>Answer</summary>

The first 24 bits are the network part. The mask is 255.255.255.0.

</details>

### In one sentence

The mask splits an IP into network and host, and subnetting borrows host bits to make smaller networks.

## Key points

- IPv4 = 32 bits, dotted decimal.
- Mask `/n` = n network bits. Host bits = 32 - n.
- Network address = host bits 0. Broadcast = host bits 1.
- Usable hosts = 2^h - 2.
- Subnetting: borrow k bits for 2^k subnets.
- CIDR notation: `address/length`.
- IANA, then RIR (AFRINIC), then ATI, then operators.
- Private: 10/8, 172.16/12, 192.168/16.

## Cards

Q: How many bits has an IPv4 address?
A: 32 bits, written in dotted decimal.

Q: What does /24 mean?
A: The first 24 bits are the network part. The mask is 255.255.255.0.

Q: How do you find the network address?
A: Set all host bits to 0.

Q: How do you find the broadcast address?
A: Set all host bits to 1.

Q: Usable hosts for h host bits?
A: 2^h - 2.

Q: How many subnets do you get by borrowing 2 bits from a /24?
A: 4 subnets, with mask /26 and 64 addresses each.

Q: What does CIDR notation mean?
A: Address followed by a slash and the number of network bits, for example 192.168.1.0/24.

Q: What does IANA do?
A: It manages public IP allocation, gives blocks to RIRs, and manages ports and protocol numbers.

Q: Which RIR serves Tunisia?
A: AFRINIC (the ATI is the main Tunisian member).

Q: Three private IPv4 ranges?
A: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.

Q: Can private addresses be routed on the Internet?
A: No. They stay inside internal networks.

## Quiz

### Address 192.168.10.15/24. What is the network address?
- [ ] 192.168.10.1
- [x] 192.168.10.0
- [ ] 192.168.0.0
> Host bits set to 0.

### How many usable hosts has a /26 subnet?
- [ ] 64
- [x] 62
- [ ] 60
> 2^6 - 2 = 62.

### The broadcast of 192.168.1.64/26 is...
- [ ] 192.168.1.128
- [ ] 192.168.1.126
- [x] 192.168.1.127
> The block is 64 to 127.

### Which of these is private?
- [ ] 197.1.1.25
- [x] 172.16.192.7
- [ ] 41.226.10.5
> It is inside 172.16.0.0/12.

### Borrowing 3 bits from a /24 gives...
- [ ] 6 subnets
- [x] 8 subnets with mask /27
- [ ] 4 subnets
> 2^3 = 8.

## Practice

1. Give the network address, broadcast address and host range of `192.168.10.15/24`.
   <details><summary>Solution</summary>

   Network `192.168.10.0`, broadcast `192.168.10.255`, hosts `192.168.10.1` to `192.168.10.254`.

   </details>

2. Cut `192.168.1.0/24` into 4 subnets. Give the mask and the second subnet.
   <details><summary>Solution</summary>

   Borrow 2 bits, so the mask is `/26` (`255.255.255.192`). The second subnet is `192.168.1.64/26`, with broadcast `192.168.1.127` and hosts `.65` to `.126`.

   </details>

3. A /28 subnet. How many addresses and usable hosts?
   <details><summary>Solution</summary>

   Host bits are 4, so 2^4 = 16 addresses and 14 usable hosts.

   </details>
