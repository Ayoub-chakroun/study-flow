---
id: class-diagram
title: Diagrammes de classes
lang: fr
---

## Learn

Un **diagramme de classes** montre la structure statique d'un système : ses classes et les relations entre elles.

### Objet et classe

Un **objet** a une identité, un état (valeurs des attributs) et un comportement (opérations). Une **classe** décrit un ensemble d'objets semblables : mêmes attributs, mêmes opérations. Un objet est une **instance** d'une classe.

### Notation d'une classe

Un rectangle à compartiments : nom, attributs, opérations. Des compartiments facultatifs contiennent les responsabilités et les exceptions.

```mermaid
classDiagram
  class Personne {
    -nom : String
    -dateNaissance : Date
    /age : int
    +getNom() String
  }
```

<p class="caption">La barre oblique devant age marque un attribut dérivé, calculé à partir de dateNaissance.</p>

- **Attribut** : `visibilité nom : type [= valeur initiale]`.
- **Opération** : `visibilité nom(paramètres) : type du résultat`.
- **Visibilité** : `+` public, `-` privé, `#` protégé, `~` paquetage.
- Un attribut **dérivé** est calculé à partir d'autres et s'écrit `/nom`.
- Un **attribut de classe** ou une **opération de classe** appartient à la classe et est souligné (c'est `static` en Java).

### Association

Une association est une relation durable entre deux classes. Elle est bidirectionnelle par défaut.

- **Multiplicité** à chaque extrémité : `1`, `0..1`, `*` (0 ou plus), `1..*`, `m..n`.
- **Rôle** : le nom d'une extrémité. Nécessaire quand les deux extrémités sont la même classe.
- **Navigabilité** : une flèche indique le sens de parcours possible.
- **Classe-association** : quand la relation elle-même a des attributs (une note qui relie Étudiant et Cours).
- **Association qualifiée** : un attribut qualificatif réduit « plusieurs » à « un ».

```mermaid
classDiagram
  Personne "1" --> "*" Voiture : possède
  Etudiant "*" -- "*" Cours : s'inscrit
```

### Agrégation et composition

- **Agrégation** (losange vide) : « contient », les parties peuvent exister seules et être partagées. Un répertoire contient des fichiers.
- **Composition** (losange plein) : une agrégation plus forte. Une partie appartient à **un seul** composite et est détruite avec lui. Une pièce contient des murs.

### Généralisation

Une sous-classe **hérite** des attributs et opérations de sa super-classe et peut ajouter les siens.

```mermaid
classDiagram
  class Transport
  Transport <|-- Voiture
  Transport <|-- Bateau
  Transport <|-- Avion
```

- Par défaut, une généralisation est complète et disjointe (un objet n'est que dans une seule sous-classe).
- `{overlapping}` permet à un objet d'être dans plusieurs sous-classes. `{incomplete}` dit que d'autres sous-classes peuvent exister.

### Classes abstraites et interfaces

- Une **classe abstraite** a au moins une opération abstraite (nom seulement). Les sous-classes doivent l'implémenter. Le nom est en italique.
- Une **interface** (`<<interface>>`) liste des opérations. Une classe la **réalise** (flèche pointillée à tête triangulaire) et doit toutes les implémenter.

### Dépendance, association n-aire et notes

- **Dépendance** (flèche pointillée) : une relation « utilise », souvent parce qu'une classe apparaît comme argument d'une méthode. Elle montre quelles classes peuvent être touchées par un changement.
- **Association n-aire** : une association qui relie trois classes ou plus (Étudiant, Enseignant, Module), dessinée avec un losange au milieu. Rarement utilisée, car les multiplicités deviennent délicates.
- **Note** : une boîte à coin plié avec un commentaire (contraintes, choix techniques), reliée par un trait pointillé.
- Syntaxe complète d'un attribut : `visibilité [/] nom : type [multiplicité] {contrainte} = défaut`, par exemple `+ couleur : int [3] {list}`.
- Syntaxe complète d'une méthode : `visibilité nom(direction param : type = défaut) : typeRetour {propriétés}`, par exemple `+ deplacer(in distance : int = 2) : void {abstract}`.

### Paquetages

Un paquetage regroupe des classes liées et constitue un **espace de noms**. Garder chaque paquetage cohérent et limiter les liens entre paquetages.

### Erreurs fréquentes

- Mettre sur une relation un attribut qui demande en réalité une classe-association.
- Utiliser la composition quand les parties peuvent vivre seules (utiliser l'agrégation).

## Learn (beginner)

### Des plans et des liens

Un diagramme de classes est une carte de plans (les classes) et de leurs liens. Il ne montre pas un instant précis. Il montre ce qui pourrait exister.

### Lire une boîte de classe

En haut : le nom, comme `Personne`. Au milieu : ce qu'elle sait (attributs). En bas : ce qu'elle sait faire (opérations). Le signe devant chaque nom dit qui peut le voir : `+` tout le monde, `-` seulement la classe.

### La multiplicité : compte de chaque côté

Lis-la dans les deux sens.

- « Une personne peut posséder plusieurs voitures » : du côté voiture, écris `*`.
- « Une voiture a exactement un propriétaire » : du côté personne, écris `1`.

Une astuce : place-toi sur une classe et demande « combien d'objets de l'autre classe est-ce que je vois ? ».

### La classe-association

Imagine des étudiants et des cours. Un étudiant a une note **pour un cours**. La note n'appartient ni à l'étudiant seul ni au cours seul, donc elle vit sur le lien. C'est une classe-association.

### Agrégation ou composition

- Une **bibliothèque contient des livres** : si la bibliothèque ferme, les livres existent toujours. Agrégation.
- Une **maison contient des pièces** : si la maison est détruite, ses pièces disparaissent. Composition.

### L'héritage : « est un »

Une voiture **est un** moyen de transport. Donc `Voiture` hérite du nom, de l'âge et de la vitesse de `Transport`, et ajoute un nombre de portes. `Bateau` ajoute un nombre de voiles. On écrit les choses communes une seule fois, dans le parent.

### Classes abstraites et interfaces

- Une classe abstraite dit « je n'existerai pas seule, mais chaque enfant doit savoir faire ceci ».
- Une interface est une liste de promesses. Toute classe qui la signe doit tenir toutes les promesses.

### Erreurs des étudiants

- Lire la multiplicité du mauvais côté.
- Dessiner un attribut dérivé comme un attribut normal.

### Vérifie-toi

Signification de `+`, `-`, `#`, `~` ?

<details><summary>Réponse</summary>

Visibilité publique, privée, protégée, paquetage.

</details>

### En une phrase

Un diagramme de classes montre les classes, ce qu'elles contiennent, et comment elles sont liées par association, contenance et héritage.

## Key points

- Classe : nom, attributs, opérations. Visibilité `+ - # ~`.
- Attribut dérivé `/x`. Les membres de classe sont soulignés.
- Une association a des multiplicités, des rôles, une navigabilité.
- La classe-association contient les attributs d'une relation.
- Agrégation : les parties peuvent vivre seules. Composition : les parties meurent avec le tout.
- Généralisation : les sous-classes héritent. Les classes abstraites ne peuvent pas être instanciées.
- Interface : ensemble d'opérations, réalisé par des classes.

## Cards

Q: Que montre un diagramme de classes ?
A: Les classes du système et les relations statiques entre elles.

Q: Signification de `+`, `-`, `#`, `~` ?
A: Visibilité publique, privée, protégée, paquetage.

Q: Qu'est-ce qu'un attribut dérivé ?
A: Un attribut calculé à partir d'autres, écrit avec un `/` devant.

Q: Que signifie la multiplicité `0..1` ?
A: Facultatif : zéro ou un.

Q: Qu'est-ce qu'une classe-association ?
A: Une classe attachée à une association pour contenir les attributs de la relation.

Q: Agrégation ou composition ?
A: Dans l'agrégation les parties peuvent exister seules. Dans la composition elles appartiennent à un seul tout et sont détruites avec lui.

Q: Que contient une classe abstraite ?
A: Au moins une opération abstraite que les sous-classes doivent implémenter.

Q: Comment représente-t-on une interface ?
A: Avec le stéréotype `<<interface>>`, et une flèche de réalisation depuis la classe qui l'implémente.

Q: Que signifie `{overlapping}` ?
A: Un objet de la super-classe peut appartenir à plusieurs sous-classes à la fois.

## Quiz

### Une personne possède plusieurs voitures et chaque voiture a un propriétaire. Quelles multiplicités ?
- [ ] `1` sur les voitures, `*` sur les personnes
- [x] `*` du côté voiture, `1` du côté personne
- [ ] `*` aux deux extrémités
> Chaque extrémité dit combien d'objets de cette classe sont liés à un objet de l'autre classe.

### Une maison et ses pièces. Quelle relation ?
- [ ] Agrégation
- [x] Composition
- [ ] Généralisation
> Les pièces ne survivent pas à la maison.

### Quel signe marque un membre protégé ?
- [ ] `-`
- [x] `#`
- [ ] `~`
> `+` public, `-` privé, `#` protégé, `~` paquetage.

### Où vont les attributs d'une note (Étudiant, Cours) ?
- [ ] Dans Étudiant
- [ ] Dans Cours
- [x] Dans une classe-association
> La note appartient au couple.

## Practice

1. Dessine les classes pour « une clinique a des chambres, chaque chambre a un nom et une capacité, les patients sont admis normalement ou en urgence ».
   <details><summary>Solution</summary>

   Classes : `Clinique`, `Chambre` (nom, capacité), `Patient` (super-classe), avec les sous-classes `PatientNormal` et `PatientUrgence`. `Clinique` compose `Chambre` (1 vers `*`). Une `Chambre` accueille `*` patients, limités par sa capacité.

   </details>

2. Donne les multiplicités de « une société a exactement un PDG, et une personne peut être PDG de plusieurs sociétés ».
   <details><summary>Solution</summary>

   Du côté personne `1`, du côté société `*`. Le rôle de la personne est `PDG`.

   </details>
