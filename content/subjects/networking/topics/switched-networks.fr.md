---
id: switched-networks
title: Réseaux commutés (chapitre 1)
lang: fr
---

## Learn

### Les services réseau

On met des équipements en réseau pour que certains offrent des **services** aux autres. Un protocole est le langage qu'un service parle entre client et serveur. Un même ordinateur peut être serveur pour un service et client pour un autre.

| Service | Protocoles |
| --- | --- |
| Partage de fichiers | SMB/CIFS, FTP, HTTP, NFS, WebDAV, POP/SMTP |
| Authentification | LANMAN, NIS (Yellow Pages), LDAP |
| Résolution de noms | ARP/RARP (IP ↔ MAC), DNS (nom → IP) |
| Contrôle et gestion | ICMP (ping), SNMP, Telnet, HTTPS, DHCP |
| Routage | Routes statiques, iptables (filtrage et NAT), proxy, RIP |
| Partage d'imprimantes | NetBIOS, CUPS |

### Les réseaux convergents

Un réseau **convergent** transporte la voix, les données et la vidéo sur un seul réseau partagé. Tout est numérisé, donc des systèmes communs peuvent le traiter. Il n'y a qu'un réseau à gérer, ce qui économise beaucoup en installation et en exploitation.

Le réseau commuté **sans frontières** de Cisco connecte n'importe qui, n'importe où, sur n'importe quel équipement, en sécurité. Sa conception suit quatre principes : **hiérarchique**, **modulaire**, **résilient** et **flexible**.

### La hiérarchie à trois couches

<figure class="fig">
<svg viewBox="0 0 340 238" role="img" aria-label="Modèle à trois couches : cœur, distribution, accès">
<path class="f-line" d="M155,19 H185 M85,34 V104 M255,34 V104 M70,134 L42,204 M100,134 L128,204 M240,134 L212,204 M270,134 L298,204"/>
<rect class="f-a" x="15" y="4" width="140" height="30" rx="6"/>
<text class="f-b" x="85" y="24.4">Cœur</text>
<rect class="f-a" x="185" y="4" width="140" height="30" rx="6"/>
<text class="f-b" x="255" y="24.4">Cœur</text>
<rect class="f-a" x="10" y="104" width="150" height="30" rx="6"/>
<text class="f-b" x="85" y="124.4">Distribution</text>
<rect class="f-a" x="180" y="104" width="150" height="30" rx="6"/>
<text class="f-b" x="255" y="124.4">Distribution</text>
<rect class="f-a" x="4" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="42" y="224.4">Accès</text>
<rect class="f-a" x="90" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="128" y="224.4">Accès</text>
<rect class="f-a" x="174" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="212" y="224.4">Accès</text>
<rect class="f-a" x="260" y="204" width="76" height="30" rx="6"/>
<text class="f-b" x="298" y="224.4">Accès</text>
</svg>
</figure>
<p class="caption">Le cœur en haut, la distribution au milieu, l'accès près des utilisateurs.</p>

| Couche | Rôle |
| --- | --- |
| **Cœur** (core) | Commuter les paquets le plus vite possible. Ne jamais inspecter leur contenu |
| **Distribution** | Domaines de broadcast et de multicast, **routage inter-VLAN**, sécurité, changement de média |
| **Accès** | Point d'entrée des utilisateurs : bande passante partagée ou commutée, filtrage MAC |

Un **bloc de commutation** est distribution plus accès. Les switchs d'accès ont des liens redondants, rendus sûrs par le Spanning Tree. Un bloc est trop gros quand les routeurs de distribution saturent, ou quand les broadcasts ralentissent tout.

Un **bloc central** devient nécessaire dès qu'il y a deux blocs de commutation ou plus. Tout le trafic entre blocs, vers le WAN et Internet le traverse. On utilise au moins deux équipements de cœur pour la redondance.

### Formats de switchs

- **Fixe** : un nombre de ports fixé, sans extension.
- **Modulaire** (châssis) : accepte des cartes de ligne supplémentaires.
- **Empilable** : plusieurs switchs reliés et gérés comme un seul.

### La table d'adresses MAC

Un switch tient une **table MAC**, aussi appelée table **CAM**. Elle associe chaque adresse MAC à un port.

1. Une trame arrive. Le switch **apprend** sa MAC **source** sur le port d'entrée.
2. Si la MAC de **destination** est dans la table, la trame sort par ce port seulement.
3. Si elle est inconnue, le switch l'**inonde** sur tous les ports sauf celui d'entrée.

Exemple du TD 1, avec PC-A sur le port 1, PC-B sur le port 2, PC-C sur le port 3 :

| Trame | Appris | Transfert | Table après |
| --- | --- | --- | --- |
| A → B | A sur P1 | B inconnu : inondation vers P2, P3 | A-P1 |
| B → A | B sur P2 | A connu : P1 seulement | A-P1, B-P2 |
| C → B | C sur P3 | B connu : P2 seulement | A-P1, B-P2, C-P3 |

### Deux méthodes de transfert

| | **Store and forward** | **Cut-through** |
| --- | --- | --- |
| Commence à émettre | Après avoir stocké toute la trame | Dès que la MAC de destination est lue (environ 10 µs) |
| Vérification du FCS | Oui, les trames erronées sont rejetées | Non |
| Mise en mémoire tampon | Oui | Non |
| Inconvénient | Plus lent | Des trames corrompues peuvent passer |

### Ethernet II ou IEEE 802.3

Les deux trames contiennent : préambule, délimiteur de début, MAC destination, MAC source, un champ de 2 octets, les données et le **FCS** (un CRC). La source est toujours unicast. La destination peut être unicast, multicast ou broadcast.

Le champ de 2 octets décide du type :

- **≤ 1500** : c'est une **longueur**, donc la trame est **802.3**.
- **> 1500** : c'est un **type** (EtherType), donc la trame est **Ethernet II**. `0x0800` signifie IPv4.

Une trame fait au moins **64 octets** (6 + 6 + 2 + 46 + 4). Quand les données font moins de 46 octets, des octets à zéro appelés **bourrage** (PAD) comblent le manque.

### Domaines de collision et de broadcast

Un **domaine de collision** est un segment où les équipements se disputent le support. Chaque **port de switch** est son propre domaine de collision. Tous les ports d'un **hub** en partagent un seul.

Un **domaine de broadcast** est la zone où une trame de broadcast est entendue. Un switch inonde les broadcasts, donc tous ses ports partagent un domaine de broadcast, de même que des switchs reliés entre eux. Seul un **routeur** (ou un VLAN) sépare les domaines de broadcast.

| Équipement | Sépare les domaines de collision ? | Sépare les domaines de broadcast ? |
| --- | --- | --- |
| Hub | Non | Non |
| Switch | Oui, un par port | Non |
| Routeur | Oui | Oui |

Les switchs réduisent la congestion : ils segmentent le LAN, fonctionnent en full duplex, mettent les trames en tampon et utilisent des ports rapides. Les liens redondants entre switchs créent des **boucles** et des **tempêtes de broadcast**, que le Spanning Tree empêche.

<details><summary>Vérifie-toi</summary>

Quatre PC sont sur un hub. Le hub est relié au port 1 d'un switch. Trois autres PC sont sur les ports 2, 3 et 4. Combien de domaines de collision et de broadcast ?

Quatre domaines de collision : le segment du hub et les ports 2, 3, 4. Un seul domaine de broadcast, car rien ne route.

</details>

## Key points

- Hiérarchie : cœur (vitesse), distribution (politiques, routage inter-VLAN), accès (utilisateurs).
- Le switch apprend les MAC **source** et inonde les **destinations** inconnues.
- Store and forward vérifie le FCS. Cut-through est plus rapide mais ne vérifie rien.
- Champ ≤ 1500 : longueur 802.3. Au-dessus de 1500 : type Ethernet II.
- Trame minimale 64 octets. Les données courtes reçoivent du bourrage.
- Switch : un domaine de collision par port, un domaine de broadcast. Le routeur sépare les broadcasts.

## Cards

Q: Que fait la couche cœur ?
A: Elle commute les paquets le plus vite possible, sans traiter leur contenu.

Q: Quelle couche fait le routage inter-VLAN ?
A: La couche distribution.

Q: Qu'est-ce que la table CAM ?
A: La table d'adresses MAC du switch : chaque adresse MAC associée à un port.

Q: Que fait un switch d'une trame destinée à une MAC inconnue ?
A: Il l'inonde sur tous les ports sauf celui d'arrivée.

Q: Quelle MAC un switch apprend-il d'une trame ?
A: La MAC source, liée au port d'entrée.

Q: Store and forward : un avantage et un inconvénient.
A: Il vérifie le FCS et rejette les trames erronées, mais il est plus lent.

Q: Le champ type/longueur vaut 0x0800. Quel type de trame ?
A: 0x0800 = 2048 > 1500, donc Ethernet II transportant de l'IPv4.

Q: Taille minimale d'une trame Ethernet ?
A: 64 octets : 6 + 6 + 2 + 46 de données + 4 de FCS.

Q: Qu'est-ce que le bourrage (padding) ?
A: Des octets à zéro ajoutés pour que la trame atteigne la taille minimale.

Q: Un switch sépare-t-il les domaines de broadcast ?
A: Non. Seul un routeur (ou les VLAN) le fait.

Q: Trois formats de switchs ?
A: Fixe, modulaire, empilable.

## Quiz

### Le champ type/longueur d'une trame vaut 0x05DC (1500). Qu'est-ce que c'est ?
- [x] Une trame 802.3, le champ est une longueur
- [ ] Une trame Ethernet II, le champ est un type
- [ ] Une trame invalide
> Au plus 1500 signifie longueur, donc 802.3.

### Quelle méthode laisse passer des trames corrompues ?
- [ ] Store and forward
- [x] Cut-through
> Cut-through commence à émettre avant l'arrivée du FCS.

### Un switch avec 24 ports utilisés, sans VLAN. Combien de domaines de broadcast ?
- [x] 1
- [ ] 24
- [ ] 2
> Les switchs inondent les broadcasts sur tous les ports.

### Quel équipement coupe un domaine de broadcast ?
- [ ] Hub
- [ ] Switch
- [x] Routeur
> Un routeur ne transfère pas les broadcasts.

### Pourquoi la couche cœur évite-t-elle de traiter le contenu des paquets ?
- [x] Pour commuter le plus vite possible
- [ ] Parce qu'elle n'a pas d'adresse IP
- [ ] Parce que STP la bloque
> Les politiques appartiennent à la couche distribution.

## Practice

1. Une capture montre la destination `01:00:5E:00:00:01`, la source `00:1A:2B:3C:4D:5E`, le champ `08 00`, puis des données qui finissent par des octets à zéro. Analyse-la.
   <details><summary>Solution</summary>

   La destination est une adresse multicast (elle commence par 01:00:5E). La source est unicast. Le champ vaut 0x0800 = 2048 > 1500, donc c'est de l'Ethernet II et la charge utile est de l'IPv4. Les zéros de fin sont du bourrage jusqu'au minimum de 64 octets. Le FCS manque car la carte réseau le retire avant la capture.

   </details>

2. Deux PC sur un hub, le hub sur le port 1 du switch S, deux PC sur les ports 2 et 3, et le port 4 de S vers un routeur dont l'autre côté a un PC. Compte les domaines.
   <details><summary>Solution</summary>

   Domaines de collision : segment du hub, port 2, port 3, le lien S–routeur, et l'autre lien du routeur. Cela fait 5. Domaines de broadcast : le côté switch et l'autre côté du routeur, donc 2.

   </details>
