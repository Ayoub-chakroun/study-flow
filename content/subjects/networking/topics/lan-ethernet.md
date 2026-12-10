---
id: lan-ethernet
title: LAN, Ethernet frames and MAC addresses
lang: en
minutes: 20
tags: [network, ethernet, mac, link-layer]
---

## Learn

### LAN and WAN

- A **LAN** (local area network) connects many machines on one medium. Topologies: **bus** (one shared cable) or **star** (around a hub or a switch). It is a multipoint network.
- A **WAN** is point to point. It links two LANs together.

### Three kinds of communication

| Type | Meaning |
| --- | --- |
| Unicast | One source, one destination |
| Multicast | One source, a group of destinations |
| Broadcast | One source, every neighbour in the LAN |

In this course we only look at the two lowest layers: the **physical** layer and the **link** layer.

### How a message crosses a LAN

Process P1 on machine M1 wants to send a message to P4 on M4. It builds a request with the data and both MAC addresses.

The key point: **every machine on the LAN receives the signal**, even in unicast. Only the link layer reads the destination MAC, and the machine drops the frame if the MAC is not its own.

- Unicast: the destination MAC is the one of the target machine.
- Broadcast: the destination MAC is `FF:FF:FF:FF:FF:FF`. Every machine accepts it.
- Multicast: a special multicast MAC address, agreed by convention when the card is made.

### The Ethernet frame (IEEE 802.3)

The protocol that carries information from one machine to one or several others on the LAN is **Ethernet** (IEEE 802.3). The unit sent from the link layer to the physical layer is a **frame** (trame).

| Field | Size |
| --- | --- |
| Start marker (preamble + SFD) | 8 bytes |
| Destination MAC | 6 bytes |
| Source MAC | 6 bytes |
| Type / length | 2 bytes |
| Data | 46 to 1500 bytes |
| FCS (frame check sequence) | 4 bytes |

The **type** field says which protocol is carried (for example IP). The **FCS** is used to detect errors.

### MAC address

A MAC address has **48 bits = 6 bytes**, written in hexadecimal, for example `1A:2B:3C:4D:5E:6F`. It has two halves:

- **OUI** (organisationally unique identifier): the first 3 bytes, the manufacturer of the network card (`1A:2B:3C`).
- **NIC** part: the last 3 bytes, the unique number of the card (`4D:5E:6F`).

## Learn (beginner)

### A classroom shouting

A LAN is like a classroom where everybody hears everybody. If the teacher says "Ahmed, open your book", all students hear the sentence. But only Ahmed acts, because only he recognises his name. The others just ignore it.

That is exactly how a LAN works. The **name** is the MAC address.

### Three ways to speak

- **Unicast**: you talk to one person by name.
- **Multicast**: you talk to a group, such as "all students in row 2".
- **Broadcast**: you shout "everyone!". The special address `FF:FF:FF:FF:FF:FF` means everyone.

### The frame is an envelope

Think of a letter. The envelope has the address of the receiver, the address of the sender, and a sticker saying what is inside. Then the letter itself (the data). At the end, a small stamp to check that the letter was not damaged (the FCS).

- Receiver address: destination MAC.
- Sender address: source MAC.
- Sticker: type.
- Letter: data (46 to 1500 bytes).
- Damage check: FCS.

### A MAC address is a car plate

Half tells you who built the card (like the brand), and half is its own serial number. No two cards in the world should have the same MAC address.

### Check yourself

Unicast, multicast, broadcast?

<details><summary>Answer</summary>

One to one, one to a group, one to all neighbours in the LAN.

</details>

### In one sentence

On a LAN, every machine hears every frame, and each one keeps only the frames addressed to its own MAC (or to broadcast or its multicast group).

## Key points

- LAN: multipoint (bus or star). WAN: point to point between LANs.
- Unicast, multicast, broadcast. Broadcast MAC is all `F`.
- Everyone receives, only the matching MAC keeps the frame.
- Ethernet = IEEE 802.3. Unit = frame.
- Frame: preamble+SFD 8, dest MAC 6, source MAC 6, type 2, data 46 to 1500, FCS 4.
- MAC = 48 bits = 6 bytes, hexadecimal. OUI (maker) + NIC (card number).

## Cards

Q: LAN versus WAN topology?
A: LAN is multipoint (bus or star). WAN is point to point and links two LANs.

Q: Unicast, multicast, broadcast?
A: One to one, one to a group, one to all neighbours in the LAN.

Q: Broadcast MAC address?
A: FF:FF:FF:FF:FF:FF.

Q: Does a machine receive a unicast frame not meant for it?
A: Yes, it receives the signal, but the link layer drops it because the destination MAC differs.

Q: Which protocol carries frames on a LAN?
A: Ethernet, IEEE 802.3.

Q: Fields of an Ethernet frame?
A: Preamble and SFD (8 bytes), destination MAC (6), source MAC (6), type or length (2), data (46 to 1500), FCS (4).

Q: Role of the FCS?
A: Frame Check Sequence, used to detect errors.

Q: Size of a MAC address?
A: 48 bits, which is 6 bytes, written in hexadecimal.

Q: What are OUI and NIC in a MAC address?
A: OUI identifies the manufacturer (first half). NIC is the unique number of the card (second half).

## Quiz

### Machine M2 receives a frame sent to M4. What happens?
- [ ] M2 processes the data
- [x] The link layer drops it because the MAC is not M2's
- [ ] It crashes
> Every machine hears the signal, but only the destination MAC keeps it.

### Which address is the broadcast MAC?
- [ ] 00:00:00:00:00:00
- [x] FF:FF:FF:FF:FF:FF
- [ ] 1A:2B:3C:4D:5E:6F
> All bits at 1.

### How big is a MAC address?
- [ ] 32 bits
- [x] 48 bits
- [ ] 64 bits
> That is 6 bytes.

### Which field detects errors?
- [ ] Type
- [x] FCS
- [ ] Preamble
> The frame check sequence.

## Practice

1. In the MAC `1A:2B:3C:4D:5E:6F`, what is the OUI and the NIC part?
   <details><summary>Solution</summary>

   The OUI is `1A:2B:3C` (the maker). The NIC part is `4D:5E:6F` (the card).

   </details>

2. What is the smallest and largest frame payload, and the number of fixed header and trailer bytes?
   <details><summary>Solution</summary>

   Data goes from 46 to 1500 bytes. The fixed overhead is 8 + 6 + 6 + 2 + 4 = 26 bytes.

   </details>
