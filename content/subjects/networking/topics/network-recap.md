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

### Worked example: describing one connection

**Task** (exam style): a browser on PC `10.0.0.5` opens a web page on server `198.51.100.7`. The PC picks port `51000`. Give the transport protocol, the two sockets and the connection. Is each port privileged?

**Step 1: the protocol.** A web page uses HTTP, and HTTP runs over **TCP**.

**Step 2: the ports.** The server listens on port **80**, the HTTP port. The client uses the port it picked, **51000**.

**Step 3: the sockets.** A socket is IP + port. Client: `10.0.0.5:51000`. Server: `198.51.100.7:80`.

**Step 4: the connection.** It is the 5-tuple (TCP, 10.0.0.5, 51000, 198.51.100.7, 80).

**Step 5: privileged or not.** 80 is in 1–1023: **privileged**. 51000 is in 1024–65535: **free for users**.

**Check the result.** A second tab to the same server gets another client port, say 51001. Its 5-tuple differs, so it is a different connection.

### Common mistakes

- **Mixing up the switching methods.** Circuit switching reserves a path for the whole call. Packet switching shares the links. Only cell switching (ATM) uses fixed 53 byte cells.
- **Calling half duplex "two channels".** Half duplex has one channel used in turns. Full duplex has two.
- **Giving DHCP to TCP.** DHCP uses UDP, and so do ordinary DNS questions, as the UDP slide of chapter 0 says. HTTP, FTP and Telnet use TCP. The TCP slide also lists DNS, because DNS servers copy whole zones over TCP.
- **Saying IEEE defines all 7 layers.** IEEE 802 only covers layers 1 and 2, and splits layer 2 into MAC and LLC.
- **Calling a hub a switch.** A hub copies every frame to all ports. A switch sends it only to the port of the destination MAC.
- **Reading `100 Base TX` as 100 metres.** The first number is the speed in Mb/s.

### In one sentence

Packets share the links, TCP and UDP carry them between applications identified by ports, and hubs, switches and routers move them at layers 1, 2 and 3.

## Learn (beginner)

### What you will be able to do

- Tell circuit, packet and cell switching apart.
- Name unicast, multicast, broadcast, and simplex, half duplex, full duplex.
- Say what IEEE 802 adds to OSI and read a cable name.
- Choose TCP or UDP, and write a socket and a connection.
- Say what a hub, a switch and a router do.

### Step 1: what a network is for

A network lets devices talk so they can **share resources**. Some resources are hardware, like a printer or a disk. Others are software, like files or an application.

Think of an office with one printer. Without a network, everyone copies their file to a USB stick and walks to it. With a network, everyone prints from their desk.

<details><summary>Try it: is a shared folder on a server a hardware or a software resource?</summary>

Software: the files are shared, not a device.

</details>

### Step 2: three ways to switch information

"Switching" means how the network carries data from the sender to the receiver.

- **Circuit switching**: a path is reserved from end to end for the whole call, even during silences. It is like renting a whole road for one car. The old phone network (RTC), RNIS and GSM work this way.
- **Packet switching**: data is cut into packets, and all packets share the same links. It is like cars sharing a motorway. LANs and the Internet work this way.
- **Cell switching**: like packets, but every cell has the same size, **53 bytes** (5 of header, 48 of data). ATM uses it, with quality of service.

A reserved circuit gives a steady delay, which suits voice. Data comes in bursts, so sharing links wastes less.

<details><summary>Try it: a network carries 53 byte units. Which method?</summary>

Cell switching, as in ATM.

</details>

### Step 3: who receives, and in which direction

Three sending modes:

- **Unicast**: one sender to one receiver, like a phone call.
- **Multicast**: one sender to a group, like a group chat.
- **Broadcast**: one sender to every machine of the LAN, like an announcement over the loudspeaker.

Three kinds of link:

| Link | Channels | Like |
| --- | --- | --- |
| Simplex | 1 | A radio station: you only listen |
| Half duplex | 1 | A walkie-talkie: talk, then listen |
| Full duplex | 2 | A phone call: both talk at once |

<details><summary>Try it: a walkie-talkie link is which kind?</summary>

Half duplex: one channel, used in turns.

</details>

### Step 4: connected or not

**Connected mode** has three phases: open the connection, transfer, close it. Like a phone call, you check the other side is there before talking. This allows authentication and flow control.

**Connectionless mode** has no setup. You just send, like posting a letter.

<details><summary>Try it: which mode needs a closing phase?</summary>

Connected mode. Connectionless mode never opened anything, so there is nothing to close.

</details>

### Step 5: OSI and IEEE 802

OSI splits networking into **7 layers**, from the cable (layer 1) to the application (layer 7). IEEE 802 only works on layers **1 and 2**, and splits layer 2 in two:

- **MAC**: who may use the medium now, and error control.
- **LLC**: sets up the logical link above it.

The name 802 comes from the date the committee started: **February 1980**. The standards to know: **802.3** Ethernet, **802.11** Wi-Fi, **802.15** Bluetooth, **802.5** Token Ring, **802.2** LLC.

A cable name reads **speed, signal, cable**. `100 Base TX` is 100 Mb/s, baseband, twisted pair. `1000 Base T` is 1 Gb/s on twisted pair.

<details><summary>Try it: which standard covers Wi-Fi?</summary>

802.11.

</details>

### Step 6: TCP, UDP and ports

IP carries packets between **machines**. The transport layer carries them between **applications** on those machines.

- **TCP** is like a registered letter: connected, reliable, in order, with flow and congestion control. HTTP, FTP and Telnet use it.
- **UDP** is like a postcard: no connection, no guarantee, but small and fast. DNS, SNMP, DHCP and video or voice use it.

A **port** is a 16-bit number that names one application on a machine. Ports **1–1023** are privileged: only the administrator can open them. Ports **1024–65535** are free for users.

A **socket** is IP address + port, like a building address + flat number. A **connection** is the 5-tuple (protocol, source IP, source port, destination IP, destination port).

<details><summary>Try it: a video call loses one image now and then and keeps going. TCP or UDP?</summary>

UDP. A late image is useless, so speed matters more than a guarantee.

</details>

### Step 7: hub, switch, router

- A **hub** (layer 1) copies every frame to all the other ports, like shouting in a room.
- A **switch** (layer 2) reads the destination MAC address and sends the frame only to the right port, like a receptionist handing a letter to one person.
- A **router** (layer 3) reads the destination IP address and sends the packet towards the right network, like the post office sending a letter to another town.

<details><summary>Try it: which device looks at IP addresses?</summary>

The router.

</details>

### Exam recipe: "TCP or UDP?"

1. Does the application need every byte, in order? Then **TCP** (web, file transfer, remote login).
2. Is speed or a small header more important than a guarantee? Then **UDP** (DNS, DHCP, SNMP, voice, video).
3. Give one reason in a sentence: "reliable and connected" or "fast and connectionless".

### Exam recipe: write a socket and a connection

1. Find the transport protocol.
2. Find the server's well-known port and the client's chosen port.
3. Socket = IP:port, once for each side.
4. Connection = (protocol, source IP, source port, destination IP, destination port).
5. Say whether each port is privileged (1–1023) or not.

### Exam-style exercise, solved slowly

**Exercise.** Answer each question with one word and one reason.

a) An old telephone network reserves a line for each call. Which switching method?
b) A link lets both sides send at the same time. Which kind of link?
c) Which device repeats a frame on all its ports?
d) What does `10 Base T` mean?
e) An application uses port 8080. Is it privileged?

1. **a)** A line reserved for the whole call is **circuit switching**.
2. **b)** Sending both ways at the same time needs two channels: **full duplex**.
3. **c)** Repeating on all ports, without reading addresses, is a **hub**.
4. **d)** Speed, signal, cable: **10 Mb/s, baseband, twisted pair**.
5. **e)** 8080 is above 1023, so it is **not privileged**.

### Remember this

- Circuit reserves, packet shares, cell uses 53 bytes (ATM).
- Simplex one way, half duplex in turns, full duplex both at once.
- IEEE 802 covers layers 1 and 2: MAC and LLC. 802.3 Ethernet, 802.11 Wi-Fi.
- TCP reliable and connected, UDP fast and connectionless.
- Ports 1–1023 privileged. Socket = IP + port. Connection = 5-tuple.
- Hub repeats, switch uses MAC, router uses IP.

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

Q: Can two connections end at the same socket?
A: Yes. Two browser tabs reach the same server socket (41.0.0.9:80). Their client ports differ, so their 5-tuples differ.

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
