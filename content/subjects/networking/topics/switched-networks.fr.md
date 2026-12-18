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

### Exemple résolu : compter les domaines de collision et de broadcast

**Énoncé** (type examen) : le routeur R a deux interfaces. G0/0 va au switch SW. Sur SW se trouvent PC1, PC2 et le hub H1, avec PC3 et PC4 sur H1. G0/1 va au hub H2, avec PC5 et PC6 dessus. Compte les domaines de collision et de broadcast.

**Étape 1 : domaines de collision sur le switch.** Chaque port de switch utilisé est un domaine : le port vers R, PC1, PC2 et le port vers H1. Cela fait **4**. PC3 et PC4 partagent le domaine de H1, donc ils n'ajoutent rien.

**Étape 2 : domaines de collision de l'autre côté.** H2 ne coupe rien, donc G0/1 de R, PC5 et PC6 forment **1** domaine.

**Étape 3 : total des domaines de collision.** 4 + 1 = **5**.

**Étape 4 : domaines de broadcast.** Seul le routeur les coupe, un par interface utilisée : **2**. Les hubs et les switchs ne les coupent pas.

**Vérification.** Un broadcast de PC3 atteint PC1, PC2, PC4 et G0/0 de R, mais jamais PC5 ni PC6.

### Exemple d'examen : le DS de novembre, un hub et deux switchs

Le DS 2026 (noté sur 8 points) utilisait ce réseau. PC1 et PC2 sont sur le hub H1, relié au port 1 du switch S1. Le port 2 de S1 va vers le port 1 de S2. PC3 est sur le port 2 de S2 et PC4 sur le port 3.

```graph
H1 hub at 0 1
S1 switch at 1.5 0
S2 switch at 3.3 0
PC1 pc at -0.4 2.3
PC2 pc at 0.7 2.3
PC3 pc at 2.7 1.6
PC4 pc at 3.9 1.6
PC1 - H1
PC2 - H1
H1 - S1:p1
S1:p2 - S2:p1
S2:p2 - PC3
S2:p3 - PC4
step: Le réseau du DS. Les numéros de port sont écrits à côté de chaque switch.
step: **Domaines de collision : 4.** Tout ce qui est sur le hub forme un domaine (1). Chaque autre lien de switch en forme un (2, 3, 4).
note PC1-H1 1
note PC2-H1 1
note H1-S1 1
note S1-S2 2
note S2-PC3 3
note S2-PC4 4
focus PC1-H1 PC2-H1 H1-S1
step: **3a. PC1 envoie à PC2, tables vides.** H1 répète partout. S1 et S2 apprennent PC1 sur le port 1, ne connaissent pas PC2, donc ils inondent.
plain PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3 S2-PC4
note PC1-H1
note PC2-H1
note H1-S1
note S1-S2
note S2-PC3
note S2-PC4
focus PC1
done PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3 S2-PC4
note S1 PC1: p1
note S2 PC1: p1
step: **3b. PC3 envoie à PC1.** Les deux switches apprennent PC3 sur le port 2. Ils connaissent PC1, donc PC4 ne reçoit rien. H1 copie quand même vers PC2.
plain PC1 PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3 S2-PC4
focus PC3
done PC1-H1 PC2-H1 H1-S1 S1-S2 S2-PC3
dim S2-PC4
note S1 PC1: p1, PC3: p2
note S2 PC1: p1, PC3: p2
step: **3d. PC1 envoie à PC3.** Les tables sont remplies, donc S1 et S2 envoient chacun vers le port 2 seulement. PC2 reçoit quand même une copie du hub.
plain PC3
focus PC1
```

**1. Domaines de collision : 4.** Le hub répète tout, donc PC1, PC2, H1 et le port 1 de S1 partagent un domaine. Le lien S1–S2 en est un deuxième, et les liens vers PC3 et PC4 en font deux de plus.

**2. Domaines de diffusion : 1.** Il n'y a pas de routeur, et hubs et switchs laissent passer les broadcasts.

**3a. Tables vides, PC1 envoie à PC2.** H1 répète la trame vers PC2 et vers S1. S1 apprend PC1 sur le port 1 ; PC2 est inconnu, donc S1 inonde vers le port 2. S2 apprend PC1 sur le port 1 ; PC2 est inconnu, donc S2 inonde vers PC3 et PC4.
Reçoivent : **H1, PC2, S1, S2, PC3, PC4**.

**3b. PC3 envoie à PC1.** S2 apprend PC3 sur le port 2. PC1 est connu sur le port 1, donc la trame va seulement vers S1. S1 apprend PC3 sur le port 2 et envoie sur le port 1, où H1 la répète vers PC1 et PC2.
Reçoivent : **S2, S1, H1, PC1, PC2**. PC4 ne reçoit rien.

**3c. Les tables maintenant.**

| Switch | MAC | Port |
| --- | --- | --- |
| S1 | PC1 | 1 |
| S1 | PC3 | 2 |
| S2 | PC1 | 1 |
| S2 | PC3 | 2 |

**3d. PC1 envoie à PC3.** H1 répète la trame vers PC2 et S1. Les deux switchs connaissent PC3, donc S1 envoie sur le port 2 et S2 sur le port 2.
Reçoivent : **H1, PC2, S1, S2, PC3**. PC2 reçoit quand même une copie à cause du hub, mais PC4 ne reçoit rien.

**4. H1 remplacé par un switch S3.** Chaque lien devient son propre domaine de collision : PC1–S3, PC2–S3, S3–S1, S1–S2, S2–PC3 et S2–PC4. Cela fait **6 domaines de collision**, et toujours **1 domaine de diffusion**.

Les notes de l'enseignant disent que chaque réponse doit être justifiée. Écris donc l'apprentissage et la raison de chaque décision de transfert, comme ci-dessus, pas seulement la liste des équipements.

### Erreurs fréquentes

- **Dire que le switch apprend la MAC de destination.** Il apprend la MAC **source**, sur le port d'entrée de la trame.
- **Renvoyer une destination inconnue par le port d'entrée.** L'inondation va vers tous les ports **sauf** celui d'entrée.
- **Dire qu'un switch coupe les domaines de broadcast.** Sans VLAN, tous ses ports en partagent un seul. Seuls un routeur ou des VLAN les coupent.
- **Compter un domaine de collision par PC derrière un hub.** Tous les équipements d'un hub en partagent un seul.
- **Compter deux fois un lien entre deux switchs.** Les deux ports à ses bouts forment un seul domaine de collision.
- **Oublier le hub et les switchs dans une liste « qui reçoit ».** Liste chaque équipement par lequel passe la trame.
- **Lire 0x0800 comme une longueur.** 0x0800 vaut 2048, plus que 1500, donc c'est un type : IPv4 dans une trame Ethernet II.
- **Dire que le cut-through vérifie le FCS.** Il commence à envoyer avant la fin de la trame, donc il ne peut pas.

### En une phrase

Un switch apprend les MAC sources, envoie une destination connue vers un seul port et inonde les inconnues, donne à chaque port son propre domaine de collision et garde un seul domaine de broadcast.

## Learn (beginner)

### Ce que tu sauras faire

- Nommer les trois couches d'un réseau commuté et le rôle de chacune.
- Remplir la table MAC d'un switch trame par trame.
- Choisir entre store and forward et cut-through.
- Distinguer une trame Ethernet II d'une trame 802.3 et calculer le bourrage.
- Compter les domaines de collision et de broadcast.

### Étape 1 : services et réseaux convergents

On relie des équipements pour que certains **offrent des services** aux autres : partage de fichiers, impression, résolution de noms (DNS), adresses (DHCP). La machine qui offre est le **serveur**, celle qui demande est le **client**. Le même ordinateur peut être serveur pour un service et client pour un autre.

Un réseau **convergent** transporte la voix, les données et la vidéo sur un seul réseau partagé. Un réseau au lieu de trois coûte moins cher à installer et à exploiter.

<details><summary>Essaie : ton PC partage un dossier et navigue aussi sur le web. Serveur ou client ?</summary>

Les deux : serveur pour le dossier partagé, client du serveur web.

</details>

### Étape 2 : trois couches, comme des routes

Un grand réseau commuté se construit en trois couches. Pense aux routes.

- **Accès** : les petites rues. Les utilisateurs s'y branchent.
- **Distribution** : les grands axes. Les règles s'appliquent ici : sécurité, limites des broadcasts, **routage inter-VLAN**.
- **Cœur** : l'autoroute. Elle fait seulement passer le trafic le plus vite possible et ne regarde jamais l'intérieur des paquets.

Un **bloc de commutation** est la distribution plus ses switchs d'accès. Dès qu'il y a deux blocs ou plus, un **cœur** les relie.

<details><summary>Essaie : dans quelle couche se fait le routage entre VLAN ?</summary>

La distribution.

</details>

### Étape 3 : comment un switch apprend (la table MAC)

Un switch tient une **table MAC** (aussi appelée table **CAM**) : quelle adresse MAC se trouve derrière quel port. Elle commence vide. Pour chaque trame, il fait trois choses :

1. **Apprendre** : écrire la MAC **source** de la trame à côté du port d'entrée.
2. **Destination connue** : envoyer la trame par ce seul port.
3. **Destination inconnue** : l'**inonder** sur tous les ports sauf celui d'entrée.

Une trame de broadcast (`FF:FF:FF:FF:FF:FF`) est toujours inondée.

C'est comme un nouveau réceptionniste. Quand quelqu'un dépose une lettre, il note de quel bureau vient cette personne. Les lettres suivantes pour elle vont directement là. Une lettre pour un nom inconnu part vers tous les bureaux.

<details><summary>Essaie : la table est vide et PC-A (port 1) envoie à PC-B. Qu'écrit le switch, et où va la trame ?</summary>

Il écrit A sur le port 1. B est inconnu, donc la trame part vers tous les ports sauf le port 1.

</details>

### Étape 4 : deux façons de transmettre

- **Store and forward** : le switch reçoit toute la trame, vérifie son **FCS** (le code d'erreur à la fin) et la jette si elle est abîmée. Plus sûr, un peu plus lent.
- **Cut-through** : le switch commence à envoyer dès qu'il a lu la MAC de destination. Plus rapide, mais une trame abîmée passe car le FCS n'est pas vérifié.

<details><summary>Essaie : quelle méthode peut jeter une trame abîmée ?</summary>

Store and forward, car elle lit le FCS avant d'envoyer.

</details>

### Étape 5 : à l'intérieur d'une trame Ethernet

Une trame contient, dans l'ordre : préambule, délimiteur de début, **MAC de destination**, **MAC source**, un champ de 2 octets, les données, et le **FCS**.

Ce champ de 2 octets a deux sens :

- valeur **≤ 1500** : c'est la **longueur** des données, donc la trame est **IEEE 802.3** ;
- valeur **> 1500** : c'est le **type** de ce qu'elle contient, donc la trame est **Ethernet II**. `0x0800` veut dire IPv4.

Une trame fait au moins **64 octets** : 6 (destination) + 6 (source) + 2 (champ) + 46 (données) + 4 (FCS). Avec moins de 46 octets de données, des zéros appelés **bourrage** (padding) comblent le manque.

<details><summary>Essaie : une trame transporte 20 octets de données. Combien d'octets de bourrage ?</summary>

46 − 20 = 26 octets.

</details>

### Étape 6 : domaines de collision et domaines de broadcast

Un **domaine de collision** est une partie du réseau où les équipements peuvent parler en même temps et se brouiller, comme des personnes qui partagent un seul canal de talkie-walkie.

- Un **hub** ne lit aucune adresse. Il répète chaque trame sur tous ses autres ports, donc tous ses ports partagent **un seul** domaine de collision.
- Un **switch** donne à **chaque port** son propre domaine de collision.

Un **domaine de broadcast** est tout l'endroit où un broadcast est entendu, comme tous ceux qui entendent une annonce dans un bâtiment.

- Un hub et un switch laissent tous les deux passer les broadcasts : **un seul** domaine de broadcast.
- Un **routeur** arrête les broadcasts : chaque interface de routeur commence un nouveau domaine de broadcast. Les VLAN les coupent aussi.

| Équipement | Coupe les domaines de collision | Coupe les domaines de broadcast |
| --- | --- | --- |
| Hub | Non | Non |
| Switch | Oui, un par port | Non |
| Routeur | Oui | Oui |

<details><summary>Essaie : un switch a 12 PC branchés et aucun VLAN. Combien de domaines de chaque sorte ?</summary>

12 domaines de collision, 1 domaine de broadcast.

</details>

<details><summary>Essaie : PC1 et PC2 sont sur un hub, et le hub est branché sur le port 1 d'un switch. PC1 envoie une trame à PC2. Quels équipements la reçoivent ?</summary>

Le hub, PC2 et le switch. Le hub répète la trame sur tous ses autres ports, donc le switch en reçoit aussi une copie. Le switch apprend PC1 sur le port 1. S'il connaît déjà PC2 sur le port 1, il jette la trame, car PC2 l'a déjà. Si PC2 est inconnu, il inonde la trame vers ses autres ports.

</details>

### Méthode pour l'examen : remplir la table MAC

1. Pars de la table donnée (souvent vide).
2. Pour chaque trame, dans l'ordre : écris MAC source → port d'entrée, sauf si elle y est déjà.
3. Cherche la destination. Connue : un seul port. Inconnue ou broadcast : tous les ports sauf celui d'entrée.
4. Écris la table après chaque trame. N'utilise pas une trame suivante pour répondre à une précédente.

### Méthode pour l'examen : compter les domaines

1. **Collision** : compte les câbles qui arrivent sur un port de switch ou une interface de routeur, un domaine par câble. Un câble entre deux switchs, ou entre un switch et un routeur, compte **une seule fois**, pas une fois par extrémité.
2. Un hub et tout ce qui y est branché comptent pour **un seul** domaine, avec le câble qui va du hub au switch ou au routeur.
3. **Broadcast** : compte les interfaces de routeur utilisées (et les VLAN, s'il y en a). Les hubs et les switchs n'ajoutent rien.

### Méthode pour l'examen : qui reçoit la trame ?

1. Pars de l'émetteur et suis la trame un équipement à la fois.
2. **Hub** : il répète la trame vers tous ses autres ports et n'apprend rien.
3. **Switch** : apprends d'abord la MAC source sur le port d'entrée. Ensuite, si la destination est connue, envoie sur ce seul port (jette la trame si c'est le port d'entrée). Si elle est inconnue ou si c'est un broadcast, envoie sur tous les ports sauf celui d'entrée.
4. Liste chaque équipement atteint, hubs et switchs compris. Mets les tables à jour avant de répondre à la question suivante.

### Exercice type examen, résolu lentement

**Exercice.** Un switch a PC-A sur le port 1, PC-B sur le port 2, PC-C sur le port 3 et PC-D sur le port 4. Sa table MAC est vide. Ces trames sont envoyées dans l'ordre : A → D, D → A, B → broadcast, C → B. Pour chacune, donne ce que le switch apprend, où va la trame, et la table après.

Suis les quatre trames avec Suivant. La note à côté du switch est sa table MAC. Les liens foncés et épais reçoivent une copie de la trame (inondation). Le vert est le seul port utilisé pour une destination connue.

```graph
SW switch at 1.5 1.2
A pc at 0 0
B pc at 3 0
C pc at 0 2.4
D pc at 3 2.4
SW:1 - A
SW:2 - B
SW:3 - C
SW:4 - D
note SW vide
step: La table MAC est vide. Quatre PC, un par port.
step: **A → D.** Le switch apprend A sur le port 1. D est inconnu, la trame est donc inondée sur les ports 2, 3 et 4.
focus A
note SW A-1
seen SW-B SW-C SW-D
step: **D → A.** Il apprend D sur le port 4. A est connu : port 1 seulement.
plain A SW-B SW-C SW-D
focus D
note SW A-1, D-4
good SW-A
step: **B → broadcast.** Il apprend B sur le port 2. Un broadcast est toujours inondé : ports 1, 3 et 4.
plain D SW-A
focus B
note SW A-1, D-4, B-2
seen SW-A SW-C SW-D
step: **C → B.** Il apprend C sur le port 3. B est connu : port 2 seulement. La table contient maintenant les quatre PC.
plain B SW-A SW-C SW-D
focus C
note SW A-1, D-4, B-2, C-3
good SW-B
```

1. **A → D.** Apprend A sur le port 1. D est inconnu : inondation vers les ports 2, 3, 4. Table : A-1.
2. **D → A.** Apprend D sur le port 4. A est connu : port 1 seulement. Table : A-1, D-4.
3. **B → broadcast.** Apprend B sur le port 2. Un broadcast est toujours inondé : ports 1, 3, 4. Table : A-1, D-4, B-2.
4. **C → B.** Apprend C sur le port 3. B est connu : port 2 seulement. Table : A-1, D-4, B-2, C-3.

**Réponse :** après quatre trames, le switch connaît les quatre PC, et seules la première et la troisième trames ont été inondées.

### À retenir

- Le cœur va vite, la distribution applique les règles, l'accès relie les utilisateurs.
- Le switch apprend les MAC **sources** et inonde les destinations inconnues et les broadcasts.
- Store and forward vérifie le FCS. Cut-through non.
- Champ de 2 octets ≤ 1500 : longueur 802.3. Au-dessus de 1500 : type Ethernet II.
- Trame minimale de 64 octets, avec bourrage jusqu'à 46 octets de données.
- Switch : un domaine de collision par port, un domaine de broadcast. Le routeur coupe les deux.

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

Q: Deux switchs sont reliés port à port. Combien de domaines de collision ce lien forme-t-il ?
A: Un seul. Chaque lien sans hub est un domaine de collision.

Q: PC1 et PC2 partagent un hub sur le port 1 d'un switch. PC1 envoie à PC2. Le switch reçoit-il la trame ?
A: Oui. Le hub la répète sur tous ses ports, donc le switch la reçoit et apprend PC1 sur le port 1.

Q: Un switch trouve la MAC de destination sur le port même par lequel la trame est entrée. Que fait-il ?
A: Il jette (filtre) la trame. La destination l'a déjà reçue sur ce segment.

Q: Dans le DS de novembre, le hub H1 est remplacé par le switch S3. Combien de domaines de collision et de diffusion alors ?
A: 6 domaines de collision, un par lien, et toujours 1 domaine de diffusion.

Q: Trois avantages d'un switch par rapport à un hub ?
A: Chaque port est son propre domaine de collision (moins de collisions), les trames ne vont que vers le port du destinataire (moins de trafic, plus de confidentialité), et les ports peuvent fonctionner en full duplex.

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

3. Même réseau que le DS de novembre, avec les tables comme en 3c (S1 : PC1 port 1, PC3 port 2 ; S2 : PC1 port 1, PC3 port 2). PC2 envoie une trame à PC4. Qui la reçoit, et quelles sont les tables après ?
   <details><summary>Solution</summary>

   H1 répète la trame vers PC1 et S1. S1 apprend PC2 sur le port 1 ; PC4 est inconnu, donc il inonde vers le port 2. S2 apprend PC2 sur le port 1 ; PC4 est inconnu, donc il inonde vers les ports 2 et 3.

   Reçoivent : H1, PC1, S1, S2, PC3, PC4.

   | Switch | Table après |
   | --- | --- |
   | S1 | PC1 port 1, PC3 port 2, PC2 port 1 |
   | S2 | PC1 port 1, PC3 port 2, PC2 port 1 |

   </details>

4. Ensuite, PC4 répond à PC2. Qui reçoit la trame, et qu'apprend chaque switch ?
   <details><summary>Solution</summary>

   S2 apprend PC4 sur le port 3. PC2 est connu sur le port 1, donc la trame va seulement vers S1. S1 apprend PC4 sur le port 2 et envoie sur le port 1. H1 la répète vers PC1 et PC2.

   Reçoivent : S2, S1, H1, PC1, PC2. PC3 ne reçoit rien.

   </details>

5. Puis PC2 envoie une trame à PC1. Qui la reçoit ?
   <details><summary>Solution</summary>

   H1 répète la trame vers PC1 et S1. S1 connaît déjà PC2 sur le port 1. Il trouve aussi PC1 sur le port 1, qui est le port d'entrée, donc il jette (filtre) la trame.

   Reçoivent : H1, PC1, S1. S2, PC3 et PC4 ne reçoivent rien.

   </details>

6. TD 1, exercices 4 et 5. a) Donne un avantage et un inconvénient du store and forward, puis du cut-through. b) Nomme les trois couches du modèle Cisco. Pourquoi le cœur doit-il commuter le plus vite possible sans regarder dans les paquets ? c) Nomme les trois formats de switch. d) Trois switchs A, B, C sont reliés en triangle. Que se passe-t-il sans STP, et que fait STP ?
   <details><summary>Solution</summary>

   a) Le **store and forward** stocke d'abord toute la trame. Avantage : il vérifie le FCS et jette les trames abîmées. Inconvénient : il est plus lent, car il attend la fin de la trame. Le **cut-through** commence à envoyer dès que la MAC de destination est lue. Avantage : très rapide, environ 10 µs. Inconvénient : pas de vérification du FCS, donc une trame abîmée passe.

   b) Cœur (core), distribution, accès. Tout le trafic entre blocs de commutation, le WAN et Internet traverse le cœur. Tout travail en plus y ralentirait tout le monde, donc les règles (filtres, routage inter-VLAN) restent à la couche distribution.

   c) Fixe (nombre de ports fixe), modulaire (cartes en plus dans un châssis), empilable (plusieurs switchs gérés comme un seul).

   d) Le triangle est une boucle physique. Un broadcast ou une trame pour une MAC inconnue est inondé autour du triangle sans fin : une **tempête de broadcast** qui sature les liens. STP garde un des trois liens bloqué logiquement et le réactive si un autre lien tombe.

   </details>

7. Question d'un ancien examen (série de révision, exercice 1) : nomme trois avantages des switchs par rapport aux hubs dans un réseau Ethernet.
   <details><summary>Solution</summary>

   - **Moins de trafic.** Un switch apprend où se trouve chaque MAC et envoie une trame seulement vers ce port. Un hub copie chaque trame sur tous les ports.
   - **Moins de collisions.** Chaque port de switch est son propre domaine de collision, et il peut fonctionner en full duplex. Tous les ports d'un hub partagent un seul domaine de collision.
   - **Plus de confidentialité.** Les autres PC ne reçoivent pas les trames qui ne sont pas pour eux, donc ils ne peuvent pas les lire aussi facilement.

   La correction de l'examen donne une raison de plus : la taille du réseau, et le nombre de switchs entre deux stations, n'est pas limitée. Trois raisons justes, chacune avec son « parce que », rapportent les points.

   </details>
