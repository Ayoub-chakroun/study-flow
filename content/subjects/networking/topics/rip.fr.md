---
id: rip
title: RIP et routage à vecteur de distance
lang: fr
---

## Learn

### Vecteur de distance

Dans le routage à vecteur de distance, chaque routeur apprend les routes par des échanges périodiques. Chaque routeur **envoie sa table de routage à ses voisins** à intervalles réguliers. Chaque entrée donne : protocole, réseau de destination, prochain saut, coût (distance) et interface de sortie.

Exemple de table du routeur R1 :

| Protocole | Réseau | Prochain saut | Coût | Interface |
| --- | --- | --- | --- | --- |
| connecté | Net1 | aucun | aucun | if1 |
| connecté | Net2 | aucun | aucun | if2 |
| RIP | Net3 | R2 | 1 | if2 |

### RIP

**RIP** (Routing Information Protocol) est un protocole dynamique à vecteur de distance. Les autres routeurs mettent à jour leur propre table à partir des informations reçues.

**Règle du coût.** Chaque routeur ajoute **1** quand il transmet l'information. Si R2 dit à R1 « je suis connecté à Net3 avec un coût 0 », R1 enregistre `(RIP, Net3, R2, 1, if2)`. Le coût maximal est **15**. Un coût de **16 signifie injoignable**.

**Priorité des routes** quand plusieurs sources connaissent un réseau : connectée, puis statique, puis OSPF, puis RIP.

### Les temporisateurs

| Temporisateur | Valeur | Signification |
| --- | --- | --- |
| Update | 30 s | Chaque routeur envoie ses coûts à ses voisins |
| Invalid | 180 s | Aucune mise à jour reçue pour un réseau pendant 180 s : la route est invalide |
| Hold-down | 180 s | Après qu'une route devient invalide, elle est gardée avec un coût 16. Les nouvelles contradictoires sont ignorées |
| Flush | | Supprime la route même si le hold-down n'est pas fini |

### Gestion des pannes

1. Chaque annonce valide relance le **temporisateur invalid**.
2. Sans annonce pendant 180 s, la route devient invalide mais n'est pas supprimée.
3. Le routeur **empoisonne** alors la route : coût mis à 16. Il lance le temporisateur hold-down et envoie immédiatement une **mise à jour flash** aux voisins.
4. Un voisin qui utilisait ce routeur comme prochain saut met lui aussi la route à 16 et transmet la nouvelle (**poison inverse**).
5. Quand le hold-down se termine sans nouvelle valide, la route est supprimée.

Si le lien cassé est directement connecté au routeur, le hold-down démarre tout de suite, sans attendre le temporisateur invalid.

### Le problème du comptage à l'infini

Dans une boucle (un triangle R1, R2, R3), les routeurs peuvent continuer à s'envoyer de fausses informations sur un réseau perdu. Le coût augmente à chaque échange, encore et encore : c'est le **comptage à l'infini**. Comme un ping-pong.

Solutions :

- **Split horizon** : ne jamais annoncer une route à un voisin **par l'interface où on l'a apprise**. Cela coupe le ping-pong.
- **Temporisateur hold-down** : pendant ce délai, aucune mise à jour contradictoire n'est acceptée (sauf du même prochain saut, ou avec une meilleure métrique).
- **Poison inverse** : annoncer la route morte avec un coût 16 pour que tout le monde l'abandonne vite.

### ECMP

Quand RIP apprend plusieurs routes vers la même destination avec le **même coût**, il les garde toutes (**Equal Cost Multi Path**). La couche IP partage alors le trafic, par exemple 50 % par R2 et 50 % par R3. Cela peut désordonner les paquets, ce qui compte pour UDP dans la leçon suivante.

### La première table et les premières annonces

Quand RIP démarre, un routeur ne connaît que ses **réseaux connectés** : les réseaux de ses propres interfaces. Ils n'ont ni prochain saut ni coût.

Exemple : R1 a le LAN `10.0.0.0/8` sur 10.0.0.1 et le lien `1.0.3.0/30` sur 1.0.3.2.

| Protocole | Réseau | Prochain saut | Coût | Interface |
| --- | --- | --- | --- | --- |
| Connecté | 10.0.0.0/8 | aucun | aucun | 10.0.0.1 |
| Connecté | 1.0.3.0/30 | aucun | aucun | 1.0.3.2 |

Ses premières annonces donnent chaque réseau connecté avec un **coût 0**. Un réseau n'est pas annoncé sur sa propre interface, car tout le monde là-bas l'a déjà. Donc R1 envoie `10.0.0.0/8, coût 0` vers R2, et `1.0.3.0/30, coût 0` sur le LAN.

<details><summary>Vérifie-toi : un routeur a trois réseaux connectés A, B et C, un par interface. Qu'annonce-t-il sur l'interface de A ?</summary>

B et C, chacun avec un coût 0. Il n'annonce pas A sur cette interface, car les machines de A y sont déjà.

</details>

### Construire la table après convergence

La **convergence**, c'est quand chaque routeur a entendu toutes les routes et que les tables ne changent plus. Pour trouver les routes vers un réseau, pars de ce réseau et avance :

1. Le routeur relié au réseau l'a en **connecté**.
2. Ses voisins ont un coût 1 à travers lui.
3. Leurs voisins ont un coût 2, et ainsi de suite. Chaque routeur garde le coût **le plus bas**.
4. Deux voisins avec le même coût le plus bas donnent deux routes (ECMP).

Un routeur peut entendre le même réseau avec un coût plus grand par un autre côté. Il ne garde pas cette route.

```mermaid
flowchart LR
  N[172.16.0.0/24] --- R4["R4 : connecté"]
  R4 --- R2["R2 : 1 via R4"]
  R4 --- R3["R3 : 1 via R4"]
  R2 --- R1["R1 : 2 via R2 et R3"]
  R3 --- R1
  R1 --- R5["R5 : 3 via R1"]
```
<p class="caption">Chaque pas qui s'éloigne du réseau ajoute 1. R1 a deux routes égales, il garde les deux.</p>

### Qui annonce quoi : le split horizon en pratique

L'examen demande souvent quels routeurs annoncent un réseau, et à qui. Applique le **split horizon** : un routeur annonce une route sur toutes ses interfaces, sauf celles vers ses prochains sauts pour cette route.

- Sur le schéma, R2 a appris `172.16.0.0/24` de R4. Il l'annonce seulement à R1, avec un coût 1.
- R1 l'a appris de R2 et de R3. Il l'annonce seulement à R5, avec un coût 2.
- Un routeur dont tous les voisins sont des prochains sauts n'a plus personne. Il n'annonce rien sur ce réseau.

<details><summary>Vérifie-toi : R5 est un routeur en bout de chaîne, avec un seul voisin, R1. R5 annonce-t-il 172.16.0.0/24 ?</summary>

Non. Son seul voisin, R1, est son prochain saut pour ce réseau, donc le split horizon retire la seule interface.

</details>

### Panne d'un routeur ou panne d'une interface

L'examen compare deux pannes, car RIP réagit de façon très différente.

| Ce qui tombe | Qui le voit, et quand | Convergence |
| --- | --- | --- |
| Un routeur entier | Ses voisins, quand leur **temporisateur invalid** expire | Environ 180 s, puis la route est supprimée après le hold-down (180 s de plus) |
| Une interface d'un routeur | Ce routeur lui-même, tout de suite, car le réseau est directement connecté | Quelques secondes : le hold-down démarre tout de suite, avec coût 16 et une mise à jour flash |

Le **temporisateur invalid** expire dans deux cas typiques : le routeur voisin est tombé, ou le lien vers lui est coupé. Le **hold-down** démarre quand une route devient inutilisable : invalid a expiré, une interface connectée est tombée, ou un voisin a annoncé un coût 16.

S'il existe un autre chemin, regarde les voisins. Un routeur avec deux routes égales abandonne juste la morte, sans coupure. Un routeur dont la seule route est morte doit attendre la fin de son hold-down avant d'accepter une route **moins bonne** d'un autre voisin.

<details><summary>Vérifie-toi : pourquoi une panne d'interface est-elle vue plus vite qu'une panne de routeur ?</summary>

Le routeur qui possède l'interface la voit tomber tout de suite, donc il empoisonne la route immédiatement. Quand un routeur entier meurt, personne n'est prévenu. Ses voisins le voient seulement après 180 s sans mise à jour.

</details>

### Peut-on utiliser RIP ici ?

Pour répondre à « peut-on utiliser RIP ? », vérifie trois choses.

- **Les sauts** : le plus long chemin doit avoir 15 routeurs au plus, car 16 veut dire injoignable.
- **Les masques** : RIP version 2 envoie le masque avec chaque réseau, donc les réseaux `/29` ou `/30` marchent. La version 1 n'envoie pas les masques.
- **La vitesse** : RIP compte les routeurs, pas le débit. Deux chemins avec le même nombre de sauts semblent égaux, même si un lien fait 10 Mb/s et l'autre 1000 Mb/s. OSPF tient compte du débit.

Les corrigés des examens répondent « oui, ça marche, mais il ignore le débit » quand le réseau est petit.

### IGP et EGP, RIP et OSPF

Un **système autonome (AS)** est un groupe de routeurs sous une même administration.

- **IGP** (intérieur) : routage à l'intérieur d'un AS. RIP et OSPF.
- **EGP** (extérieur) : liens entre AS. **BGP**. Il ne révèle pas toute la table, donc il est plus sûr.

| | RIP | OSPF |
| --- | --- | --- |
| Type | Vecteur de distance | État de liens |
| Connaissance | Seulement ce que disent les voisins | Carte complète de l'état des liens |
| Convergence | Lente | Rapide |
| Taille | Petits réseaux | Grands réseaux |

### Exemple résolu : RIP du démarrage à la panne

**Énoncé.** R4 possède le LAN `172.16.0.0/24` (interface 172.16.0.1). R4 est relié à R2 (`10.0.24.0/30`) et à R3 (`10.0.34.0/30`). R2 et R3 sont chacun reliés à R1 (`10.0.12.0/30`, `10.0.13.0/30`). R1 est relié à R5 (`10.0.15.0/30`).

Adresses : R2 10.0.24.1 et R4 10.0.24.2, R3 10.0.34.1 et R4 10.0.34.2, R1 10.0.12.1 et R2 10.0.12.2, R1 10.0.13.1 et R3 10.0.13.2, R1 10.0.15.1 et R5 10.0.15.2.

Donne la table initiale de R4, les routes vers le LAN après convergence, les annonces de R1, puis ce qui se passe si R4 tombe, et si seule 172.16.0.1 tombe.

**Étape 1 : table initiale de R4.** Seulement ses réseaux connectés.

| Protocole | Réseau | Prochain saut | Coût | Interface |
| --- | --- | --- | --- | --- |
| Connecté | 172.16.0.0/24 | aucun | aucun | 172.16.0.1 |
| Connecté | 10.0.24.0/30 | aucun | aucun | 10.0.24.2 |
| Connecté | 10.0.34.0/30 | aucun | aucun | 10.0.34.2 |

**Étape 2 : routes vers 172.16.0.0/24 après convergence.** Pars de R4 et ajoute 1 par routeur.

| Routeur | Protocole | Prochain saut | Coût |
| --- | --- | --- | --- |
| R4 | Connecté | aucun | aucun |
| R2 | RIP | R4 (10.0.24.2) | 1 |
| R3 | RIP | R4 (10.0.34.2) | 1 |
| R1 | RIP, deux routes égales (ECMP) | R2 (10.0.12.2) et R3 (10.0.13.2) | 2 |
| R5 | RIP | R1 (10.0.15.1) | 3 |

R2 entend aussi le LAN par R1 avec un coût 3. C'est pire que 1, donc R2 garde la route par R4.

**Étape 3 : les annonces de R1.** R1 a appris le LAN de R2 et de R3. Le split horizon interdit de le leur renvoyer. Donc R1 annonce `172.16.0.0/24, coût 2` seulement à R5.

**Étape 4 : R4 tombe.** Personne ne prévient R2 et R3. Après 180 s sans mise à jour, leurs temporisateurs invalid expirent. Ils mettent la route à 16, lancent le hold-down et envoient une mise à jour flash à R1. R1 perd ses deux chemins, met 16 et prévient R5. La convergence prend environ **180 s**, et les routes sont supprimées après le hold-down.

**Étape 5 : seule 172.16.0.1 tombe.** R4 voit tout de suite sa propre interface tomber. Il met le LAN à 16, lance le hold-down et envoie une mise à jour flash à R2 et R3. Ils la passent à R1, puis à R5. La convergence prend **quelques secondes**.

**Vérifie le résultat.** Les coûts augmentent d'exactement 1 par routeur (0, 1, 1, 2, 3). Chaque prochain saut est un pas plus près du LAN. Les deux pannes ne diffèrent que par qui le voit en premier.

### Erreurs fréquentes

- **Mettre des routes RIP dans la table initiale.** Au démarrage un routeur ne connaît que ses réseaux connectés. Les routes apprises viennent après.
- **Annoncer un réseau connecté avec un coût 1.** Dans ce cours un routeur annonce ses réseaux connectés avec un coût 0, et celui qui reçoit ajoute 1.
- **Oublier l'ECMP.** Deux voisins avec le même coût le plus bas donnent deux routes. Écris les deux prochains sauts.
- **Renvoyer une route là d'où elle vient.** Le split horizon l'interdit. Compare chaque interface aux prochains sauts.
- **Utiliser le temporisateur invalid pour une panne d'interface.** Une panne directement connectée lance le hold-down tout de suite. L'attente de 180 s, c'est seulement pour un voisin silencieux.
- **Choisir le lien rapide.** RIP compte seulement les routeurs. Un chemin à 10 Mb/s avec moins de sauts gagne contre un chemin à 1000 Mb/s avec plus de sauts.

### En une phrase

Les tables RIP partent des réseaux connectés et grandissent d'un saut par routeur, le split horizon règle les annonces, et un routeur mort se voit en 180 s.

## Learn (beginner)

### Ce que tu sauras faire

- Écrire la table de routage d'un routeur quand RIP vient de démarrer.
- Dire ce qu'un routeur annonce à chaque voisin.
- Remplir les routes vers un réseau après convergence, avec coûts et prochains sauts.
- Expliquer ce que fait RIP quand un routeur ou une interface tombe, et en combien de temps.
- Dire si RIP convient à un réseau donné.

### Étape 1 : ce qu'est une table de routage

Un **routeur** est un boîtier qui relie des réseaux et fait passer les paquets entre eux. Sa **table de routage** est sa liste de directions : « pour atteindre ce réseau, envoie à ce voisin ». Pense aux panneaux d'un carrefour.

| Protocole | Réseau | Prochain saut | Coût | Interface |
| --- | --- | --- | --- | --- |
| Connecté | 10.0.0.0/8 | aucun | aucun | 10.0.0.1 |
| RIP | 192.168.5.0/24 | R2 | 1 | 1.0.3.2 |

Ligne 1 : le routeur est branché directement sur `10.0.0.0/8`, donc pas besoin de prochain saut. Ligne 2 : pour atteindre `192.168.5.0/24`, donne le paquet à R2. **Coût 1** veut dire un routeur à traverser.

<details><summary>Essaie : pourquoi un réseau connecté n'a-t-il pas de prochain saut ?</summary>

Le routeur est branché lui-même sur ce réseau. Il peut livrer le paquet directement, donc il n'y a personne à qui le passer.

</details>

### Étape 2 : le jour où RIP démarre

**RIP** permet aux routeurs de remplir leur table en parlant à leurs voisins. À la première seconde, un routeur n'a rien entendu. Il ne connaît que les réseaux où il est branché, ses **réseaux connectés**.

Donc la table initiale n'a que des lignes « Connecté ». Son premier message aux voisins liste ces réseaux avec un **coût 0**, qui veut dire « j'y suis ». Il n'annonce pas un réseau sur l'interface posée sur ce réseau, car les machines là-bas le connaissent déjà.

<details><summary>Essaie : R1 est branché sur le LAN 10.0.0.0/8 et sur le lien 1.0.3.0/30 vers R2. Que dit R1 à R2 au démarrage ?</summary>

`10.0.0.0/8, coût 0`. Il ne parle pas de `1.0.3.0/30` à R2, car R2 est aussi branché sur ce lien.

</details>

### Étape 3 : faire passer la nouvelle, en ajoutant 1

Toutes les 30 secondes, chaque routeur envoie sa table à ses voisins. C'est le **temporisateur update**. Quand un routeur entend « réseau N, coût c », il enregistre le coût **c + 1**, avec l'expéditeur comme prochain saut.

Exemple : R2 entend de R1 « `10.0.0.0/8`, coût 0 ». R2 enregistre `RIP, 10.0.0.0/8, prochain saut R1, coût 1`. R2 dit ensuite à ses autres voisins « `10.0.0.0/8`, coût 1 », et ils enregistrent 2.

Si un routeur entend le même réseau par deux côtés, il garde le coût **le plus bas**. Avec deux coûts les plus bas égaux, il garde les deux routes. On appelle ça l'**ECMP** (equal cost multi path).

<details><summary>Essaie : R3 entend 10.0.0.0/8 avec un coût 0 de R4 et un coût 1 de R2. Qu'enregistre R3 ?</summary>

Coût 1 par R4. Par R2 ce serait 2, c'est pire, donc R3 l'abandonne.

</details>

### Étape 4 : ne pas renvoyer la nouvelle (split horizon)

Imagine que tu racontes une nouvelle à un ami, et qu'il te la raconte comme si elle était neuve. Absurde, et dangereux si la nouvelle est périmée. RIP a une règle contre ça, le **split horizon** : ne jamais annoncer une route par l'interface où on l'a apprise.

Pour trouver ce qu'un routeur annonce sur le réseau N :

1. Trouve ses prochains sauts pour N.
2. Il annonce N, avec son propre coût, sur toutes les autres interfaces.
3. Si tous ses voisins sont des prochains sauts, il n'annonce rien sur N.

<details><summary>Essaie : R1 atteint un réseau par R2 et par R3, tous deux coût 2. R1 a un troisième voisin, R5. À qui R1 annonce-t-il ce réseau ?</summary>

Seulement à R5, avec un coût 2. R2 et R3 sont ses prochains sauts, donc le split horizon les bloque.

</details>

### Étape 5 : quand une mauvaise nouvelle arrive (temporisateurs)

Chaque bonne mise à jour relance un compte à rebours de 180 s, le **temporisateur invalid**. S'il arrive à zéro, le voisin s'est tu. La route devient invalide.

Le routeur **empoisonne** alors la route : il met le coût à **16**, qui veut dire « injoignable ». Il lance un deuxième compte à rebours de 180 s, le **hold-down**, et envoie une **mise à jour flash** (un message immédiat) à ses voisins. Pendant le hold-down, il ignore les nouvelles moins bonnes que l'ancienne route. À la fin du hold-down, la route est supprimée.

<details><summary>Essaie : pourquoi ignorer les nouvelles moins bonnes pendant le hold-down ?</summary>

La nouvelle moins bonne est peut-être une vieille rumeur qui passe encore par le routeur mort. Attendre laisse le temps à la mauvaise nouvelle d'arriver partout, ce qui empêche le comptage à l'infini.

</details>

### Étape 6 : un routeur mort ou une interface morte

Ces deux pannes se ressemblent mais n'ont pas le même délai.

- **Routeur entier mort.** Il ne peut prévenir personne. Ses voisins le voient seulement quand leur temporisateur invalid expire, après **180 s**.
- **Une interface morte.** Le routeur qui la possède le voit tout de suite. Il empoisonne la route immédiatement et envoie une mise à jour flash. Tout le monde le sait en **quelques secondes**.

Dans les deux cas, la route est supprimée après le hold-down. S'il existe un autre chemin, un routeur avec deux routes égales garde la bonne tout de suite.

<details><summary>Essaie : R6 tombe en panne. Quand R5, son voisin, marque-t-il le réseau de R6 comme injoignable ?</summary>

Après environ 180 s, quand le temporisateur invalid de R5 expire. R6 est mort, donc il n'a envoyé aucun avertissement.

</details>

### Étape 7 : peut-on utiliser RIP ?

RIP a trois limites à vérifier.

- Au plus **15** routeurs sur un chemin, car 16 veut dire injoignable.
- La version 2 transporte le masque, donc les petits réseaux comme `/29` marchent.
- Il compte les routeurs, pas la vitesse. Un lien lent avec moins de routeurs gagne.

<details><summary>Essaie : deux chemins atteignent un réseau en 2 sauts, l'un par un lien à 10 Mb/s, l'autre par des liens à 1000 Mb/s. Que fait RIP ?</summary>

Il voit deux coûts égaux, donc il garde les deux (ECMP) et partage le trafic. La moitié passe par le lien lent, ce qui est un mauvais choix.

</details>

### Méthode pour l'examen : table initiale et premières annonces

1. Liste les interfaces du routeur et le réseau de chacune.
2. Écris une ligne « Connecté » par réseau : pas de prochain saut, pas de coût.
3. Pour les annonces : sur chaque interface, liste tous les réseaux connectés sauf celui de cette interface, chacun avec un coût 0.

### Méthode pour l'examen : routes après convergence

1. Trouve le ou les routeurs reliés au réseau. Écris « Connecté ».
2. Leurs voisins : coût 1, prochain saut = le routeur relié.
3. Continue en ajoutant 1 par routeur. Garde le coût le plus bas.
4. Coûts les plus bas égaux : écris les deux prochains sauts (ECMP).
5. Cite toute route plus chère que le routeur entend mais ne garde pas.

### Méthode pour l'examen : questions de panne

1. Routeur mort ? Les voisins attendent le temporisateur invalid : 180 s. Puis coût 16, hold-down, mise à jour flash.
2. Interface morte ? Le propriétaire réagit tout de suite : coût 16, hold-down, mise à jour flash. Quelques secondes.
3. Propagation : chaque voisin qui utilisait la route morte met 16 et la fait suivre (reverse poison).
4. Un autre chemin ? Les routeurs ECMP gardent l'autre route tout de suite. Les autres acceptent une route moins bonne seulement après le hold-down.
5. Donne le temps : environ 180 s, ou quelques secondes. La suppression vient après le hold-down.

### Exercice type examen, résolu lentement

**Exercice.** Le LAN `10.1.0.0/24` relie R1 (10.1.0.1) et R2 (10.1.0.2). R1 est relié à R3. R2 est relié à R4. R3 est relié à R4.

```mermaid
flowchart LR
  LAN[LAN 10.1.0.0/24]
  R1 --- LAN
  R2 --- LAN
  R1 --- R3
  R2 --- R4
  R3 --- R4
```

1. Donne les routes vers `10.1.0.0/24` après convergence.
2. Qu'annonce R3 sur le LAN ?
3. R1 tombe en panne. Que se passe-t-il chez R3 ?
4. Cette fois, seule l'interface 10.1.0.1 de R1 tombe. Que se passe-t-il ?

**1. Routes.** R1 et R2 sont branchés sur le LAN, donc il est **connecté** pour les deux. R3 est à côté de R1 : coût 1 par R1. R4 est à côté de R2 : coût 1 par R2.

R3 entend aussi le LAN par R4 avec un coût 2. C'est pire que 1, donc R3 ne le garde pas. Pareil pour R4 qui l'entend par R3.

| Routeur | Protocole | Prochain saut | Coût |
| --- | --- | --- | --- |
| R1 | Connecté | aucun | aucun |
| R2 | Connecté | aucun | aucun |
| R3 | RIP | R1 | 1 |
| R4 | RIP | R2 | 1 |

**2. Annonces de R3.** Le prochain saut de R3 est R1, donc le split horizon bloque l'interface vers R1. R3 annonce `10.1.0.0/24, coût 1` seulement à R4.

**3. R1 tombe.** R1 ne peut prévenir personne. Après 180 s sans mise à jour, le temporisateur invalid de R3 expire. R3 met la route à 16, lance le hold-down et envoie une mise à jour flash à R4. R4 garde sa propre route par R2.

R4 continue de dire à R3 « coût 1 », que R3 enregistrerait comme 2. C'est pire que l'ancien coût 1 de R3, donc le hold-down l'ignore. Après le hold-down (180 s de plus), R3 accepte le coût 2 par R4.

**4. Seule 10.1.0.1 tombe.** R1 voit tout de suite sa propre interface tomber. Il met le LAN à 16, lance le hold-down et envoie une mise à jour flash à R3. R3 met aussi 16. R1 est toujours vivant, donc plus tard R1 et R3 peuvent de nouveau atteindre le LAN par R4 et R2, une fois leur hold-down fini.

**Vérifie.** Les coûts montent de 1 par routeur. Chaque annonce évite le prochain saut. Le cas de la panne du routeur attend 180 s, le cas de l'interface réagit tout de suite.

### À retenir

- Table initiale : seulement les réseaux connectés. On les annonce avec un coût 0.
- Chaque routeur ajoute 1. Maximum 15. 16 = injoignable.
- Split horizon : jamais annoncer une route vers son prochain saut.
- Temporisateurs : update 30 s, invalid 180 s, hold-down 180 s.
- Routeur mort : environ 180 s. Interface morte : quelques secondes.
- RIP compte les routeurs, pas la vitesse.

## Key points

- Vecteur de distance : envoyer la table aux voisins périodiquement.
- RIP ajoute 1 par routeur. Max 15. 16 = injoignable.
- Priorité : connectée > statique > OSPF > RIP.
- Temporisateurs : update 30 s, invalid 180 s, hold-down 180 s, flush.
- Le comptage à l'infini est stoppé par split horizon, hold-down et poison inverse.
- ECMP : les routes de même coût sont toutes gardées, le trafic est partagé.
- IGP dans un AS (RIP, OSPF). EGP entre AS (BGP).
- OSPF est à état de liens, plus rapide, pour les grands réseaux.
- Table initiale : seulement les réseaux connectés. Les premières annonces les donnent avec un coût 0.
- La panne d'un routeur est vue après le temporisateur invalid (environ 180 s). La panne d'une interface est vue tout de suite.

## Cards

Q: Quelle métrique RIP utilise-t-il ?
A: Un coût augmenté de 1 à chaque routeur. Maximum 15, et 16 signifie injoignable.

Q: Quel type de protocole est RIP ?
A: Dynamique à vecteur de distance.

Q: Temporisateur update de RIP ?
A: 30 secondes.

Q: Temporisateur invalid de RIP ?
A: 180 secondes sans mise à jour rendent la route invalide.

Q: Temporisateur hold-down de RIP ?
A: Environ 180 secondes. La route garde un coût 16 et les informations contradictoires sont ignorées.

Q: Qu'est-ce que le problème du comptage à l'infini ?
A: Les routeurs échangent de fausses informations en boucle et le coût ne cesse d'augmenter.

Q: Qu'est-ce que le split horizon ?
A: Ne jamais annoncer une route à un voisin par l'interface où elle a été apprise.

Q: Qu'est-ce que le poison inverse ?
A: Annoncer une route en panne avec un coût 16 pour que les voisins la suppriment rapidement.

Q: Qu'est-ce que l'ECMP ?
A: Equal Cost Multi Path : plusieurs routes de même coût sont toutes gardées et le trafic est partagé entre elles.

Q: Ordre de priorité des routes ?
A: Connectée, statique, OSPF, puis RIP.

Q: IGP ou EGP ?
A: L'IGP route à l'intérieur d'un système autonome (RIP, OSPF). L'EGP relie les systèmes autonomes (BGP).

Q: RIP ou OSPF ?
A: RIP est à vecteur de distance, simple et lent. OSPF est à état de liens, rapide et adapté aux grands réseaux.

Q: Que contient la table de routage d'un routeur quand RIP vient de démarrer ?
A: Seulement ses réseaux connectés, sans prochain saut ni coût.

Q: Avec quel coût un routeur annonce-t-il ses réseaux connectés ?
A: Coût 0. Le voisin qui le reçoit enregistre un coût 1.

Q: Sur quelles interfaces un routeur annonce-t-il une route apprise ?
A: Sur toutes les interfaces sauf celles vers ses prochains sauts pour cette route (split horizon).

Q: Un routeur entier tombe. Au bout de combien de temps ses voisins réagissent-ils ?
A: Environ 180 s, quand leur temporisateur invalid expire. Puis coût 16, hold-down et mise à jour flash.

Q: Une seule interface d'un routeur tombe. À quelle vitesse RIP réagit-il ?
A: Tout de suite. Le routeur voit sa propre interface tomber, met le coût 16, lance le hold-down et envoie une mise à jour flash.

Q: RIP peut-il utiliser un réseau /29 ?
A: Oui avec RIP version 2, qui envoie le masque avec chaque route.

Q: Pourquoi RIP peut-il choisir un lien lent ?
A: Il compte les routeurs, pas le débit, donc un chemin lent avec moins de sauts semble meilleur.

## Quiz

### R2 dit à R1 qu'il atteint Net3 avec un coût 0. Qu'enregistre R1 ?
- [ ] Coût 0
- [x] Coût 1 avec R2 comme prochain saut
- [ ] Coût 16
> RIP ajoute 1.

### Un coût de 16 signifie...
- [ ] La meilleure route
- [x] Injoignable
- [ ] Seize routeurs
> Le maximum utilisable est 15.

### Quel mécanisme empêche le ping-pong entre deux routeurs ?
- [ ] ECMP
- [x] Split horizon
- [ ] NAT
> Il arrête de renvoyer une route vers là d'où elle vient.

### À quelle fréquence RIP envoie-t-il ses mises à jour ?
- [ ] 5 s
- [x] 30 s
- [ ] 180 s
> Temporisateur update.

### Quel protocole est à état de liens ?
- [ ] RIP
- [x] OSPF
- [ ] BGP
> OSPF connaît l'état de tous les liens.

### Un routeur vient de démarrer RIP. Quelles routes sont dans sa table ?
- [x] Seulement ses réseaux connectés
- [ ] Tous les réseaux de l'AS
- [ ] Seulement la route par défaut
> Il n'a encore entendu aucun voisin.

### R1 atteint un réseau par R2 et R3 (coût égal). Le troisième voisin de R1 est R5. Qui entend la route de R1 ?
- [ ] R2, R3 et R5
- [ ] R2 et R3
- [x] Seulement R5
> Le split horizon bloque les interfaces vers les prochains sauts.

### Une seule interface d'un routeur tombe. Quand le hold-down démarre-t-il ?
- [x] Tout de suite
- [ ] Après 30 s
- [ ] Après 180 s
> Le réseau est directement connecté, donc le routeur le voit immédiatement.

## Practice

1. R1 ne reçoit aucune mise à jour de R2 sur Net1 pendant 180 s. Décris la suite.
   <details><summary>Solution</summary>

   La route devient invalide. Le routeur met son coût à 16 (poison), lance le temporisateur hold-down et envoie une mise à jour flash à ses voisins. Les voisins qui l'utilisaient comme prochain saut mettent aussi le coût à 16 (poison inverse). Quand le hold-down se termine sans nouvelle valide, la route est supprimée.

   </details>

2. R1 a deux routes RIP vers `10.0.0.2/32`, toutes deux de coût 3, par R2 et par R3. Que se passe-t-il ?
   <details><summary>Solution</summary>

   Les deux sont gardées (ECMP). Le trafic est partagé, environ 50 % par chacune. Les paquets peuvent arriver dans le désordre.

   </details>

3. Dix-sept routeurs forment une chaîne R1, R2, ..., R17. R1 possède le réseau `10.9.0.0/16`. Quels routeurs peuvent l'atteindre avec RIP ?
   <details><summary>Solution</summary>

   R1 l'a en connecté. R2 enregistre un coût 1, R3 un coût 2, et ainsi de suite : le routeur Rn enregistre n − 1. R16 enregistre 15, le maximum. R17 enregistrerait 16, qui veut dire injoignable. Donc R1 à R16 peuvent l'atteindre, et R17 non.

   </details>

4. Le LAN `192.168.7.0/24` est seulement sur R1. R1 est relié à R2 et R3. R2 et R3 sont chacun reliés à R4. R4 est relié à R5. Donne les routes vers le LAN après convergence, ce qu'annonce R4, et ce qui se passe si R1 tombe.
   <details><summary>Solution</summary>

   R1 : connecté. R2 : coût 1 par R1. R3 : coût 1 par R1. R4 : coût 2 par R2 et R3 (ECMP). R5 : coût 3 par R4.

   R4 a appris le LAN de R2 et de R3, donc le split horizon ne laisse que R5. R4 annonce `192.168.7.0/24, coût 2` à R5.

   Si R1 tombe, R2 et R3 le voient après 180 s (temporisateur invalid). Ils mettent le coût 16, lancent le hold-down et envoient des mises à jour flash à R4. R4 perd ses deux routes et prévient R5. La convergence prend environ 180 s. Il n'y a pas d'autre chemin, donc le LAN reste injoignable, et les routes sont supprimées après le hold-down.

   </details>
