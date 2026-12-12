---
id: state-activity-diagrams
title: Diagrammes d'états-transitions et d'activités
lang: fr
---

## Learn

### Diagramme d'états-transitions

Il décrit le **comportement dynamique d'un objet** (ou d'un composant, ou d'une machine). Il appartient toujours à **une et une seule classe**.

- **État** : une période de la vie d'un objet pendant laquelle il satisfait certaines conditions et attend un événement ou réalise une activité. Un rectangle aux coins arrondis.
- **État initial** : un point noir, l'état juste après la création.
- **État final** : un point dans un cercle, la destruction de l'objet. Certains objets n'en ont pas, car ils ne sont jamais détruits.
- **Transition** : une flèche entre deux états, déclenchée par un événement.

### Les quatre types d'événement

1. **Événement signal** : un signal asynchrone reçu d'un acteur ou d'un objet.
2. **Événement d'appel** : un autre objet appelle une opération de cet objet.
3. **Événement de changement** : une expression booléenne sur des attributs devient vraie. S'écrit `when(condition)`.
4. **Événement temporel** : `after(3 mois)` (relatif) ou `when(date = 21 mars)` (absolu). Le chronomètre démarre à l'entrée dans l'état.

Une transition peut s'écrire `événement [garde] / action`.

### Exemple : une commande

```mermaid
stateDiagram-v2
  [*] --> Creee
  Creee --> Payee : payer
  Payee --> Expediee : expedier
  Expediee --> Livree : livrer
  Creee --> Annulee : annuler
  Payee --> Annulee : annuler
  Livree --> [*]
  Annulee --> [*]
```

### Exemple : les saisons

Une boucle qui ne finit jamais, avec des événements temporels.

```mermaid
stateDiagram-v2
  [*] --> Printemps
  Printemps --> Ete : after(3 mois)
  Ete --> Automne : after(3 mois)
  Automne --> Hiver : after(3 mois)
  Hiver --> Printemps : after(3 mois)
```

### Diagramme d'activités

C'est une variante du diagramme d'états. Il montre le **flux d'activités** d'une méthode ou d'un cas d'utilisation, c'est-à-dire le « comment » d'un processus.

- Les transitions sont **automatiques** : elles se déclenchent quand l'activité précédente se termine.
- Il utilise des nœuds de début et de fin, des activités, des décisions (losanges) et des débranchements et jonctions pour le travail en parallèle.
- Il peut utiliser des **couloirs** (swimlanes) pour montrer qui fait quoi.

```mermaid
flowchart TD
  S((Début)) --> A[Recevoir la commande]
  A --> D{En stock ?}
  D -- oui --> P[Préparer le colis]
  D -- non --> R[Commander au fournisseur]
  R --> P
  P --> E((Fin))
```

### Diagramme d'états ou diagramme d'activités

| Diagramme d'états | Diagramme d'activités |
| --- | --- |
| évolution d'**un objet** dans le temps | **flux d'activités** d'un processus |
| piloté par des événements | les transitions se déclenchent à la fin de l'activité |
| un par classe | un par méthode ou cas d'utilisation |

### Erreurs fréquentes

- Dessiner un diagramme d'états pour plusieurs classes.
- Utiliser un diagramme d'activités pour montrer la vie d'un objet.

## Learn (beginner)

### Un état, c'est « ce que je fais en ce moment »

Pense à un téléphone. Il peut être **éteint**, **verrouillé**, **déverrouillé** ou **en appel**. Ce sont des états. Appuyer sur le bouton d'allumage, saisir un code PIN ou recevoir un appel sont des événements. Chaque événement peut faire passer le téléphone dans un autre état.

### Dessine-le comme un jeu de plateau

Chaque état est une case. Chaque flèche est un déplacement possible, écrit avec l'événement qui le permet. Le point noir est la case de départ. Le cercle avec un point est l'arrivée.

### Quatre types d'événement

- Un **signal** est un message qui arrive, comme un appui sur un bouton.
- Un **appel** est quelqu'un qui utilise une des méthodes de l'objet.
- Un **changement** est « quand la batterie descend sous 10 % ».
- Un événement **temporel** est « après 30 secondes ».

### Une classe, un diagramme

Un diagramme d'états ne concerne qu'une seule classe. Une classe `Commande` peut avoir son propre diagramme. Une classe `Client` en a un autre.

### Le diagramme d'activités : une recette

Alors qu'un diagramme d'états suit un objet tout au long de sa vie, un diagramme d'activités ressemble à une **recette**. Il liste les étapes dans l'ordre, avec des embranchements pour les décisions, comme « si l'article est en stock ». Quand une étape se termine, la suivante commence toute seule.

### Lequel dessiner ?

- « Que peut-il arriver à cet objet au fil du temps ? » Dessine un diagramme d'états.
- « Quelles sont les étapes de ce processus ? » Dessine un diagramme d'activités.

### Erreurs des étudiants

- Oublier l'événement sur une transition.
- Confondre une décision (un seul chemin pris) avec un débranchement (tous les chemins en même temps).

### Vérifie-toi

À combien de classes appartient un diagramme d'états ?

<details><summary>Réponse</summary>

Exactement une.

</details>

### En une phrase

Un diagramme d'états suit un objet tout au long de sa vie, et un diagramme d'activités montre les étapes d'un processus.

## Key points

- Diagramme d'états : un objet, des états, des transitions, des événements.
- L'état initial est un point noir. L'état final est un point dans un cercle.
- Événements : signal, appel, changement `when(...)`, temporel `after(...)`.
- Diagramme d'activités : flux d'un processus, les transitions sont automatiques.
- Les diagrammes d'activités peuvent utiliser des décisions, des débranchements et des couloirs.

## Cards

Q: Que décrit un diagramme d'états-transitions ?
A: Le comportement dynamique d'un seul objet au cours de sa vie, sous forme d'états et de transitions.

Q: À combien de classes appartient un diagramme d'états ?
A: Exactement une.

Q: Quatre types d'événement dans un diagramme d'états ?
A: Signal, appel, changement et temporel.

Q: Comment s'écrit un événement temporel ?
A: `after(durée)` pour un temps relatif, ou `when(date = ...)` pour un temps absolu.

Q: Symboles de l'état initial et de l'état final ?
A: Un point noir pour l'état initial, un point dans un cercle pour l'état final.

Q: Diagramme d'activités ou diagramme d'états ?
A: Le diagramme d'activités montre le flux d'un processus. Le diagramme d'états montre l'évolution d'un objet.

Q: Qu'est-ce qui déclenche une transition dans un diagramme d'activités ?
A: La fin de l'activité précédente. C'est automatique.

Q: Que sont les couloirs (swimlanes) ?
A: Des colonnes ou lignes qui montrent quel acteur ou quelle partie est responsable de chaque activité.

## Quiz

### Quel événement est `after(3 mois)` ?
- [ ] Signal
- [ ] Appel
- [x] Temporel
> C'est un événement temporel.

### Combien de classes couvre un diagramme d'états ?
- [x] Une
- [ ] Deux
- [ ] Toutes les classes
> Il est toujours lié à une seule classe.

### Quel diagramme convient à « étapes du traitement d'une commande » ?
- [ ] Diagramme d'états
- [x] Diagramme d'activités
- [ ] Diagramme de classes
> Il montre le flux d'un processus.

### Quel symbole marque le début d'un diagramme d'états ?
- [x] Un point noir
- [ ] Un losange
- [ ] Un double cercle
> Le point noir est l'état initial.

## Practice

1. Dessine les états d'un feu de circulation.
   <details><summary>Solution</summary>

   États : Vert, Orange, Rouge. Transitions : Vert vers Orange `after(30 s)`, Orange vers Rouge `after(5 s)`, Rouge vers Vert `after(30 s)`. Départ au Rouge.

   </details>

2. Dessine le diagramme d'activités de « se connecter ».
   <details><summary>Solution</summary>

   Début, puis « Saisir login et mot de passe », puis une décision « Correct ? ». Si oui, « Afficher la page d'accueil » puis Fin. Si non, « Afficher une erreur » et retour à « Saisir login et mot de passe ».

   </details>
