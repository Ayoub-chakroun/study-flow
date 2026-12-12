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

## Learn (beginner)

### Des rumeurs entre voisins

RIP, c'est comme des voisins qui se passent des nouvelles. Toutes les 30 secondes, chaque routeur dit à ses voisins : « J'atteins Net3 en 0 étape ». Le voisin pense : « Alors moi je l'atteins en 1 étape en passant par toi. » Il ajoute 1 et le dit à ses propres voisins. Le nombre veut simplement dire « combien de routeurs à traverser ».

Si le nombre atteint 16, cela veut dire « trop loin, oublie ».

### Les mauvaises nouvelles circulent mal

Supposons que la route vers Net1 soit coupée. R1 dit à R2 : « Net1 est mort ».

Mais R2 avait dit à R1 plus tôt « j'atteins Net1 en 1 ». R1 pourrait croire R2 et répondre « d'accord, j'atteins Net1 en 2 en passant par toi ». Puis R2 pense « R1 peut, en 2, donc moi en 3 ». Ils ajoutent 1 sans fin. C'est le comptage à l'infini.

### Trois solutions simples

- **Split horizon** : ne pas redonner la nouvelle à celui qui te l'a donnée.
- **Poison** : crier « coût 16, c'est mort » pour que tout le monde l'abandonne.
- **Hold-down** : après avoir appris qu'une route est morte, attendre quelques minutes et ignorer quiconque dit qu'elle est vivante.

### Les temporisateurs comme une histoire

- Toutes les 30 s, tu reçois une carte postale (update).
- Pas de carte pendant 3 minutes (180 s) : tu soupçonnes que la route est morte (invalid).
- Tu la marques à 16 et tu attends encore 3 minutes pour être sûr (hold-down).
- Puis tu l'effaces.

### Vérifie-toi

Quel type de protocole est RIP ?

<details><summary>Réponse</summary>

Dynamique à vecteur de distance.

</details>

### En une phrase

RIP partage les tables toutes les 30 secondes, compte les sauts jusqu'à 15, et utilise split horizon, poison et hold-down pour empêcher les fausses nouvelles de tourner en boucle.

## Key points

- Vecteur de distance : envoyer la table aux voisins périodiquement.
- RIP ajoute 1 par routeur. Max 15. 16 = injoignable.
- Priorité : connectée > statique > OSPF > RIP.
- Temporisateurs : update 30 s, invalid 180 s, hold-down 180 s, flush.
- Le comptage à l'infini est stoppé par split horizon, hold-down et poison inverse.
- ECMP : les routes de même coût sont toutes gardées, le trafic est partagé.
- IGP dans un AS (RIP, OSPF). EGP entre AS (BGP).
- OSPF est à état de liens, plus rapide, pour les grands réseaux.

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

## Practice

1. R1 ne reçoit aucune mise à jour de R2 sur Net1 pendant 180 s. Décris la suite.
   <details><summary>Solution</summary>

   La route devient invalide. Le routeur met son coût à 16 (poison), lance le temporisateur hold-down et envoie une mise à jour flash à ses voisins. Les voisins qui l'utilisaient comme prochain saut mettent aussi le coût à 16 (poison inverse). Quand le hold-down se termine sans nouvelle valide, la route est supprimée.

   </details>

2. R1 a deux routes RIP vers `10.0.0.2/32`, toutes deux de coût 3, par R2 et par R3. Que se passe-t-il ?
   <details><summary>Solution</summary>

   Les deux sont gardées (ECMP). Le trafic est partagé, environ 50 % par chacune. Les paquets peuvent arriver dans le désordre.

   </details>
