---
id: stp
title: Le protocole Spanning Tree (chapitre 2)
lang: fr
---

## Learn

### Pourquoi des boucles apparaissent

Les switchs sont mis en cascade avec des **liens redondants**, pour qu'un câble coupé ne coupe pas le réseau. La redondance crée une **boucle physique**.

Prenons les switchs X, Y, Z en triangle. Une trame pour une MAC inconnue est inondée par X vers Y et Z. Chacun l'inonde vers l'autre, puis de nouveau vers X, sans fin. C'est une **boucle de commutation**. Avec des broadcasts, elle devient une **tempête de broadcast** qui sature le réseau.

La solution : garder le lien de secours **logiquement coupé** pendant que les autres fonctionnent, et l'activer automatiquement quand un lien tombe. C'est le **Spanning Tree Protocol**, IEEE **802.1D**. Il est actif par défaut sur tous les switchs.

### Bridge ID et BPDU

Chaque switch a un **Bridge ID** :

**Bridge ID = priorité (2 octets) + adresse MAC (6 octets)**

La priorité par défaut est **32768**. Le **plus petit** ID gagne : on compare d'abord les priorités, puis les MAC.

Les switchs échangent des **BPDU** (Bridge Protocol Data Units). Les BPDU voyagent dans des trames Ethernet, pas dans IP, donc les switchs n'ont pas besoin d'adresse IP pour STP. Les PC les ignorent.

### Coûts des ports

Chaque lien a un coût qui dépend de son débit. Les valeurs utilisées dans les exercices du cours et en TD :

| Débit | Coût |
| --- | --- |
| 10 Mb/s | 100 |
| 100 Mb/s | 19 |
| 1 Gb/s | 4 |
| 10 Gb/s | 2 |

Le coût d'un chemin vers la racine est la **somme** des coûts des liens traversés.

### L'algorithme en quatre étapes

1. **Élire le switch racine** (root) : le plus petit Bridge ID.
2. **Un port racine (RP)** sur chaque autre switch : le port de plus petit coût cumulé vers la racine.
3. **Un port désigné (DP)** sur chaque segment : le port de ce segment le plus proche de la racine.
4. **Bloquer** tous les ports restants entre switchs.

Départage des égalités :

- Pour un port racine : plus petit coût, puis le voisin de plus petit Bridge ID, puis le plus petit port ID du voisin.
- Pour un port désigné : plus petit coût vers la racine du switch, puis le plus petit Bridge ID.

Trois règles en découlent :

- Tout **port racine** transmet.
- Tous les ports du **switch racine** sont désignés.
- Tout **port désigné** transmet.

Un port vers un PC ou une imprimante est aussi désigné. Un segment est un domaine de collision : un lien switch-switch, ou un hub avec tout ce qui y est branché.

### Exemple corrigé

Trois switchs, tous de priorité 32768, tous les liens à 100 Mb/s (coût 19). Adresses MAC : S1 `…01`, S2 `…02`, S3 `…03`.

<figure class="fig">
<svg viewBox="0 0 340 272" role="img" aria-label="Spanning tree : S3 bloque son port vers S2">
<rect class="f-a" x="100" y="6" width="140" height="30" rx="6"/>
<text class="f-b" x="170" y="26.4">S1 (racine)</text>
<rect class="f-a" x="10" y="212" width="100" height="30" rx="6"/>
<text class="f-b" x="60" y="232.4">S2</text>
<rect class="f-a" x="230" y="212" width="100" height="30" rx="6"/>
<text class="f-b" x="280" y="232.4">S3</text>
<path class="f-line" d="M130,46 L72,212 M210,46 L268,212 M110,232 L230,232"/>
<text class="f-s f-b f-acc" x="116" y="80.0">DP</text>
<text class="f-s f-b" x="68" y="190.0">RP</text>
<text class="f-s f-b f-acc" x="224" y="80.0">DP</text>
<text class="f-s f-b" x="272" y="190.0">RP</text>
<text class="f-s f-b f-acc" x="116" y="224.0">DP</text>
<text class="f-s f-b f-bad" x="224" y="260.0">bloqué</text>
<path class="f-line-r" d="M210,225 L222,239 M222,225 L210,239"/>
</svg>
</figure>
<p class="caption">Le port de S3 vers S2 est bloqué. La boucle a disparu.</p>

1. Même priorité, donc la plus petite MAC gagne : **S1 est racine**.
2. S2 atteint S1 directement pour 19, ou via S3 pour 38. Son RP est face à S1. De même pour S3.
3. Segments S1–S2 et S1–S3 : les ports de S1 sont des DP (coût 0).
4. Segment S2–S3 : les deux switchs sont à 19 de la racine. Égalité, donc le plus petit Bridge ID gagne : **le port de S2 est DP**.
5. Le port de S3 vers S2 n'est ni RP ni DP : **bloqué**.

Si le lien S1–S3 tombe, STP recalcule et le port bloqué se met à transmettre.

### Pourquoi s'en occuper si c'est automatique

L'élection peut choisir une racine mal placée, par exemple un switch loin du serveur. Ses liens saturent alors. L'administrateur baisse la **priorité** d'un meilleur switch, en général à la couche **distribution**.

L'IEEE recommande un **diamètre** d'au plus **7 switchs** entre deux stations, avec les temporisateurs par défaut.

### Exemple d'examen : le DS de novembre, huit switchs

Le DS 2026 donnait ce réseau. Tous les switchs ont la priorité par défaut, donc c'est l'adresse MAC qui décide : **SW1** (11-11-11-11-11-11) a le plus petit Bridge ID et devient racine. Les autres MAC vont de 22-22-… pour SW2 à 88-88-… pour SW8.

```graph
SW1 switch at 0 0 "11-11-…"
SW2 switch at 1.7 0 "22-22-…"
SW3 switch at 3.4 0 "33-33-…"
SW4 switch at 1.7 1.5 "44-44-…"
SW5 switch at 3.4 1.5 "55-55-…"
SW6 switch at 0 3 "66-66-…"
SW7 switch at 3.4 3 "77-77-…"
SW8 switch at 1.7 4.2 "88-88-…"
SW1 - SW2 4
SW2 - SW3 4
SW1 - SW4 19
SW3 - SW4 19
SW3 - SW5 19
SW4 - SW5 4
SW4 - SW6 19
SW5 - SW7 19
SW6 - SW8 4
SW7 - SW8 4
step: Toutes les priorités sont par défaut, donc la plus petite MAC gagne : **SW1 est root**. Les nombres sur les liens sont des coûts.
good SW1
note SW1 root
step: Voisins du root : SW2 coûte 4, SW4 coûte 19. Leurs deux ports racine font face à SW1.
note SW2 4
note SW4 19
port SW2 SW1 RP
port SW4 SW1 RP
done SW1-SW2 SW1-SW4
step: SW3 : par SW2, $4 + 4 = 8$. Par SW4, $19 + 19 = 38$. Son port racine fait face à SW2.
note SW3 8
port SW3 SW2 RP
done SW2-SW3
step: SW5 : par SW4, $19 + 4 = 23$. Par SW3, $8 + 19 = 27$. Son port racine fait face à SW4.
note SW5 23
port SW5 SW4 RP
done SW4-SW5
step: SW6 coûte $19 + 19 = 38$ par SW4. SW7 coûte $23 + 19 = 42$ par SW5.
note SW6 38
note SW7 42
port SW6 SW4 RP
port SW7 SW5 RP
done SW4-SW6 SW5-SW7
step: SW8 : par SW6, $38 + 4 = 42$. Par SW7, $42 + 4 = 46$. Son port racine fait face à SW6.
note SW8 42
port SW8 SW6 RP
done SW6-SW8
step: Trois liens n'ont pas de port racine : SW3–SW4, SW3–SW5, SW7–SW8. Sur SW3–SW4, SW3 est plus proche (8 contre 19) : **le port de SW3 est DP, celui de SW4 est bloqué**.
port SW3 SW4 DP
port SW4 SW3 BLK
bad SW3-SW4
step: SW3–SW5 : SW3 coûte 8, SW5 coûte 23. **Le port de SW3 est DP, celui de SW5 est bloqué**.
port SW3 SW5 DP
port SW5 SW3 BLK
bad SW3-SW5
step: SW7–SW8 : les deux coûtent 42. Égalité, donc le plus petit Bridge ID gagne : SW7 (77-…) bat SW8 (88-…). **Le port de SW8 est bloqué**.
port SW7 SW8 DP
port SW8 SW7 BLK
bad SW7-SW8
step: Les ports du root sont toujours DP. Fini : les 7 liens bleus forment l'arbre, un de moins que les 8 switches, et 3 sont bloqués. Tous les autres ports sont DP.
port SW1 SW2 DP
port SW1 SW4 DP
```

**Étape 1 : le coût de chaque switch jusqu'à la racine.** Additionne les coûts le long du chemin le moins cher. L'autre chemin est donné pour que tu voies pourquoi il perd.

| Switch | Coût jusqu'à la racine | Port racine face à | L'autre chemin |
| --- | --- | --- | --- |
| SW2 | 4 | SW1 | aucun moins cher |
| SW3 | 8 | SW2 | via SW4 : 19 + 19 = 38 |
| SW4 | 19 | SW1 | via SW3 : 8 + 19 = 27 |
| SW5 | 23 | SW4 | via SW3 : 8 + 19 = 27 |
| SW6 | 38 | SW4 | via SW8 : 42 + 4 = 46 |
| SW7 | 42 | SW5 | via SW8 : 42 + 4 = 46 |
| SW8 | 42 | SW6 | via SW7 : 42 + 4 = 46 |

**Étape 2 : les liens sans port racine.** Chacun a besoin d'un port désigné. Compare le coût propre de chaque switch jusqu'à la racine :

- **SW3–SW4** : SW3 coûte 8, SW4 coûte 19. Le port de SW3 est DP, **le port de SW4 est bloqué**.
- **SW3–SW5** : SW3 coûte 8, SW5 coûte 23. Le port de SW3 est DP, **le port de SW5 est bloqué**.
- **SW7–SW8** : les deux coûtent 42. Égalité, donc le plus petit Bridge ID gagne : SW7 (77-…) bat SW8 (88-…). **Le port de SW8 est bloqué**.

Tous les autres liens ont un port racine à un bout, donc l'autre bout est DP.

**Vérifie le résultat.** Il y a 10 liens entre 8 switchs. Un arbre garde 8 − 1 = 7 liens, donc exactement 3 liens doivent être bloqués, et on en a trouvé 3.

Le même DS commençait par deux questions qui reviennent chaque année. Voici des réponses à la note maximale :

- **Quel problème apparaît sans STP ?** Les liens redondants forment une boucle de couche 2. Un broadcast ou une trame inconnue tourne sans fin, ce qui donne une **tempête de broadcast**, des tables MAC instables et un réseau saturé.
- **Existe-t-il une solution ?** Oui, STP (IEEE 802.1D). Il met certains ports en état blocking sans retirer les câbles. Si un lien actif tombe, il remet un port bloqué en forwarding.

<details><summary>Vérifie-toi</summary>

Le lien SW4–SW5 tombe. Quel est le nouveau port racine de SW5, et quels ports changent d'état ?

SW5 atteint maintenant la racine via SW3 pour 8 + 19 = 27, donc son port racine est face à SW3 et ce port passe en forwarding. SW7 coûte maintenant 27 + 19 = 46, plus que les 42 de SW8. Donc sur SW7–SW8 les rôles s'inversent : le port de SW8 transmet et celui de SW7 se bloque.

</details>

### Types de BPDU et temporisateurs

| BPDU | Sens | Rôle |
| --- | --- | --- |
| Configuration (CBPDU) | De la racine vers l'extérieur | Construit l'arbre |
| TCN | Switch → racine | Signale un changement de topologie |
| TCA | Racine → ce switch | Acquitte le TCN |

| Temporisateur | Défaut | Plage |
| --- | --- | --- |
| **Hello** | 2 s | 1–10 s |
| **Forward delay** | 15 s listening + 15 s learning | 4–30 s |
| **Max age** | 20 s (10 × hello) | 6–40 s |

La racine envoie une BPDU toutes les 2 s. En 802.1D, les autres switchs ne relaient que les BPDU reçues sur leur port racine.

### États des ports

| État | Trames de données | Apprend les MAC | BPDU |
| --- | --- | --- | --- |
| **Blocking** | Non | Non | Reçoit seulement |
| **Listening** | Non | Non | Envoie et reçoit |
| **Learning** | Non | Oui | Envoie et reçoit |
| **Forwarding** | Oui | Oui | Oui |
| **Disabled** | Non | Non | Non (coupé par l'admin) |

Un port bloqué qui doit transmettre passe par : blocking (max age 20 s) → listening (15 s) → learning (15 s) → forwarding. **Convergence = 20 + 15 + 15 = 50 s.** Un port bloqué qui n'entend aucune BPDU avant max age se désactive.

### PortFast, UplinkFast, BPDU guard

- **PortFast** : seulement sur les ports vers les **utilisateurs** (PC, serveurs). Le port passe directement de blocking à forwarding, donc les utilisateurs n'attendent jamais 50 s.
- **UplinkFast** : seulement entre **switchs**. La convergence descend sous 6 s.
- **BPDU guard** : protège un port utilisateur. Si une BPDU arrive, par exemple du switch d'un intrus qui se prétend racine, le port est bloqué aussitôt.

```
Sw(config)# interface fa0/1
Sw(config-if)# spanning-tree portfast
Sw(config)# interface range fa0/1-10
Sw(config-if-range)# spanning-tree portfast
```

### Modes STP sur les switchs Cisco

| Mode | Idée |
| --- | --- |
| **CST** (Common STP) | Un seul arbre pour tous les VLAN, fonctionne sur tout switch |
| **PVST / PVST+** | Un arbre par VLAN. PVST+ accepte aussi les BPDU non Cisco. Défaut Cisco |
| **Rapid PVST+** | RSTP par VLAN |
| **MSTP** | Plusieurs VLAN partagent un arbre, pour économiser le CPU |

### Rapid STP (RSTP)

Le STP classique prend 30 à 50 s, et les ports en blocking et en listening se ressemblent vus de l'extérieur. RSTP (802.1D-2004, publié d'abord sous le nom 802.1w) corrige les deux.

- Max age devient **3 × hello = 6 s** au lieu de 20 s.
- Listening et learning fusionnent : les états sont **discarding → learning → forwarding**.
- **Convergence : jusqu'à 6 + 15 = 21 s.**
- Chaque switch envoie sa propre BPDU à chaque hello, même sans en recevoir de la racine.

RSTP donne à chaque port un **rôle**, distinct de son état :

| Rôle | Signification |
| --- | --- |
| Port racine | Meilleur chemin vers la racine |
| Port désigné | Meilleur port sur son segment |
| Port **alternatif** | Secours du port racine : un autre chemin vers la racine, transmet aussitôt si le RP tombe |
| Port de **backup** | Secours d'un port désigné |

Les ports alternatif et de backup remplacent l'ancien rôle bloqué. Aucun nouveau calcul n'est nécessaire quand ils prennent le relais.

Un **port edge** va vers un utilisateur et transmet toujours, comme PortFast. Les liens sont **P2P** (exactement deux switchs) ou **partagés** (plusieurs switchs).

```
Switch(config)# spanning-tree mode rapid-pvst
Sw1(config)# spanning-tree vlan 1 root primary
Sw2(config)# spanning-tree vlan 1 root secondary
```

`root primary` fait de Sw1 la racine du VLAN 1. `root secondary` fait de Sw2 son remplaçant.

<details><summary>Vérifie-toi</summary>

Deux switchs sont tous deux à 38 de la racine sur un segment partagé. Le switch P a la priorité 32768 et la MAC `…0A`. Le switch Q a la priorité 4096 et la MAC `…FF`. Quel port est désigné ?

Celui de Q. La priorité est comparée avant la MAC, et 4096 < 32768.

</details>

### Erreurs fréquentes

- **Faire de la plus grande priorité la racine.** C'est le **plus petit** Bridge ID qui gagne.
- **Comparer les MAC avant les priorités.** La priorité passe d'abord. La MAC ne sert qu'à départager une égalité.
- **Donner un port racine au switch racine.** La racine n'en a pas : tous ses ports sont désignés.
- **Prendre le coût d'un seul lien.** Un port racine utilise la **somme** des coûts sur tout le chemin jusqu'à la racine.
- **Choisir le port désigné d'abord par le Bridge ID.** Compare d'abord les coûts des deux switchs vers la racine. Le Bridge ID ne sert qu'en cas d'égalité.
- **Croire qu'un port bloqué n'entend rien.** Il reçoit toujours les BPDU, c'est ainsi qu'il sait quand prendre le relais.
- **Donner 30 s pour la convergence classique depuis blocking.** Compte aussi max age : 20 + 15 + 15 = 50 s.
- **Mettre PortFast entre switchs.** PortFast est pour les ports utilisateurs. UplinkFast est pour les liens entre switchs.

### En une phrase

STP élit comme racine le plus petit Bridge ID, garde le chemin le moins cher de chaque switch vers elle et un port désigné par segment, et bloque le reste.

## Learn (beginner)

### Ce que tu sauras faire

- Expliquer pourquoi des liens redondants créent des boucles.
- Élire le switch racine à partir des priorités et des adresses MAC.
- Trouver le port racine de chaque switch en additionnant les coûts des liens.
- Trouver le port désigné de chaque segment et les ports bloqués.
- Donner les états des ports et le temps de convergence de STP et de RSTP.

### Étape 1 : pourquoi un câble de secours pose problème

On relie les switchs avec des **câbles en plus**, pour qu'un câble coupé ne coupe pas le réseau. Mais ces câbles en plus créent une **boucle**.

Prends trois switchs en triangle. Un switch inonde un broadcast sur tous ses autres ports. Chaque voisin l'inonde à nouveau, et il revient, encore et encore, sans fin. Les trames Ethernet n'ont aucun compteur qui les arrête. Les copies s'accumulent jusqu'à saturer le réseau : une **tempête de broadcast**.

La solution est de garder un lien **éteint logiquement**, et de ne l'allumer que si un autre lien casse. C'est le rôle du **Spanning Tree Protocol** (STP, IEEE 802.1D). Il tourne tout seul sur chaque switch.

<details><summary>Essaie : pourquoi ne pas simplement retirer le câble de secours ?</summary>

Alors un seul câble coupé couperait le réseau. STP garde le secours prêt et l'allume quand il le faut.

</details>

### Étape 2 : élire le chef (le switch racine)

Chaque switch a un **Bridge ID** = **priorité** + **adresse MAC**. La priorité par défaut est **32768**.

Le switch de **plus petit** Bridge ID devient la **racine**. Compare ainsi :

1. La plus petite **priorité** gagne.
2. Si les priorités sont égales, la plus petite **MAC** gagne.

Les switchs comparent leurs ID en s'envoyant des **BPDU**, de petits messages dans des trames Ethernet. Les PC les ignorent.

<details><summary>Essaie : S1 a la priorité 32768 et la MAC 00-05. S2 a la priorité 28672 et la MAC 00-09. Qui est racine ?</summary>

S2. La priorité est comparée d'abord, et 28672 < 32768. La MAC ne compte pas ici.

</details>

### Étape 3 : chaque switch choisit son chemin vers le chef (port racine)

Chaque lien a un **coût** qui dépend de son débit :

| Débit | Coût |
| --- | --- |
| 10 Mb/s | 100 |
| 100 Mb/s | 19 |
| 1 Gb/s | 4 |
| 10 Gb/s | 2 |

Lien plus rapide, coût plus faible. Le coût d'un chemin est la **somme** de ses liens. Chaque switch sauf la racine choisit **un port racine (RP)** : le port du chemin le moins cher vers la racine. C'est comme prendre la route la plus rapide pour rentrer, pas celle qui a l'air la plus courte.

Si deux chemins coûtent pareil, prends celui qui passe par le voisin de plus petit Bridge ID. Si les deux chemins mènent au même voisin (deux câbles entre les deux mêmes switchs), prends le câble branché sur le plus petit numéro de port du voisin.

<details><summary>Essaie : S3 atteint la racine directement en 100 Mb/s, ou par S4 sur deux liens à 1 Gb/s. Quel est son port racine ?</summary>

Le port vers S4. En direct, cela coûte 19. Par S4, cela coûte 4 + 4 = 8.

</details>

<details><summary>Essaie : B a deux câbles à 100 Mb/s vers la racine A. L'un va du port 1 de A au port 3 de B, l'autre du port 2 de A au port 4 de B. Quel est le port racine de B ?</summary>

Le port 3. Les deux chemins coûtent 19 et mènent tous les deux à A, donc le Bridge ID ne peut pas décider. La règle suivante regarde le port du voisin : le port 1 de A est plus petit que son port 2, donc B garde le câble du port 1, qui arrive sur son port 3. Le port 4 de B est bloqué.

</details>

### Étape 4 : un gardien par câble (port désigné), bloquer le reste

Un **segment** est un câble entre deux switchs (ou un hub avec tout ce qui y est branché). Sur chaque segment, exactement un port est **désigné (DP)** : le port du switch le plus proche de la racine.

- Tous les ports de la racine sont désignés (leur coût est 0).
- Si les deux switchs d'un segment ont le même coût vers la racine, le plus petit Bridge ID gagne.
- Un port vers un PC est aussi désigné.

Tout port entre switchs qui n'est ni port racine ni port désigné est **bloqué**.

Les ports racines et les ports désignés **transmettent**. Les ports bloqués non, mais ils continuent d'écouter les BPDU.

<details><summary>Essaie : sur le câble entre S2 (coût 19 vers la racine) et S3 (coût 8), quel port est désigné ?</summary>

Celui de S3, car 8 < 19.

</details>

### Étape 5 : comment un port se réveille (états et temporisateurs)

Un port passe par des états :

| État | Envoie des données | Apprend les MAC |
| --- | --- | --- |
| Blocking | Non | Non |
| Listening | Non | Non |
| Learning | Non | Oui |
| Forwarding | Oui | Oui |

La racine envoie une BPDU toutes les **2 s** (hello). Si un port bloqué n'entend rien pendant **20 s** (max age), il avance : **15 s** en listening, **15 s** en learning, puis forwarding. Total : **20 + 15 + 15 = 50 s**.

<details><summary>Essaie : dans quel état un port remplit-il la table MAC sans envoyer de données ?</summary>

Learning.

</details>

### Étape 6 : aller plus vite

- **PortFast** : sur un port vers un PC, on saute l'attente et on transmet tout de suite.
- **BPDU guard** : si une BPDU arrive sur un port de PC, on le bloque. Cela empêche de brancher un switch qui se déclare racine.
- **UplinkFast** : entre switchs, reprise en moins de 6 s.
- **RSTP** (Rapid STP) : max age vaut 3 × hello = 6 s, les états sont discarding, learning, forwarding, et la convergence prend au plus **21 s**. Un port **alternate** est un secours prêt pour le port racine.

<details><summary>Essaie : quelle fonctionnalité va sur le port d'un PC de salle de TP ?</summary>

PortFast, idéalement avec BPDU guard.

</details>

### Méthode pour l'examen : élire l'arbre recouvrant

1. **Racine** : plus petite priorité, puis plus petite MAC. Écris-la.
2. **Ports racines** : pour chaque autre switch, liste chaque chemin vers la racine et additionne les coûts. Le chemin le moins cher donne le RP. Égalité : voisin de plus petit Bridge ID, puis plus petit numéro de port du voisin.
3. **Ports désignés** : pour chaque segment entre switchs, compare les coûts des deux switchs vers la racine. Le plus petit coût obtient le DP. Égalité : plus petit Bridge ID. Tous les ports de la racine sont DP.
4. **Ports bloqués** : tout port switch-switch qui n'est ni RP ni DP.
5. Vérifie : liens bloqués = liens entre switchs − (nombre de switchs − 1).

### Méthode pour l'examen : questions sur les temporisateurs

1. STP classique, depuis blocking : 20 (max age) + 15 (listening) + 15 (learning) = **50 s**.
2. STP classique, depuis listening seulement : 15 + 15 = **30 s**.
3. RSTP : 6 (max age) + 15 = **21 s** au plus.

### Exercice type examen, résolu lentement

**Exercice.** Quatre switchs forment un carré : S2–S1, S1–S4, S4–S3, S3–S2.

| Switch | Priorité | MAC |
| --- | --- | --- |
| S1 | 32768 | 00-0A |
| S2 | 4096 | 00-0C |
| S3 | 32768 | 00-01 |
| S4 | 32768 | 00-0B |

S2–S1 et S1–S4 sont à 1 Gb/s (coût 4). S3–S2 et S4–S3 sont à 100 Mb/s (coût 19). Trouve la racine, les ports racines, les ports désignés et le port bloqué.

Suis la réponse sur le dessin avec Suivant. Le nombre sur un lien est son coût.

```graph
S2 switch at 0 0 "4096 · 00-0C"
S1 switch at 3 0 "32768 · 00-0A"
S3 switch at 0 2.4 "32768 · 00-01"
S4 switch at 3 2.4 "32768 · 00-0B"
S2 - S1 4
S1 - S4 4
S4 - S3 19
S3 - S2 19
step: Le carré : deux liens de coût 4 (1 Gb/s), deux de coût 19 (100 Mb/s). Une boucle, donc un port sera bloqué.
step: **Racine.** S2 a la plus petite priorité (4096), donc S2 est racine, même si S3 a la plus petite MAC.
good S2
note S2 racine
step: **S1 et S3.** S1 atteint S2 pour 4, S3 pour 19, tous deux en direct. Leurs ports racines font face à S2.
note S1 4
note S3 19
port S1 S2 RP
port S3 S2 RP
done S2-S1 S3-S2
step: **S4.** Par S1 : 4 + 4 = 8. Par S3 : 19 + 19 = 38. Son port racine fait face à S1.
note S4 8
port S4 S1 RP
done S1-S4
step: **Ports désignés.** Les deux ports de la racine sont DP. Sur S1–S4, S1 est plus proche (4 contre 8) : le port de S1 est DP.
port S2 S1 DP
port S2 S3 DP
port S1 S4 DP
step: **S4–S3.** S4 coûte 8, S3 coûte 19, donc le port de S4 est DP. Le port de S3 n'est ni RP ni DP : **bloqué**. La boucle est coupée.
port S4 S3 DP
port S3 S4 BLK
bad S4-S3
```

1. **Racine.** S2 a la plus petite priorité, 4096. S3 a la plus petite MAC, mais la priorité passe d'abord. **S2 est racine.**
2. **Port racine de S1.** Directement vers S2 : 4. Par S4 et S3 : 4 + 19 + 19 = 42. **RP : vers S2** (coût 4).
3. **Port racine de S3.** Directement vers S2 : 19. Par S4 et S1 : 19 + 4 + 4 = 27. **RP : vers S2** (coût 19).
4. **Port racine de S4.** Par S1 : 4 + 4 = 8. Par S3 : 19 + 19 = 38. **RP : vers S1** (coût 8).
5. **Segments S2–S1 et S3–S2.** S2 est racine, donc les ports de S2 sont **DP**.
6. **Segment S1–S4.** S1 coûte 4, S4 coûte 8. **Le port de S1 est DP.** Le port de S4 est son RP.
7. **Segment S4–S3.** S4 coûte 8, S3 coûte 19. **Le port de S4 est DP.** Le port de S3 sur ce segment n'est ni RP ni DP : **bloqué**.

**Réponse :** racine S2 ; RP S1 → S2, S3 → S2, S4 → S1 ; le port de S3 vers S4 est bloqué. Une boucle, un port bloqué.

### À retenir

- Les câbles en plus créent des boucles et des tempêtes de broadcast. STP bloque le secours.
- Bridge ID = priorité (32768 par défaut) + MAC. Le plus petit est racine. La priorité d'abord.
- Coûts 100, 19, 4, 2 pour 10 Mb/s, 100 Mb/s, 1 Gb/s, 10 Gb/s, additionnés le long du chemin.
- Un RP par switch non racine, un DP par segment, on bloque le reste.
- STP classique 50 s, RSTP au plus 21 s. PortFast pour les PC.

## Key points

- Les liens redondants créent des boucles et des tempêtes de broadcast. STP (802.1D) bloque les ports de secours.
- Bridge ID = priorité (32768 par défaut) + MAC. Le plus petit devient racine.
- Étapes : racine, un RP par switch, un DP par segment, bloquer le reste.
- Tous les ports racine et désignés transmettent. Tous les ports de la racine sont DP.
- Coûts : 100 (10 Mb/s), 19 (100 Mb/s), 4 (1 Gb/s), 2 (10 Gb/s), additionnés le long du chemin.
- Temporisateurs : hello 2 s, forward delay 15 + 15 s, max age 20 s. Convergence STP 50 s.
- RSTP : discarding/learning/forwarding, rôles alternatif et backup, environ 21 s.
- PortFast et ports edge pour les utilisateurs, UplinkFast entre switchs, BPDU guard contre les switchs pirates.

## Cards

Q: Quel problème STP résout-il ?
A: Les boucles de commutation et les tempêtes de broadcast causées par les liens redondants entre switchs.

Q: De quoi est fait un Bridge ID ?
A: Une priorité sur 2 octets (32768 par défaut) et l'adresse MAC sur 6 octets.

Q: Comment le switch racine est-il élu ?
A: Plus petit Bridge ID : plus petite priorité, puis plus petite adresse MAC.

Q: Qu'est-ce qu'un port racine ?
A: Sur un switch non racine, le port de plus petit coût cumulé vers la racine.

Q: Combien de ports désignés par segment ?
A: Exactement un : le port de ce segment le plus proche de la racine.

Q: Quels ports du switch racine sont désignés ?
A: Tous.

Q: Coût d'un lien à 100 Mb/s ? À 1 Gb/s ?
A: 19 et 4.

Q: Les BPDU ont-elles besoin d'une adresse IP ?
A: Non. Elles sont transportées directement dans des trames Ethernet.

Q: TCN et TCA ?
A: TCN : un switch signale à la racine un changement de topologie. TCA : la racine l'acquitte.

Q: Hello, forward delay et max age par défaut ?
A: 2 s, 15 s (par état), 20 s.

Q: Temps de convergence STP pour un port bloqué ?
A: 50 s : max age 20 + listening 15 + learning 15.

Q: Dans quel état un port apprend-il les MAC sans transmettre de données ?
A: Learning.

Q: Où utilise-t-on PortFast ?
A: Seulement sur les ports reliés à des équipements terminaux (PC, serveurs, imprimantes).

Q: Que fait BPDU guard ?
A: Il bloque un port utilisateur dès qu'une BPDU y arrive.

Q: États des ports RSTP ?
A: Discarding, learning, forwarding.

Q: Port alternatif ou port de backup ?
A: L'alternatif remplace le port racine. Le backup remplace un port désigné.

Q: Max age et convergence RSTP ?
A: Max age 3 × 2 = 6 s. Convergence jusqu'à 6 + 15 = 21 s.

Q: Commande pour faire d'un switch la racine du VLAN 1 ?
A: `spanning-tree vlan 1 root primary`

Q: Quel mode STP est le défaut Cisco ?
A: PVST+, un spanning tree par VLAN.

Q: Sur un lien entre deux switchs sans port racine, qu'est-ce qui décide du port désigné ?
A: Le coût propre de chaque switch jusqu'à la racine : le plus petit gagne. Égalité : le plus petit Bridge ID.

Q: Un réseau a N switchs et L liens entre switchs. Combien de liens STP bloque-t-il ?
A: L − (N − 1). L'arbre garde N − 1 liens.

Q: Question d'examen : quel problème apparaît dans un réseau commuté avec des liens redondants et sans STP ?
A: Une boucle de couche 2 : les trames tournent sans fin, tempêtes de broadcast, tables MAC instables, réseau saturé.

Q: Deux switchs à 42 de la racine partagent un lien : SW7 (77-77-…) et SW8 (88-88-…). Quel port se bloque ?
A: Le port de SW8. Même coût, donc le plus grand Bridge ID perd.

## Quiz

### Switchs A (priorité 32768, MAC 00-11), B (priorité 32768, MAC 00-0F), C (priorité 36864, MAC 00-01). Lequel est racine ?
- [ ] A
- [x] B
- [ ] C
> La priorité d'abord : A et B sont à égalité à 32768, plus bas que C. Puis la MAC : celle de B est plus petite.

### Un switch atteint la racine par le port 1 (coût 19 + 19) ou le port 2 (coût 4 + 19). Son port racine est :
- [ ] Le port 1
- [x] Le port 2
> 23 < 38.

### Quels ports transmettent toujours ?
- [x] Les ports racine et les ports désignés
- [ ] Seulement les ports racine
- [ ] Tous les ports de tous les switchs
> Seuls les ports restants sont bloqués.

### Dans quel état STP un port apprend-il les MAC sans transmettre de données ?
- [ ] Listening
- [x] Learning
- [ ] Blocking
> Listening ne traite que les BPDU.

### La convergence STP classique pour un port bloqué est de :
- [ ] 15 s
- [ ] 30 s
- [x] 50 s
> 20 + 15 + 15.

### Quelle fonctionnalité va sur un port relié à un PC ?
- [x] PortFast
- [ ] UplinkFast
- [ ] Root primary
> UplinkFast est pour les liens entre switchs.

### En RSTP, le secours d'un port racine s'appelle :
- [ ] Port de backup
- [x] Port alternatif
- [ ] Port edge
> Un port de backup est le secours d'un port désigné.

### Dans quels états de port un switch apprend-il les adresses MAC ?
- [ ] Blocking et listening
- [x] Learning et forwarding
- [ ] Listening et learning
> Listening ne traite que les BPDU. Learning remplit la table MAC, et forwarding continue de le faire tout en envoyant des données.

## Practice

1. Quatre switchs. S1 a la priorité 4096. S2, S3, S4 ont 32768, avec des MAC S2 < S3 < S4. Liens à 100 Mb/s (coût 19) : S1–S2, S1–S3, S2–S4, S3–S4. Un lien gigabit (coût 4) : S2–S3. Applique STP.
   <details><summary>Solution</summary>

   **Racine** : S1, plus petite priorité.

   **Ports racine** :
   - S2 : direct 19, via S3 4 + 19 = 23. RP face à S1.
   - S3 : direct 19, via S2 23. RP face à S1.
   - S4 : via S2 19 + 19 = 38, via S3 38. Égalité, donc le voisin de plus petit Bridge ID : S2. RP face à S2.

   **Ports désignés** :
   - S1–S2 et S1–S3 : les ports de S1 (racine).
   - S2–S4 : le côté S4 est un port racine, donc le port de S2 est DP.
   - S2–S3 : les deux sont à 19 de la racine. Égalité, plus petit Bridge ID : le port de S2 est DP.
   - S3–S4 : S3 est à 19 de la racine, S4 à 38. Le port de S3 est DP.

   **Bloqués** : le port de S3 vers S2, et le port de S4 vers S3. Cinq liens pour quatre switchs laissent trois liens actifs : un arbre.

   </details>

2. Ensuite, le lien S1–S2 tombe. Quel chemin prend le trafic de S2 vers S1 avec le STP classique, et combien de temps faut-il pour récupérer ?
   <details><summary>Solution</summary>

   S2 atteint maintenant S1 via S3 pour 4 + 19 = 23, donc le chemin est S2 → S3 → S1. Par S4, il coûterait 19 + 19 + 19 = 57, c'est pire.

   Deux ports changent de rôle :

   - Le port de S3 vers S2 était bloqué. Il porte maintenant le trafic de S2, donc il devient DP et doit se mettre à transmettre.
   - S4 coûte maintenant 42 par S2 (23 + 19) mais 38 par S3 (19 + 19). Son port racine passe vers S3, donc son port vers S3, bloqué jusque-là, se met à transmettre. C'est son port vers S2 qui devient bloqué (S2 coûte 23, S4 coûte 38, donc le port de S2 est DP).

   Chaque port qui se réveille attend max age (20 s), puis listening (15 s) et learning (15 s) : environ 50 s. Avec RSTP, cela prendrait au plus environ 21 s.

   Vérification : il reste 4 liens pour 4 switchs, donc 4 − 3 = 1 lien bloqué, celui entre S2 et S4.

   </details>

3. Pourquoi place-t-on généralement la racine à la couche distribution, pas à la couche accès ?
   <details><summary>Solution</summary>

   Tout le trafic entre les branches de l'arbre passe par la racine. Une racine en couche accès porterait le trafic des autres services sur de petits liens et saturerait. La couche distribution est au milieu avec des liens rapides, donc l'administrateur baisse sa priorité (ou utilise `root primary`) pour en faire la racine.

   </details>

4. TD 2, exercice 1. Quatre switchs A, B, C, D. Priorités : A 10, B 8, C 12, D 12. Seconds identifiants (la partie MAC) : A 4, B 7, C 5, D 10. Liens : A2–B1 coût 19, A1–C1 coût 19, B2–C2 coût 19, A3–D1 coût 2, C3–D2 coût 2. Applique STP et dis quels ports transmettent.
   <details><summary>Solution</summary>

   **Racine** : B, plus petite priorité (8).

   **Ports racine** :
   - A : A2 direct 19, A1 via C 38, A3 via D 2 + 21 = 23. RP **A2**.
   - C : C2 direct 19. RP **C2**.
   - D : D1 via A 2 + 19 = 21, D2 via C 2 + 19 = 21. Égalité, donc le voisin de plus petit Bridge ID : A (10) bat C (12). RP **D1**.

   **Ports désignés** :
   - B1 et B2 : ports de la racine.
   - A3 : D1 est un port racine, donc A3 est DP.
   - A1–C1 : A et C coûtent tous les deux 19. Égalité, plus petit Bridge ID : A. **A1 est DP, C1 est bloqué**.
   - C3–D2 : C coûte 19, D coûte 21. **C3 est DP, D2 est bloqué**.

   **Transmettent** : B1, B2, A2, A1, A3, C2, C3, D1. **Bloqués** : C1 et D2.

   La dernière réponse de la correction officielle met A1 et C3 parmi les ports bloqués. Sa propre étape 3 les trouvait tous les deux désignés, et un port désigné transmet toujours (règle 3 du cours). Donc A1 et C3 transmettent, et seuls C1 et D2 sont bloqués. Vérification : 5 liens, 4 switchs, donc 5 − 3 = 2 liens bloqués.

   </details>

5. TD 2, exercice 2. Cinq switchs ; le numéro de chaque switch est sa priorité. Liens : S1–S3 à 10 Mb/s, S3–S4 à 10 Mb/s, S4–S5 à 10 Mb/s, S3–S5 à 100 Mb/s, S5–S2 à 100 Mb/s. Les PC du LAN 1 (avec M1) sont sur S1, ceux du LAN 2 (avec M2) sur S2, des imprimantes sur S4 et S5. Applique STP, puis donne le chemin d'une trame de M1 vers M2.
   <details><summary>Solution</summary>

   Coûts : 10 Mb/s vaut 100, 100 Mb/s vaut 19. **Racine** : S1, plus petit numéro.

   | Switch | Coût jusqu'à la racine | Port racine face à |
   | --- | --- | --- |
   | S3 | 100 | S1 |
   | S5 | 100 + 19 = 119 | S3 |
   | S2 | 119 + 19 = 138 | S5 |
   | S4 | 100 + 100 = 200 (via S5 : 219) | S3 |

   **Ports désignés** : tous les ports de S1 ; S3 vers S4 et vers S5 ; S5 vers S2 ; chaque port vers un PC ou une imprimante.

   **Lien S4–S5** : aucun port racine dessus. S5 coûte 119, S4 coûte 200, donc le port de S5 est DP et **le port de S4 vers S5 est bloqué**.

   **Chemin M1 → M2** : M1 → S1 → S3 → S5 → S2 → M2. Le lien direct S4–S5 n'est jamais utilisé.

   À son étape 2, la correction officielle écrit 119 à côté du port racine de S4. 119 est le coût de S5. Sa propre étape 3 utilise ensuite 200 pour S4, qui est la bonne valeur : 100 + 100 par S3.

   </details>

6. TD 2, exercice 3. Six switchs Cisco, tous de priorité 32769. MAC : Sw1 000D.BDD2.A9E8, Sw2 0001.4218.1E43, Sw3 0090.0C39.3C69, Sw4 0001.C907.582B, Sw5 00D0.BA59.9E18, Sw6 0005.5E4E.C412. Liens : Sw1 G0/1–Sw4 G0/1 (coût 4). Tous les autres coûtent 19 : Sw1 F0/1–Sw2 F0/1, Sw1 F0/2–Sw3 F0/2, Sw2 F0/3–Sw3 F0/1, Sw2 F0/2–Sw5 F0/1, Sw3 F0/4–Sw4 F0/2, Sw3 F0/3–Sw5 F0/2, Sw4 F0/1–Sw5 F0/3, Sw4 F0/3–Sw6 F0/1, Sw5 F0/4–Sw6 F0/2. Trouve la racine, les ports racine, les ports désignés et les ports bloqués.
   <details><summary>Solution</summary>

   **Racine** : même priorité, donc on compare les MAC. 0001.4218… (Sw2) est plus petit que 0001.C907… (Sw4). **Sw2 est racine.**

   Pourquoi 32769 et pas 32768 ? Les switchs Cisco ajoutent le numéro de VLAN à la priorité, ici le VLAN 1 : 32768 + 1. Le QCM de révision appelle cette partie l'ID système étendu. Chaque switch reçoit le même + 1, donc la comparaison ne change pas.

   | Switch | Coût jusqu'à la racine | Port racine |
   | --- | --- | --- |
   | Sw1 | 19 | F0/1 |
   | Sw3 | 19 | F0/1 |
   | Sw5 | 19 | F0/1 |
   | Sw4 | 19 + 4 = 23, via Sw1 | G0/1 |
   | Sw6 | 19 + 19 = 38, via Sw5 | F0/2 |

   **Liens sans port racine**, comparés avec le coût propre de chaque switch :
   - Sw1–Sw3 : 19 contre 19. Égalité, plus petite MAC : Sw1. **Sw3 F0/2 bloqué.**
   - Sw3–Sw5 : 19 contre 19. Égalité, plus petite MAC : Sw3 (0090… < 00D0…). **Sw5 F0/2 bloqué.**
   - Sw3–Sw4 : Sw3 coûte 19, Sw4 coûte 23. **Sw4 F0/2 bloqué.**
   - Sw4–Sw5 : Sw5 coûte 19, Sw4 coûte 23. **Sw4 F0/1 bloqué.**
   - Sw4–Sw6 : Sw4 coûte 23, Sw6 coûte 38. **Sw6 F0/1 bloqué.**

   Vérification : 10 liens, 6 switchs, donc 10 − 5 = 5 liens bloqués. On en a 5.

   La correction du TD donne le DP à Sw4 sur Sw3–Sw4 et Sw4–Sw5. Elle compare le coût à travers chaque port (38 contre 38) au lieu du coût propre des switchs. Le chapitre 2 utilise le coût propre de chaque switch, donc écris tes coûts à l'examen pour montrer la méthode.

   </details>

7. Exemple du cours (chapitre 2). Le switch A est racine. Le switch B est relié à A par deux câbles à 100 Mb/s : port 1 de A vers port 3 de B, et port 2 de A vers port 4 de B. Trouve le port racine de B, les ports désignés et le port bloqué.
   <details><summary>Solution</summary>

   **Racine** : A, donnée.

   **Port racine de B** : les deux câbles coûtent 19 et mènent au même voisin A. Même coût et même Bridge ID, donc le cours regarde le port d'envoi sur A. Le port 1 de A est plus petit que son port 2. **Le port 3 de B, face au port 1 de A, est le RP.**

   **Ports désignés** : A est racine, donc ses ports 1 et 2 sont tous les deux DP (règle 2 du cours).

   **Bloqué** : le port 4 de B n'est ni RP ni DP, donc il est bloqué. Vérification : 2 liens, 2 switchs, donc 2 − 1 = 1 lien bloqué.

   </details>
