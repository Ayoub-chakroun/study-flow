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

<figure class="fig">
<svg viewBox="0 0 340 382" role="img" aria-label="Les états d'une commande">
<circle class="f-ink" cx="100" cy="10" r="9"/>
<path class="f-line" d="M100,20 L100.0,37.0"/>
<polygon class="f-head" points="100.0,45.0 94.0,34.0 106.0,34.0"/>
<rect class="f-a" x="25" y="46" width="150" height="40" rx="14"/>
<text x="100" y="71.6">Creee</text>
<path class="f-line" d="M100,87 L100.0,117.0"/>
<polygon class="f-head" points="100.0,125.0 94.0,114.0 106.0,114.0"/>
<text class="f-c f-l" x="108" y="111.2">payer</text>
<rect class="f-a" x="25" y="126" width="150" height="40" rx="14"/>
<text x="100" y="151.6">Payee</text>
<path class="f-line" d="M100,167 L100.0,197.0"/>
<polygon class="f-head" points="100.0,205.0 94.0,194.0 106.0,194.0"/>
<text class="f-c f-l" x="108" y="191.2">expedier</text>
<rect class="f-a" x="25" y="206" width="150" height="40" rx="14"/>
<text x="100" y="231.6">Expediee</text>
<path class="f-line" d="M100,247 L100.0,277.0"/>
<polygon class="f-head" points="100.0,285.0 94.0,274.0 106.0,274.0"/>
<text class="f-c f-l" x="108" y="271.2">livrer</text>
<rect class="f-a" x="25" y="286" width="150" height="40" rx="14"/>
<text x="100" y="311.6">Livree</text>
<path class="f-line" d="M100,327 L100.0,345.0"/>
<polygon class="f-head" points="100.0,353.0 94.0,342.0 106.0,342.0"/>
<circle class="f-ring" cx="100" cy="366" r="12"/>
<circle class="f-ink" cx="100" cy="366" r="7"/>
<rect class="f-a" x="197" y="166" width="130" height="40" rx="14"/>
<text x="262" y="191.6">Annulee</text>
<path class="f-line" d="M176,60 L284,60 L284.0,157.0"/>
<polygon class="f-head" points="284.0,165.0 278.0,154.0 290.0,154.0"/>
<text class="f-c" x="230" y="55.2">annuler</text>
<path class="f-line" d="M176,146 L240,146 L240.0,157.0"/>
<polygon class="f-head" points="240.0,165.0 234.0,154.0 246.0,154.0"/>
<text class="f-c" x="208" y="141.2">annuler</text>
<path class="f-line" d="M262,207 L262.0,225.0"/>
<polygon class="f-head" points="262.0,233.0 256.0,222.0 268.0,222.0"/>
<circle class="f-ring" cx="262" cy="246" r="12"/>
<circle class="f-ink" cx="262" cy="246" r="7"/>
</svg>
</figure>

### Exemple : les saisons

Une boucle qui ne finit jamais, avec des événements temporels.

<figure class="fig">
<svg viewBox="0 0 340 375" role="img" aria-label="Les saisons : une boucle sans fin">
<circle class="f-ink" cx="175" cy="10" r="9"/>
<path class="f-line" d="M175,20 L175.0,31.0"/>
<polygon class="f-head" points="175.0,39.0 169.0,28.0 181.0,28.0"/>
<rect class="f-a" x="95" y="40" width="160" height="40" rx="14"/>
<text x="175" y="65.6">Printemps</text>
<path class="f-line" d="M175,81 L175.0,111.0"/>
<polygon class="f-head" points="175.0,119.0 169.0,108.0 181.0,108.0"/>
<text class="f-c f-l" x="183" y="105.2">after(3 mois)</text>
<rect class="f-a" x="95" y="120" width="160" height="40" rx="14"/>
<text x="175" y="145.6">Ete</text>
<path class="f-line" d="M175,161 L175.0,191.0"/>
<polygon class="f-head" points="175.0,199.0 169.0,188.0 181.0,188.0"/>
<text class="f-c f-l" x="183" y="185.2">after(3 mois)</text>
<rect class="f-a" x="95" y="200" width="160" height="40" rx="14"/>
<text x="175" y="225.6">Automne</text>
<path class="f-line" d="M175,241 L175.0,271.0"/>
<polygon class="f-head" points="175.0,279.0 169.0,268.0 181.0,268.0"/>
<text class="f-c f-l" x="183" y="265.2">after(3 mois)</text>
<rect class="f-a" x="95" y="280" width="160" height="40" rx="14"/>
<text x="175" y="305.6">Hiver</text>
<path class="f-line" d="M175,321 L175,346 L22,346 L22,60 L86.0,60.0"/>
<polygon class="f-head" points="94.0,60.0 83.0,66.0 83.0,54.0"/>
<text class="f-c" x="100" y="367.2">after(3 mois)</text>
</svg>
</figure>

### Diagramme d'activités

C'est une variante du diagramme d'états. Il montre le **flux d'activités** d'une méthode ou d'un cas d'utilisation, c'est-à-dire le « comment » d'un processus.

- Les transitions sont **automatiques** : elles se déclenchent quand l'activité précédente se termine.
- Il utilise des nœuds de début et de fin, des activités, des décisions (losanges) et des débranchements et jonctions pour le travail en parallèle.
- Il peut utiliser des **couloirs** (swimlanes) pour montrer qui fait quoi.

<figure class="fig">
<svg viewBox="0 0 340 388" role="img" aria-label="Traiter une commande, étape par étape">
<circle class="f-ink" cx="100" cy="12" r="9"/>
<path class="f-line" d="M100,22 L100.0,33.0"/>
<polygon class="f-head" points="100.0,41.0 94.0,30.0 106.0,30.0"/>
<rect class="f-a" x="4" y="42" width="192" height="42" rx="14"/>
<text class="f-m" x="100" y="67.9">Recevoir la commande</text>
<path class="f-line" d="M100,85 L100.0,107.0"/>
<polygon class="f-head" points="100.0,115.0 94.0,104.0 106.0,104.0"/>
<path class="f-hol" d="M100,116 L172,150 L100,184 L28,150 Z"/>
<text x="100" y="155.6">En stock ?</text>
<path class="f-line" d="M100,185 L100.0,271.0"/>
<polygon class="f-head" points="100.0,279.0 94.0,268.0 106.0,268.0"/>
<text class="f-c f-l" x="108" y="237.2">[oui]</text>
<path class="f-line" d="M173,150 L268,150 L268.0,187.0"/>
<polygon class="f-head" points="268.0,195.0 262.0,184.0 274.0,184.0"/>
<text class="f-c" x="220" y="145.2">[non]</text>
<rect class="f-a" x="202" y="196" width="132" height="56" rx="14"/>
<text class="f-m" x="268" y="218.9">Commander au</text>
<text class="f-m" x="268" y="238.9">fournisseur</text>
<rect class="f-a" x="4" y="280" width="192" height="42" rx="14"/>
<text class="f-m" x="100" y="305.9">Préparer le colis</text>
<path class="f-line" d="M268,253 L268,301 L205.0,301.0"/>
<polygon class="f-head" points="197.0,301.0 208.0,295.0 208.0,307.0"/>
<path class="f-line" d="M100,323 L100.0,351.0"/>
<polygon class="f-head" points="100.0,359.0 94.0,348.0 106.0,348.0"/>
<circle class="f-ring" cx="100" cy="372" r="12"/>
<circle class="f-ink" cx="100" cy="372" r="7"/>
</svg>
</figure>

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
