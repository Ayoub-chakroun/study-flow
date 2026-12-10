---
id: net-2026-exam
subject: networking
type: past-exam
kind: exam
year: 2026
session: January
duration_min: 90
lang: fr
source: ISIMM L2 Info, exam of January 2026, S. Azzaz (read from a scan, solutions written for this app)
---

## Terms

serveur DHCP :: DHCP server
paramètres configurés :: settings to configure
résolveur :: resolver
serveur DNS cache / primaire / secondaire / forwarder :: caching / primary / secondary / forwarding DNS server
serveur root :: root server
déléguer un sous-domaine :: to delegate a sub-domain
enregistrement :: record
migrer :: to migrate
temps d'inaccessibilité :: downtime
partage de charge :: load sharing
clone :: copy of the site
interface défaillante :: failed interface

### Exercice 1 : DHCP
topics: [transport-dhcp]

1. Quels sont les paramètres qui doivent être configurés sur un serveur DHCP ?
2. Quels sont les paramètres qui doivent être configurés sur un client DHCP ?
3. Pourquoi DHCP utilise le protocole de transport UDP ?
4. Peut-on avoir deux serveurs DHCP dans un même LAN ? Comment ?
5. Quand le message DHCP REQUEST est envoyé en broadcast ? Pourquoi ?
6. Quand le message DHCP REQUEST est envoyé en unicast ? Pourquoi ?

<details><summary>Solution</summary>

**1.** The pool of addresses to give (a range), the subnet mask, the default gateway, the DNS server address, and the lease duration.

**2.** Almost nothing: the client only has to be set to obtain its configuration automatically (use DHCP). It then receives IP, mask, gateway and DNS from the server.

**3.** The first messages (Discover, Request) are broadcast because the client has no IP and does not know the server. TCP works only in unicast between two known machines, so UDP is used (ports 68 and 67).

**4.** Yes, if the two servers have **different, non overlapping address pools**. Otherwise they could give the same address to two machines and cause conflicts.

**5.** Right after the Offer, when the client accepts one offer. The Request is broadcast so that the other servers also learn that their offers were refused and can free the proposed addresses.

**6.** At renewal (T1, half of the lease), when the client already has an IP and asks the same server that gave it to extend the lease. The server is known, so it is unicast.

</details>

### Exercice 2 : DNS
topics: [dns-mail]

1. Quels sont les paramètres qui doivent être configurés sur : A. un résolveur, B. un serveur DNS cache, C. un serveur DNS primaire, D. un serveur DNS secondaire, E. un serveur DNS forwarder ?
2. Peut-on configurer un résolveur d'une machine directement avec un serveur DNS root ? Pourquoi ?

On suppose que la zone `tn` est initialement gérée par un serveur DNS installé sur 193.95.32.1. On désire déléguer le sous domaine `isimm.tn` à deux serveurs DNS installés sur les machines 193.95.32.2 et 193.95.32.3.

3. Quel est le type de chaque serveur ?
4. Détailler la procédure de délégation (les enregistrements et les paramètres à configurer sur les serveurs DNS).

Sur la machine 193.95.32.4, on installe un serveur web qui doit être accessible avec le nom `www.isimm.tn`.

5. Quelles sont les configurations à réaliser sur les serveurs DNS ?

On suppose que le TTL des enregistrements est 2 jours et que le site web doit migrer à la machine 193.95.32.5. La migration doit être réalisée avec un temps d'inaccessibilité qui ne dépasse pas 2 heures.

6. Détailler les manipulations à réaliser sur les serveurs DNS.

L'administrateur décide ensuite de mettre en place un clone du site web sur une nouvelle machine (193.95.32.6).

7. Comment peut-on utiliser les serveurs DNS pour partager les accès web sur les deux serveurs web ? Expliquer.
8. Le partage de charge est-il équilibré ? Pourquoi ?

<details><summary>Solution</summary>

**1.**

- **A. Resolver**: the IP of a DNS cache or forwarder. It only sends recursive requests, and cannot be primary or secondary.
- **B. DNS cache**: the IP addresses of the root servers.
- **C. Primary**: the domain name, the zone file, and its records (type, name, IP, TTL).
- **D. Secondary**: the IP address of the primary server (it copies the zone file).
- **E. Forwarder**: the IP of one or more caches or forwarders to which it passes requests.

**2.** No. A root server only answers iterative requests (it refers you to the next server) and does not do recursive resolution for clients. The resolver asks for a final answer, so it must point to a cache or forwarder, which then does the walk from the root.

**3.** `193.95.32.1` is the **primary** server of the zone `tn`. `193.95.32.2` is the **primary** of the delegated zone `isimm.tn`, and `193.95.32.3` is its **secondary**.

**4.** Delegation:

- On the `tn` server (193.95.32.1), add NS records saying who is responsible for `isimm`, and the A records of those name servers (glue records), because their names are inside the zone they serve:

  ```
  isimm.tn.      NS  ns1.isimm.tn.
  isimm.tn.      NS  ns2.isimm.tn.
  ns1.isimm.tn.  A   193.95.32.2
  ns2.isimm.tn.  A   193.95.32.3
  ```

- On the primary of `isimm.tn` (193.95.32.2): create the zone `isimm.tn` with its zone file, the same NS records, and the A records of ns1 and ns2.
- On the secondary (193.95.32.3): configure the zone `isimm.tn` as secondary with the IP of the primary, so it downloads the zone file over TCP.

**5.** In the zone file of the primary of `isimm.tn`, add `www.isimm.tn. A 193.95.32.4` with a TTL. The secondary receives it automatically by synchronisation. Nothing is needed on `tn`.

**6. Migration.** Caches may keep the old answer for 2 days, so the TTL must be lowered **before** the move.

1. At least 2 days before, lower the TTL of the `www` record to a small value, for example 1 hour (below the 2 h limit).
2. Wait at least the old TTL (2 days), so all caches now hold records that last 1 hour.
3. On the day, change the record to `193.95.32.5` on the primary (the secondary is updated). Keep the old server running during the switch.
4. Within 1 hour all caches have expired the old record, so downtime is under the 2 h limit.
5. After that, put the TTL back to 2 days.

**7.** Add **two A records** for the same name (DNS round robin): `www.isimm.tn A 193.95.32.5` and `www.isimm.tn A 193.95.32.6`. The DNS server returns both and rotates the order, so different clients go to different servers.

**8.** Not exactly balanced. Caches and resolvers keep an answer for the whole TTL, so all clients behind the same cache will go to the same server for that time. A large provider's cache can send thousands of users to one machine. DNS also does not know if a server is busy or down.

</details>

### Exercice 3 : RIP
topics: [rip]

Réseau IPv4 : le LAN `10.0.0.0/8` relie R1 (10.0.0.1) et R4 (10.0.0.2). R1 est relié à R2 par `1.0.3.0/30` (R1 : 1.0.3.2, R2 : 1.0.3.1). R2 est relié à R4 par `1.0.2.0/30` (R2 : 1.0.2.2, R4 : 1.0.2.1) et à R3 par `1.0.1.0/30` (R2 : 1.0.1.1, R3 : 1.0.1.2). R3 est relié à R4 par `1.0.0.0/30` (R3 : 1.0.0.2, R4 : 1.0.0.1).

```mermaid
flowchart LR
  LAN[LAN 10.0.0.0/8]
  R1 --- LAN
  R4 --- LAN
  R1 ---|1.0.3.0/30| R2
  R2 ---|1.0.2.0/30| R4
  R2 ---|1.0.1.0/30| R3
  R3 ---|1.0.0.0/30| R4
```

1. On active RIP sur les routeurs. Donner la table de routage initiale de R1.
2. Décrire les annonces RIP initiales de R1.
3. Après la convergence de RIP, donner la table de routage des routeurs (seulement les routes du réseau 10.0.0.0, noté /24 sur l'énoncé).
4. Dans un premier scénario, on suppose que le routeur R1 devient défaillant. Décrire la réaction du protocole RIP.
5. On suppose maintenant que seulement l'interface 10.0.0.1 de R1 est défaillante. Quel est le comportement du protocole RIP ?

<details><summary>Solution</summary>

**1.** R1 only knows its connected networks:

| Protocol | Network | Next hop | Cost | Interface |
| --- | --- | --- | --- | --- |
| Connected | 10.0.0.0/8 | none | none | 10.0.0.1 |
| Connected | 1.0.3.0/30 | none | none | 1.0.3.2 |

**2.** R1 sends to R2 (through 1.0.3.2) the network `10.0.0.0/8` with cost 0. It does not announce `10.0.0.0/8` back on its own LAN interface (it is connected there, and split horizon applies). On the LAN side it tells R4 about `1.0.3.0/30` with cost 0.

**3.** Routes to 10.0.0.0/8 after convergence. Connected routes win over RIP.

| Router | Protocol | Next hop | Cost |
| --- | --- | --- | --- |
| R1 | Connected | none | none |
| R4 | Connected | none | none |
| R2 | RIP, two equal routes (ECMP) | R1 (1.0.3.2) and R4 (1.0.2.1) | 1 |
| R3 | RIP | R4 (1.0.0.1) | 1 |

R3 also hears the route from R2 with cost 2, which is worse, so it keeps the cost 1 route through R4.

**4. R1 fails.** The LAN is still connected to R4, so reachability does not change. R2 stops hearing from R1. After 180 s the route through R1 becomes invalid (cost 16, hold-down). R2 keeps the route through R4 (cost 1), so it only loses the second equal-cost path, and traffic goes only through R4. No outage.

**5. Only the interface 10.0.0.1 of R1 fails.** The network is directly connected to that interface, so R1 detects it at once and starts hold-down immediately: cost 16 and a flash update to R2. R2 drops its route through R1 and keeps the one through R4. Later R1 learns `10.0.0.0/8` again from R2 with cost 2 (R2 to R4, then the LAN). Hold-down makes R1 ignore worse news for a while, so it is used only after the delay.

</details>
