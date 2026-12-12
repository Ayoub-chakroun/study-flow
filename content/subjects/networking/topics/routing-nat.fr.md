---
id: routing-nat
title: Routage, NAT et PAT
lang: fr
---

## Learn

### Ce que fait un routeur

Quand un paquet doit passer d'un réseau à un autre, un **routeur** choisit le meilleur chemin. Un routeur :

- connaît les réseaux auxquels il est **directement connecté** ;
- apprend les autres réseaux par des routes configurées ou apprises (statiques ou dynamiques) ;
- utilise sa **table de routage** pour transférer les paquets.

À chaque routeur, l'IP source et l'IP de destination sont lues, la bonne route est trouvée, les adresses MAC sont réécrites, et les adresses IP restent les mêmes. Le champ TTL de l'en-tête IP est aussi décrémenté à chaque saut.

### La table de routage

Une ligne de la table de routage contient : le protocole (comment la route a été apprise), le réseau de destination, le prochain saut, le coût et l'interface de sortie.

| Protocole | Destination | Prochain saut | Interface |
| --- | --- | --- | --- |
| C (connecté) | 1.0.0.0/8 | aucun | if1 |
| RIP | 3.0.0.0/8 | 2.0.0.2 | if2 |

- Route **connectée** : le réseau est directement sur une interface locale.
- Route **statique (configurée)** : ajoutée à la main par un administrateur.
- Route **dynamique** : apprise par un protocole de routage comme RIP ou OSPF.

### La passerelle par défaut

La **passerelle par défaut** est la route `0.0.0.0/0`. Elle sert quand la destination n'est trouvée nulle part ailleurs dans la table. Chaque hôte est configuré avec : adresse IP, masque, passerelle par défaut (et un serveur DNS). Les interfaces des routeurs sont configurées à la main.

### Choisir entre plusieurs routes

Le routeur choisit la route la **plus spécifique**, c'est-à-dire celle qui a le masque le plus long.

Exemple : les routes `10.0.0.0/8` et `10.0.1.0/24` correspondent toutes deux à `10.0.1.5`. Le `/24` l'emporte, car il couvre moins d'adresses, donc il est plus précis.

### Routage statique ou dynamique

| | Statique | Dynamique |
| --- | --- | --- |
| Routes | Écrites à la main | Mises à jour par un protocole |
| Adapté à | Petits réseaux | Grands réseaux |
| Avantage | Simple, stable | Tolère les pannes (bascule sur une autre route) |
| Inconvénient | Pas d'adaptation automatique (une route morte reste) | Plus complexe |

### RIP ou OSPF (en bref)

- **RIP** : vecteur de distance. Chaque routeur envoie périodiquement sa table à ses voisins. Simple, lent.
- **OSPF** : état de liens. Chaque routeur connaît l'état de tous les liens et calcule le plus court chemin. Plus rapide, meilleur pour les grands réseaux.

Les protocoles IGP (RIP, OSPF) fonctionnent à l'intérieur d'un système autonome. Les EGP (BGP) relient les systèmes autonomes. La leçon sur RIP va plus loin.

### NAT

Un réseau privé ne peut pas aller tel quel sur Internet. Un routeur **NAT** traduit entre les adresses privées du LAN et une adresse publique du routeur.

1. Un client privé `192.168.0.10` contacte un serveur sur Internet.
2. Le routeur remplace l'adresse source privée par sa propre adresse publique.
3. Le serveur répond à cette adresse publique, donc la réponse arrive au routeur.
4. Le routeur inverse la traduction et envoie la réponse à la bonne machine interne.

### PAT

Si deux machines utilisent le même port source, le routeur ne pourrait pas distinguer leurs réponses. Le **PAT** (traduction d'adresse et de port) change aussi le **port**, pour que chaque connexion ait une paire (IP, port) publique unique.

| (IP, port) privé | (IP, port) public |
| --- | --- |
| 10.0.0.1, 10 | 1.0.0.1, 100 |
| 172.10.0.5, 10 | 1.0.0.1, 101 |

Exemple complet : `192.168.1.10:4567` envoie du HTTP à `200.0.0.1`. Le routeur NAT/PAT réécrit la source en `41.226.10.5:40001`. Le serveur répond à `41.226.10.5:40001`. Le routeur consulte sa table et livre la réponse à `192.168.1.10:4567`.

```mermaid
sequenceDiagram
  participant H as Hôte 192.168.1.10:4567
  participant R as Routeur NAT/PAT 41.226.10.5
  participant S as Serveur 200.0.0.1
  H->>R: src 192.168.1.10:4567, dst 200.0.0.1
  R->>S: src 41.226.10.5:40001, dst 200.0.0.1
  S->>R: dst 41.226.10.5:40001
  R->>H: dst 192.168.1.10:4567
```

## Learn (beginner)

### Le routeur est un bureau de poste

Un colis arrive. Le guichetier regarde l'**adresse de destination** et consulte un gros livre (la table de routage) pour choisir la route. Il n'ouvre pas le colis. Il change seulement l'étiquette de transport (MAC), et l'adresse finale (IP) reste.

### Où va le colis si je ne connais pas la route ?

Il y a une règle à la fin du livre : « Si tu ne trouves rien, envoie-le à la grande ville. » C'est la **passerelle par défaut**. Chaque machine en a une.

### La règle la plus précise gagne

Deux règles : « tout ce qui commence par 10 va sur la route A » et « tout ce qui commence par 10.0.1 va sur la route B ». Un colis pour `10.0.1.5` correspond aux deux. La seconde est plus précise, donc c'est la route B. Masque plus long veut dire plus précis.

### Statique ou dynamique ?

- Le **statique**, c'est une carte dessinée à la main. Facile, mais si un pont s'effondre, la carte est fausse.
- Le **dynamique**, c'est un GPS qui apprend les routes fermées et trouve un autre chemin. Plus malin, mais plus lourd.

### NAT, c'est l'accueil de l'immeuble

Dans un immeuble, beaucoup de personnes ont des numéros de poste privés. Quand elles appellent l'extérieur, l'accueil utilise le **seul numéro public** de l'immeuble. La personne à l'extérieur ne voit que le numéro de l'immeuble. Quand la réponse arrive, l'accueil sait à qui la passer.

### PAT, c'est le détail en plus

Deux personnes ont appelé l'extérieur en même temps et ont toutes deux utilisé « la ligne 10 ». L'accueil ne peut pas savoir qui est qui. Alors il donne à chaque appel un **nouveau numéro de ligne** (le port) et le note dans un carnet. C'est le PAT.

### Vérifie-toi

Qu'est-ce qu'une route connectée ?

<details><summary>Réponse</summary>

Un réseau directement joignable par une interface locale du routeur.

</details>

### En une phrase

Les routeurs transfèrent les paquets selon la route la plus spécifique de leur table, et le NAT/PAT permet à beaucoup de machines privées de partager une adresse publique en mémorisant des paires (IP, port).

## Key points

- Le routeur utilise sa table, réécrit les MAC, garde les IP, décrémente le TTL.
- Types de routes : connectée, statique, dynamique (RIP, OSPF).
- Passerelle par défaut = 0.0.0.0/0.
- La route la plus spécifique (masque le plus long) gagne.
- Statique : simple, pas d'adaptation. Dynamique : tolérant aux pannes, plus complexe.
- NAT : adresse privée vers adresse publique. PAT : traduit aussi le port.
- Les adresses privées ne sont pas routables sur Internet.

## Cards

Q: Que fait un routeur des adresses MAC et IP ?
A: Il réécrit les adresses MAC à chaque saut et garde les adresses IP inchangées.

Q: Qu'est-ce qu'une route connectée ?
A: Un réseau directement joignable par une interface locale du routeur.

Q: Qu'est-ce qu'une route statique ?
A: Une route ajoutée à la main par un administrateur.

Q: Qu'est-ce que la passerelle par défaut ?
A: La route 0.0.0.0/0, utilisée quand aucune autre route ne correspond.

Q: Quelle route est choisie quand plusieurs correspondent ?
A: La plus spécifique : celle au masque le plus long.

Q: Routage statique ou dynamique, différence principale ?
A: Le statique est manuel et simple mais ne s'adapte pas. Le dynamique se met à jour seul et tolère les pannes mais est plus complexe.

Q: Que fait le NAT ?
A: Il traduit les adresses privées d'un LAN en une adresse publique du routeur, et inversement.

Q: Pourquoi le PAT est-il nécessaire ?
A: Deux machines peuvent utiliser le même port source. Le PAT change le port pour distinguer les réponses.

Q: Que stocke la table NAT ?
A: La correspondance entre (IP privée, port) et (IP publique, port).

Q: Type de RIP et d'OSPF ?
A: RIP est à vecteur de distance. OSPF est à état de liens.

## Quiz

### Les routes 10.0.0.0/8 et 10.0.1.0/24 correspondent toutes deux. Laquelle est utilisée ?
- [ ] 10.0.0.0/8
- [x] 10.0.1.0/24
- [ ] Les deux
> Le masque le plus long est le plus spécifique.

### Qu'est-ce qu'un routeur change à chaque saut ?
- [ ] L'IP de destination
- [x] Les MAC source et destination
- [ ] Les données
> Les adresses IP restent.

### Pourquoi le PAT ?
- [ ] Pour accélérer le routage
- [x] Pour distinguer des connexions qui utilisent le même port
- [ ] Pour bloquer des ports
> Le port est aussi traduit.

### Lequel est un inconvénient du routage statique ?
- [ ] Il est complexe
- [x] Il ne s'adapte pas automatiquement quand un routeur tombe en panne
- [ ] Il consomme trop de bande passante
> Une route morte reste dans la table.

## Practice

1. Un routeur a les routes `0.0.0.0/0 via R9`, `10.0.0.0/8 via R1`, `10.5.0.0/16 via R2`. Où va un paquet pour `10.5.3.4` ?
   <details><summary>Solution</summary>

   Il correspond aux trois. Le `/16` est le plus spécifique, donc il passe par R2.

   </details>

2. Deux hôtes du LAN, `10.0.0.1:10` et `172.10.0.5:10`, envoient vers `2.0.0.1:20`. L'IP publique du routeur est `1.0.0.1`. Remplis la table PAT.
   <details><summary>Solution</summary>

   Par exemple `10.0.0.1:10` devient `1.0.0.1:100` et `172.10.0.5:10` devient `1.0.0.1:101`. Les réponses à `1.0.0.1:100` reviennent à `10.0.0.1:10`, et celles à `1.0.0.1:101` vont à `172.10.0.5:10`.

   </details>
