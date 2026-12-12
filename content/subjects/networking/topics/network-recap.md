---
id: network-recap
title: Network recap (chapter 0)
lang: en
minutes: 20
tags: [network, osi, tcp, udp, switching]
prereqs: []
sources:
  - title: Chapitre 0, rappel sur les réseaux
    url: https://drive.google.com/file/d/1poNd7iQ0Gc5A6sIRs3vE48BnOllpKvfx/view
---

## Learn

### What a network is for

A network is the hardware and software that let devices talk to each other. Its goal is **sharing resources**: hardware (disks, printers) and software (files, applications). Networks range from wired to wireless and from LAN to WAN.

### Three ways to switch information

| Method | How it works | Used by |
| --- | --- | --- |
| **Circuit** switching | A physical circuit is reserved end to end for the whole call, used or not | Phone network (RTC), RNIS, GSM |
| **Packet** switching | Data is cut into packets that share the links with everyone | LANs, Internet, Frame Relay, X.25 |
| **Cell** switching | Fixed cells of **53 bytes** (5 header + 48 data) | ATM, with quality of service |

Circuit switching suits voice. Packet switching suits data.

### Sending modes and links

- **Unicast**: one source to one destination.
- **Multicast**: one source to a group of destinations.
- **Broadcast**: one source to every machine of the LAN.

Upstream goes from the user to the access point. Downstream goes the other way.

| Link | Channels | Direction |
| --- | --- | --- |
| Simplex | 1 | One way only |
| Half duplex | 1 | Send, then receive |
| Full duplex | 2 | Send and receive at the same time |

**Connected mode** has three phases: open the connection, transfer, close it. It allows authentication and flow control. **Connectionless mode** has no negotiation, like posting a letter.

### OSI and IEEE 802

OSI has 7 layers. IEEE only defines the first 2, and splits layer 2 in two:

- **MAC** (Medium Access Control): access to the medium and error control.
- **LLC** (Logical Link Control): sets up the logical link.

The 802 committee started in **February 1980** (80 for the year, 2 for the month).

| Standard | Topic |
| --- | --- |
| 802.1 | General architecture |
| 802.2 | LLC |
| 802.3 | CSMA/CD Ethernet |
| 802.5 | Token Ring |
| 802.11 | Wireless LAN |
| 802.15 | WPAN, Bluetooth |

A cable name reads **speed – signal – cable**: `100 Base TX` is 100 Mb/s, baseband, twisted pair.

### TCP, UDP and ports

IP routes datagrams between **machines**, without guarantees. The transport layer connects **applications**.

- **TCP**: connected, reliable, ordered, with flow and congestion control. Used by HTTP, FTP, Telnet.
- **UDP**: connectionless, no guarantee, small header, fast. Used by DNS, SNMP, DHCP and multimedia.

A port number (16 bits) names a process. Ports **1–1023** are privileged (admin only). Ports **1024–65535** are free for users.

A **socket** is an IP address plus a port. A **connection** is a 5-tuple: (protocol, source IP, source port, destination IP, destination port).

### Hub, switch, router

| Device | Layer | Behaviour |
| --- | --- | --- |
| Hub | 1 | Copies every frame to all other ports (diffusion) |
| Switch | 2 (sometimes 3) | Filters and forwards frames by MAC address |
| Router | 3 | Forwards packets by IP address |

<details><summary>Check yourself</summary>

Why is a phone call a bad fit for packet switching in old networks, and a file transfer a bad fit for circuit switching?

A call needs a steady delay, which a reserved circuit gives. A file transfer is bursty, so a reserved circuit would sit idle most of the time.

</details>

## Key points

- Circuit switching reserves a path. Packet switching shares links. ATM uses 53 byte cells.
- Simplex: one way. Half duplex: one channel, turns. Full duplex: two channels.
- IEEE splits layer 2 into MAC and LLC. 802.3 is Ethernet, 802.11 is Wi-Fi.
- TCP is reliable and connected. UDP is fast and connectionless.
- Ports 1–1023 are privileged. Socket = IP + port. Connection = 5-tuple.
- Hub repeats, switch filters by MAC, router forwards by IP.

## Cards

Q: Size of an ATM cell?
A: 53 bytes: 5 bytes of header and 48 bytes of data.

Q: Which switching method does the phone network (RTC) use?
A: Circuit switching.

Q: Half duplex versus full duplex?
A: Half duplex uses one channel in turns. Full duplex uses two channels, so sending and receiving happen together.

Q: Which two sublayers does IEEE define for layer 2?
A: MAC (medium access) and LLC (logical link control).

Q: What does 802.3 define? And 802.11?
A: 802.3 is CSMA/CD Ethernet. 802.11 is wireless LAN.

Q: Which ports are privileged?
A: 1 to 1023. Only an administrator (root) can open them.

Q: What is a socket address?
A: An IP address plus a 16 bit port number.

Q: Name the 5 values that identify a connection.
A: Protocol, source IP, source port, destination IP, destination port.

Q: Why do DNS and DHCP use UDP?
A: They send small messages and do not need TCP's reliable connection.

## Quiz

### Which network uses cells of 53 bytes?
- [ ] Ethernet
- [x] ATM
- [ ] X.25
> 5 bytes of header and 48 bytes of data.

### A link with one channel used in turns is:
- [ ] Simplex
- [x] Half duplex
- [ ] Full duplex
> Full duplex needs two channels.

### Which device works at layer 2 and filters by MAC address?
- [ ] Hub
- [x] Switch
- [ ] Router
> The hub repeats everything. The router works with IP.

### Which range of ports is privileged?
- [x] 1 to 1023
- [ ] 1024 to 49151
- [ ] 1024 to 65535
> Ports from 1024 up can be opened by any user.

## Practice

1. Decode the cable name `1000 Base T`.
   <details><summary>Solution</summary>

   1000 Mb/s (Gigabit), baseband signal, twisted pair cable.

   </details>

2. A web browser on 10.0.0.5 opens two tabs on the same server 41.0.0.9 port 80. How are the two connections told apart?
   <details><summary>Solution</summary>

   The browser uses a different source port for each tab, for example 50001 and 50002. The 5-tuples (TCP, 10.0.0.5, 50001, 41.0.0.9, 80) and (TCP, 10.0.0.5, 50002, 41.0.0.9, 80) differ, so both connections share the server socket.

   </details>
