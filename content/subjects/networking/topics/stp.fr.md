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

Chaque lien a un coût qui dépend de son débit. Les valeurs utilisées en TD :

| Débit | Coût |
| --- | --- |
| 10 Mb/s | 100 |
| 100 Mb/s | 19 |
| 1 Gb/s | 4 |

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

## Key points

- Les liens redondants créent des boucles et des tempêtes de broadcast. STP (802.1D) bloque les ports de secours.
- Bridge ID = priorité (32768 par défaut) + MAC. Le plus petit devient racine.
- Étapes : racine, un RP par switch, un DP par segment, bloquer le reste.
- Tous les ports racine et désignés transmettent. Tous les ports de la racine sont DP.
- Coûts : 100 (10 Mb/s), 19 (100 Mb/s), 4 (1 Gb/s), additionnés le long du chemin.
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

   S2 atteint maintenant S1 via S3 pour 4 + 19 = 23, donc le lien S2–S3 doit transmettre. Le port de S3 vers S2 était bloqué. Il attend max age (20 s), puis listening (15 s) et learning (15 s) : environ 50 s. Avec RSTP, cela prendrait au plus environ 21 s.

   </details>

3. Pourquoi place-t-on généralement la racine à la couche distribution, pas à la couche accès ?
   <details><summary>Solution</summary>

   Tout le trafic entre les branches de l'arbre passe par la racine. Une racine en couche accès porterait le trafic des autres services sur de petits liens et saturerait. La couche distribution est au milieu avec des liens rapides, donc l'administrateur baisse sa priorité (ou utilise `root primary`) pour en faire la racine.

   </details>
