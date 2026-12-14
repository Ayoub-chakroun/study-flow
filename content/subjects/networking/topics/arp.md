---
id: arp
title: ARP, linking IP and MAC addresses
lang: en
minutes: 15
tags: [network, arp, mac, ip]
prereqs: [lan-ethernet]
---

## Learn

### Why ARP

On a LAN machines talk through MAC addresses (link layer). But routers never use MAC addresses to carry a packet across networks. They use IP addresses. We need a way to link the two. That is the job of **ARP** (Address Resolution Protocol).

ARP gives the **MAC address that matches a known IP address**. Every machine has an IP address (logical), a MAC address (physical) and a routing table.

### Two machines on the same LAN

Machine A (192.0.2.1) wants to send data to B (192.0.2.2) and does not know B's MAC.

1. **ARP request**. A sends a frame to the broadcast MAC `FF:FF:FF:FF:FF:FF`. Every host of the LAN receives it. The content is: source IP, source MAC, destination IP (192.0.2.2), destination MAC unknown (all zeros).
2. **Reception**. Everybody gets the frame, but only B owns the asked IP.
3. **ARP reply**. B answers A in **unicast**, directly to A's MAC, giving its own IP and MAC.

A stores the answer in its **ARP table**, then sends the IP data inside frames to B.

<figure class="fig">
<svg viewBox="0 0 340 289" role="img" aria-label="ARP: A asks for the MAC address of B">
<rect class="f-a" x="3" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="57" y="21.7">A</text>
<text class="f-xs" x="57" y="37.7">192.0.2.1</text>
<rect class="f-a" x="116" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="170" y="29.7">All hosts</text>
<rect class="f-a" x="230" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="283" y="21.7">B</text>
<text class="f-xs" x="283" y="37.7">192.0.2.2</text>
<path class="f-conn f-dash" d="M57,48 V287 M170,48 V287 M283,48 V287"/>
<text class="f-s f-ink f-halo" x="113" y="79.0">ARP request (broadcast):</text>
<text class="f-s f-ink f-halo" x="113" y="96.0">who has 192.0.2.2?</text>
<path class="f-line" d="M57,108 L160.0,108"/>
<polygon class="f-head" points="168.0,108 157.0,102 157.0,114"/>
<text class="f-s f-ink f-halo" x="227" y="139.0">B recognises its IP</text>
<path class="f-line f-dash" d="M170,151 L273.3,151"/>
<polygon class="f-head" points="281.3,151 270.3,145 270.3,157"/>
<text class="f-s f-ink f-halo" x="170" y="182.0">ARP reply (unicast):</text>
<text class="f-s f-ink f-halo" x="170" y="199.0">192.0.2.2 is at MAC of B</text>
<path class="f-line" d="M283,211 L66.7,211"/>
<polygon class="f-head" points="58.7,211 69.7,205 69.7,217"/>
<rect class="f-box" x="4" y="229" width="196" height="46" rx="4"/>
<text class="f-s f-ink" x="102" y="248.0">A stores it in its ARP</text>
<text class="f-s f-ink" x="102" y="265.0">table</text>
</svg>
</figure>

### Through a router

If the destination is on another LAN, the ARP broadcast cannot cross the router. So:

1. A sends an ARP request to find the MAC of its **gateway** (the router interface, MACR1).
2. The router answers with MACR1.
3. A sends the IP packet inside a frame to MACR1.
4. The router forwards the packet to the other network.
5. It sends an ARP request on LAN2 to find the MAC of C.
6. C answers, and the router sends the frame to C.

**Key rule:** IP addresses stay the same from end to end, but **MAC addresses change at every hop**, because the frame is rebuilt on each network. ARP works only inside one local network.

## Learn (beginner)

### Names and phone numbers

You know your friend's name (the IP address) but you need the phone number (the MAC address) to call. ARP is like standing in a room and shouting: "Who is Sara?". Everyone hears. Only Sara answers: "It's me, my number is ...". You write it down in your notebook (the ARP table) so you do not need to shout again.

### Why shout and not whisper?

At first you do not know who Sara is, so you cannot talk to her directly. You must shout to everyone, which is broadcast. But her answer is directed to you only, which is unicast, because she now knows who asked.

### Different rooms

If Sara is in another room, shouting is useless, since the shout does not pass through the wall. You give your message to the doorman (the router). You find the doorman's number with ARP, send him the message, and he shouts in the other room to find Sara.

### What changes along the way?

Imagine a parcel travelling by relay. The final address on the parcel (IP) never changes. But the courier changes at every relay, so the "from" and "to" courier (MAC) change each time.

### Check yourself

Is an ARP request broadcast or unicast? And the reply?

<details><summary>Answer</summary>

The request is broadcast (FF:FF:FF:FF:FF:FF). The reply is unicast.

</details>

### In one sentence

ARP asks "who has this IP?" by broadcast and gets the MAC back by unicast, and it only works inside one LAN.

## Key points

- ARP links an IP address to a MAC address.
- Request is broadcast. Reply is unicast.
- Result is saved in the ARP table.
- Other network: ask ARP for the gateway's MAC, not the final machine's.
- IP stays constant. MAC changes at each hop.

## Cards

Q: What does ARP do?
A: It finds the MAC address that corresponds to a known IP address on the local network.

Q: Is an ARP request broadcast or unicast? And the reply?
A: The request is broadcast (FF:FF:FF:FF:FF:FF). The reply is unicast.

Q: What is in an ARP request?
A: Source IP and MAC, destination IP, and an unknown (zero) destination MAC.

Q: Where does the answer go?
A: Into the ARP table of the asking machine.

Q: A and C are on different LANs. Whose MAC does A look for?
A: The MAC of its default gateway (the router interface).

Q: What changes at each hop: IP or MAC?
A: The MAC addresses change. The IP addresses stay the same.

Q: Can an ARP request cross a router?
A: No. Broadcasts stay inside the LAN.

## Quiz

### How is an ARP request sent?
- [ ] Unicast to the target
- [x] Broadcast to all hosts of the LAN
- [ ] Multicast
> The sender does not yet know the target MAC.

### Machine A sends to a machine on another LAN. What does A ARP for?
- [ ] The final machine's MAC
- [x] The gateway's MAC
- [ ] Nothing
> A hands the packet to the router.

### What stays unchanged along the path?
- [x] Source and destination IP
- [ ] Source MAC
- [ ] Destination MAC
> MAC addresses are rebuilt per network.

## Practice

1. A (192.0.0.2) sends to P4 (192.0.1.2) through router R with LAN1 192.0.0.0/24 and LAN2 192.0.1.0/24. List the ARP exchanges.
   <details><summary>Solution</summary>

   First A asks "who has 192.0.0.254?" (the router, broadcast on LAN1) and R answers with MAC1. A sends the frame to MAC1 with destination IP 192.0.1.2. Then R sees that 192.0.1.0/24 is on its second interface, asks "who has 192.0.1.2?" on LAN2, and P4 answers with its MAC. R sends the frame with source MAC = R's interface 2 and destination MAC = P4. The IP source and destination never change.

   </details>
