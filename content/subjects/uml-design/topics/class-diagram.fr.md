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

<figure class="fig">
<svg viewBox="0 0 340 215" role="img" aria-label="La classe Personne en UML">
<rect class="f-a" x="30" y="2" width="280" height="176" rx="4"/>
<text class="f-b" x="170" y="27.6">Personne</text>
<path class="f-tree" d="M30,42 H310"/>
<text class="f-c f-l" x="42" y="68.2">- nom : String</text>
<text class="f-c f-l" x="42" y="94.2">- dateNaissance : Date</text>
<text class="f-c f-l" x="42" y="120.2">/ age : int</text>
<path class="f-tree" d="M30,136 H310"/>
<text class="f-c f-l" x="42" y="162.2">+ getNom() : String</text>
<text class="f-c f-b f-l" x="34" y="207.2">-</text>
<text class="f-s f-l" x="50" y="206.9">privé</text>
<text class="f-c f-b f-l" x="132" y="207.2">+</text>
<text class="f-s f-l" x="148" y="206.9">public</text>
<text class="f-c f-b f-l" x="230" y="207.2">/</text>
<text class="f-s f-l" x="246" y="206.9">dérivé</text>
</svg>
</figure>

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

<figure class="fig">
<svg viewBox="0 0 340 170" role="img" aria-label="Deux associations avec leurs multiplicités">
<rect class="f-a" x="4" y="2" width="112" height="44" rx="4"/>
<text class="f-b" x="60" y="29.6">Personne</text>
<rect class="f-a" x="224" y="2" width="112" height="44" rx="4"/>
<text class="f-b" x="280" y="29.6">Voiture</text>
<path class="f-line" d="M116,24.0 H224"/>
<path class="f-line" d="M212,17.0 L223,24.0 L212,31.0"/>
<text class="f-c f-b f-l" x="124" y="17.2">1</text>
<text class="f-c f-b f-e" x="214" y="17.2">*</text>
<text class="f-s" x="170" y="43.9">possède</text>
<text class="f-xs" x="170" y="70.5">1 personne, plusieurs voitures</text>
<rect class="f-a" x="4" y="94" width="112" height="44" rx="4"/>
<text class="f-b" x="60" y="121.6">Etudiant</text>
<rect class="f-a" x="224" y="94" width="112" height="44" rx="4"/>
<text class="f-b" x="280" y="121.6">Cours</text>
<path class="f-line" d="M116,116.0 H224"/>
<text class="f-c f-b f-l" x="124" y="109.2">*</text>
<text class="f-c f-b f-e" x="214" y="109.2">*</text>
<text class="f-s" x="170" y="135.9">s'inscrit</text>
<text class="f-xs" x="170" y="162.6">plusieurs étudiants, plusieurs cours</text>
</svg>
</figure>

### Agrégation et composition

- **Agrégation** (losange vide) : « contient », les parties peuvent exister seules et être partagées. Un répertoire contient des fichiers.
- **Composition** (losange plein) : une agrégation plus forte. Une partie appartient à **un seul** composite et est détruite avec lui. Une pièce contient des murs.

### Généralisation

Une sous-classe **hérite** des attributs et opérations de sa super-classe et peut ajouter les siens.

<figure class="fig">
<svg viewBox="0 0 340 188" role="img" aria-label="Voiture, Bateau et Avion héritent de Transport">
<rect class="f-a" x="105" y="2" width="130" height="44" rx="4"/>
<text class="f-b" x="170" y="29.6">Transport</text>
<path class="f-hol" d="M170,47 L180,64 L160,64 Z"/>
<path class="f-line" d="M170,64 V86 M57,86 H283 M57,86 V108 M170,86 V108 M283,86 V108"/>
<rect class="f-box" x="7" y="108" width="100" height="44" rx="4"/>
<text class="f-b" x="57" y="135.6">Voiture</text>
<rect class="f-box" x="120" y="108" width="100" height="44" rx="4"/>
<text class="f-b" x="170" y="135.6">Bateau</text>
<rect class="f-box" x="233" y="108" width="100" height="44" rx="4"/>
<text class="f-b" x="283" y="135.6">Avion</text>
<text class="f-xs" x="170" y="180.6">le triangle vide pointe vers la classe mère</text>
</svg>
</figure>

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

### D'un texte à un diagramme de classes

À l'examen, on te donne un court texte et on te demande le diagramme de classes. Tu transformes les mots en éléments du diagramme avec une méthode fixe.

| Dans le texte | Dans le diagramme |
| --- | --- |
| Un nom avec ses propres données (client, vol, stand) | une classe |
| Une valeur simple (nom, date, prix, surface) | un attribut |
| Un verbe qui relie deux noms (loue, possède, travaille sur) | une association |
| « composé de », « contient » | agrégation ou composition |
| « est un », « il existe deux types de » | généralisation |
| « on peut calculer », « on peut ouvrir » | une opération |

Reste dans le texte. L'examen 2026 le dit clairement : donne seulement les classes, associations, attributs, multiplicités, opérations et contraintes que l'énoncé cite.

### Lire une multiplicité dans une phrase

Chaque phrase donne une extrémité d'une association. Place-toi sur un objet et compte les objets de l'autre classe.

| Phrase | Multiplicité à l'autre bout |
| --- | --- |
| « exactement un », « appartient à un seul » | `1` |
| « peut ne pas avoir ... et au plus un » | `0..1` |
| « plusieurs », « zéro ou plus » | `*` (comme `0..*`) |
| « au moins un », « composé de plusieurs » | `1..*` |
| « 8 avants » | `8` |

Prends « un employé peut ne pas avoir de bureau et au plus il en a 1 ». Depuis un employé, tu vois `0..1` bureau, donc `0..1` va à côté de `Bureau`. Depuis un bureau, tu vois `0..*` employés, donc `0..*` va à côté de `Employe`.

<details><summary>Vérifie-toi : « un vol a un aéroport de départ ». Quelle multiplicité, et de quel côté ?</summary>

`1`, écrit à côté de `Aeroport`. Depuis un vol, tu vois exactement un aéroport de départ. Du côté `Vol`, écris `*`, car beaucoup de vols partent du même aéroport.

</details>

### Classe-association ou classe ordinaire

Utilise une **classe-association** quand les données appartiennent au lien entre deux objets, et pas à l'un des deux. Une note appartient à un étudiant et à une matière ensemble.

Une classe-association n'autorise qu'**un seul lien par couple** d'objets. Une personne a au plus un emploi dans une entreprise donnée, donc `Emploi` peut être une classe-association entre `Personne` et `Entreprise`.

Quand le même couple peut être relié plusieurs fois, utilise une **classe ordinaire** avec deux associations. Un client peut louer la même voiture plusieurs fois, donc `Location` est une classe normale reliée à `Client` et à `Voiture`.

```mermaid
classDiagram
  class Emploi {
    poste
    salaire
    dateDebut
    dateFin
  }
  Personne "0..*" -- "0..*" Entreprise : employe / employeur
  Emploi .. Personne
  Emploi .. Entreprise
```

<p class="caption">En UML, le trait pointillé d'une classe-association touche le milieu de l'association. Mermaid ne sait pas le dessiner, donc ici il touche les deux classes.</p>

On te demande le même modèle « sans classe-association » ? Fais de `Emploi` une classe ordinaire avec `Personne "1" -- "0..*" Emploi` et `Entreprise "1" -- "0..*" Emploi`. Ajoute ensuite la contrainte `{unique (personne, entreprise)}` pour garder un emploi par couple.

### Associations réflexives et rôles

Une association **réflexive** relie une classe à elle-même. Un pays a une frontière avec d'autres pays, et un employé dirige d'autres employés.

Les deux bouts sont la même classe, donc donne un nom de **rôle** à chaque bout : `chef` et `subordonne`. Écris la multiplicité de chaque côté comme d'habitude.

### Association ternaire ou binaires

Une association **ternaire** (n-aire) relie trois classes à la fois. On la dessine avec un losange relié aux trois classes. Utilise-la quand un fait a besoin des trois : « l'entreprise E a affecté l'employé X au projet P ».

La découper en associations binaires fait perdre de l'information. « E emploie X », « E conduit P » et « X travaille sur P » ne disent plus quelle entreprise a fait l'affectation. À l'examen, écris cette phrase quand on te demande les deux versions.

### Les contraintes demandées à l'examen

Une **contrainte** est une règle entre accolades, écrite à côté de l'élément qu'elle limite.

| Contrainte | Où | Sens |
| --- | --- | --- |
| `{ordered}` | bout d'association | les objets liés sont dans un ordre (escales, œuvres d'un écrivain) |
| `{xor}` | entre deux associations | un objet participe à une seule des deux (locataire ou propriétaire) |
| `{overlapping}` | généralisation | un objet peut être dans plusieurs sous-classes (véhicule amphibie) |
| `{disjoint}` | généralisation | une seule sous-classe au plus (par défaut) |
| `{complete}` | généralisation | il n'existe pas d'autre sous-classe |
| `{unique (a, b)}` | classe | un seul objet par couple (a, b) |

### Les attributs communs montent

Quand deux classes partagent des attributs, déplace la partie commune dans une classe mère. Dans le DS 2026, `Collaborateur` et `Gestionnaire` avaient tous les deux un identifiant, un nom, un email et un mot de passe. Ils vont dans une classe abstraite `Utilisateur`, et chaque fille garde seulement ses propres attributs.

Une classe peut avoir deux mères. C'est l'**héritage multiple**. Un véhicule amphibie est à la fois un véhicule terrestre et un véhicule marin, donc il hérite des deux.

```mermaid
classDiagram
  Vehicule <|-- VehiculeTerrestre
  Vehicule <|-- VehiculeMarin
  VehiculeTerrestre <|-- Amphibie
  VehiculeMarin <|-- Amphibie
```

<p class="caption">Deux triangles au-dessus de Amphibie : il hérite des deux mères. Ajoute {overlapping} au premier niveau.</p>

<details><summary>Vérifie-toi : « un individu est locataire ou propriétaire de son appartement ». Comment le dessiner ?</summary>

Deux associations entre `Individu` et `Appartement`, rôles `locataire` et `proprietaire`, reliées par un trait pointillé marqué `{xor}`. La personne participe à une seule des deux.

</details>

### Du diagramme de classes au schéma relationnel

Certaines questions demandent aussi le **schéma relationnel** : les tables de la base de données. Quatre règles couvrent l'examen.

1. Chaque classe devient une table. Son identifiant est la clé primaire (soulignée).
2. Un-à-plusieurs : mets la clé du côté « un » comme clé étrangère (`#`) dans le côté « plusieurs ».
3. Plusieurs-à-plusieurs : crée une nouvelle table dont la clé primaire est le couple de clés étrangères. Une classe-association ajoute ses attributs à cette table.
4. Héritage : une table par classe. La clé de la fille est à la fois clé primaire et clé étrangère vers la mère.

Exemple : `Reparation "*" -- "1" Mecanicien` et `Mecanicien "*" -- "*" Competence` donnent `Mecanicien(idMec, nom)`, `Reparation(idRep, #idMec)`, `Competence(idComp, libelle)` et `Posseder(#idMec, #idComp)`.

### Exemple résolu : une boutique en ligne

**Énoncé.** Un client passe des commandes. Une commande a une date et un statut, et elle contient plusieurs produits, chacun avec une quantité. Un produit a une référence, un nom et un prix, et appartient à une catégorie. Les clients sont particuliers ou professionnels ; un client professionnel a un matricule fiscal. Donne le diagramme de classes, puis le schéma relationnel.

**Étape 1 : trouver les classes.** Les noms avec leurs propres données : `Client`, `Commande`, `Produit`, `Categorie`. « Particuliers ou professionnels » donne deux sous-classes : `Particulier` et `Professionnel`.

**Étape 2 : trouver les attributs.** `Commande(date, statut)`, `Produit(reference, nom, prix)`, `Categorie(libelle)`, `Professionnel(matriculeFiscal)`. Les données communes des clients (nom, email) montent dans `Client`, qui est abstraite.

**Étape 3 : trouver les associations.** Un client passe zéro ou plusieurs commandes, et une commande a un seul client. Un produit appartient à une catégorie, et une catégorie a plusieurs produits.

**Étape 4 : placer la quantité.** La quantité appartient au couple (commande, produit), et chaque produit apparaît une fois par commande. Elle va donc dans la classe-association `LigneCommande`.

```mermaid
classDiagram
  class Client {
    <<abstract>>
    nom
    email
  }
  class Professionnel {
    matriculeFiscal
  }
  class Commande {
    date
    statut
  }
  class Produit {
    reference
    nom
    prix
  }
  class LigneCommande {
    quantite
  }
  Client <|-- Particulier
  Client <|-- Professionnel
  Client "1" -- "0..*" Commande : passe
  Commande "0..*" -- "1..*" Produit : contient
  LigneCommande .. Commande
  LigneCommande .. Produit
  Produit "0..*" -- "1" Categorie : appartient a
```

<p class="caption">Une commande contient 1..* produits : une commande vide n'est pas une commande.</p>

**Étape 5 : le schéma relationnel.**

- `Client(idClient, nom, email)`
- `Particulier(#idClient)` et `Professionnel(#idClient, matriculeFiscal)`
- `Categorie(idCat, libelle)`
- `Produit(reference, nom, prix, #idCat)`
- `Commande(idCommande, date, statut, #idClient)`
- `LigneCommande(#idCommande, #reference, quantite)`, clé primaire le couple

**Vérifie le résultat.** Chaque nom du texte est une classe ou un attribut. Chaque verbe est une association avec ses deux multiplicités. Le lien plusieurs-à-plusieurs est devenu sa propre table, et la quantité s'y trouve.

### Erreurs fréquentes

- **Mettre la quantité dans `Commande` ou dans `Produit`.** Elle appartient au couple, donc elle va dans une classe-association ou une classe de liaison ordinaire.
- **Utiliser une classe-association quand le même couple se répète.** Un client qui loue deux fois la même voiture demande une classe ordinaire `Location`.
- **Écrire la multiplicité du mauvais côté.** Le nombre à côté de la classe B répond à « combien de B pour un A ? ».
- **Utiliser la composition quand les parties vivent seules.** Un stand loué par une librairie existe sans elle, donc ce lien est une simple association.
- **Répéter les attributs de la mère dans la fille.** La sous-classe les hérite. Écris-les une fois, dans la mère.
- **Ajouter des classes que le texte ne cite pas.** Modélise l'énoncé, pas ton idée du système.
- **Écrire un objet lié comme un attribut.** « Le client de la commande » ou « l'avion du vol » est une association, pas un attribut. Les corrections du TD de classes du prof le dessinent toujours comme un trait.
- **Mettre une chaîne pour une liste fixe de valeurs.** Le sexe, ou un rôle « pilote ou agent de bord », devient une classe `<<enumeration>>` avec ses valeurs, utilisée comme type de l'attribut.

### En une phrase

Les noms deviennent des classes, les valeurs des attributs, les verbes des associations avec une multiplicité à chaque bout, et les données d'un lien vont dans une classe-association.

## Learn (beginner)

### Ce que tu sauras faire

- Lire une boîte de classe et ses signes de visibilité.
- Écrire la bonne multiplicité à chaque bout d'une association.
- Choisir entre association, agrégation, composition et héritage.
- Dessiner un diagramme de classes à partir d'un court texte d'examen, avec une classe-association si besoin.
- Transformer un diagramme de classes en schéma relationnel.

### Étape 1 : une classe est un plan

Une **classe** est un plan pour des choses semblables. `Etudiant` est une classe. Amira et Karim sont deux **objets** de cette classe, qu'on appelle aussi des **instances**.

Une classe se dessine comme une boîte en trois parties. En haut : le nom. Au milieu : les **attributs**, les données que garde chaque objet. En bas : les **opérations**, ce que chaque objet sait faire.

```mermaid
classDiagram
  class Etudiant {
    -nom : String
    -dateNaissance : Date
    +inscrire(cours)
  }
```

Ligne par ligne : la boîte s'appelle `Etudiant`. Chaque étudiant garde un nom et une date de naissance. Chaque étudiant peut s'`inscrire` à un cours. Le `-` veut dire que seule la classe voit l'attribut ; le `+` veut dire que tout le monde peut appeler l'opération.

<details><summary>Essaie : dans « un stand est qualifié par son emplacement et sa surface », « Tunis » est-il une classe ou un attribut ?</summary>

Ni l'un ni l'autre : il n'y a pas de « Tunis » dans le texte. La classe est `Stand`, et `emplacement` et `surface` sont des attributs. Une valeur comme « Tunis » serait le contenu d'un attribut pour un objet.

</details>

### Étape 2 : une association est un lien durable

Une **association** est un trait entre deux classes. Elle dit que leurs objets se connaissent pendant un moment, comme un client et ses commandes. Écris le verbe sur le trait : `passe`.

À chaque bout, tu écris une **multiplicité** : combien d'objets de cette classe sont liés à un objet de l'autre classe.

| Écrit | Se lit |
| --- | --- |
| `1` | exactement un |
| `0..1` | aucun ou un |
| `*` | n'importe quel nombre, zéro compris |
| `1..*` | au moins un |

```mermaid
classDiagram
  Client "1" -- "0..*" Commande : passe
```

Ligne par ligne : place-toi sur un client et regarde à droite. Tu vois zéro ou plusieurs commandes, donc `0..*` est à côté de `Commande`. Place-toi sur une commande et regarde à gauche. Tu vois exactement un client, donc `1` est à côté de `Client`.

<details><summary>Essaie : « une voiture a un propriétaire, une personne peut posséder plusieurs voitures ». Où va chaque nombre ?</summary>

`1` à côté de `Personne`, `*` à côté de `Voiture`. Depuis une voiture, tu vois une personne. Depuis une personne, tu vois plusieurs voitures. Le nombre est toujours à côté de la classe qu'on compte.

</details>

### Étape 3 : des données qui appartiennent à un lien

Certaines données n'appartiennent à aucune des deux classes seule. La note d'un étudiant est pour une matière. Mets-la dans Etudiant, et tu ne sais pas quelle matière. Mets-la dans Matiere, et tu ne sais pas quel étudiant.

La note appartient au couple. On dessine une **classe-association** : une classe reliée à l'association par un trait pointillé.

```mermaid
classDiagram
  class Note {
    valeur
  }
  Etudiant "0..*" -- "1..*" Matiere : suit
  Note .. Etudiant
  Note .. Matiere
```

Ligne par ligne : les étudiants suivent des matières, plusieurs à plusieurs. `Note` est accrochée à ce lien et garde la valeur. Il y a une note par couple (étudiant, matière).

<details><summary>Essaie : un adhérent emprunte le même livre plusieurs fois au fil des années. `Pret` peut-il être une classe-association ?</summary>

Non. Une classe-association n'autorise qu'un lien par couple. Ici le même couple (adhérent, livre) se répète, donc `Pret` doit être une classe ordinaire reliée à `Adherent` et à `Livre`.

</details>

### Étape 4 : « composé de » : agrégation et composition

Quand une classe est faite d'autres classes, le trait reçoit un **losange** du côté du tout.

- **Agrégation**, losange vide : les parties peuvent exister seules ou être partagées. Une équipe et ses joueurs.
- **Composition**, losange plein : chaque partie appartient à un seul tout et meurt avec lui. Une foire du livre et ses stands.

```mermaid
classDiagram
  FoireLivre "1" *-- "1..*" Stand
  Bibliotheque "1" o-- "0..*" Livre
```

Ligne par ligne : la foire est composée d'au moins un stand, et les stands disparaissent avec la foire. La bibliothèque contient des livres, mais un livre existe encore si la bibliothèque ferme.

<details><summary>Essaie : un cercle et son point centre. Agrégation ou composition ?</summary>

Composition. Le centre appartient à un seul cercle, et il n'a pas de sens sans ce cercle.

</details>

### Étape 5 : « est un » : l'héritage

Quand le texte dit « il existe deux types de », utilise l'**héritage** (généralisation). La mère garde ce qui est commun. Chaque fille ajoute ses propres données. Le triangle vide pointe vers la mère.

```mermaid
classDiagram
  class Joueur {
    <<abstract>>
    nom
  }
  Joueur <|-- Avant
  Joueur <|-- Arriere
```

Ligne par ligne : chaque joueur a un nom. Un avant est un joueur, un arrière aussi. `Joueur` est **abstraite** : aucun joueur n'est « juste un joueur », chacun est un avant ou un arrière.

<details><summary>Essaie : un collaborateur a un identifiant, un nom et un bureau ; un gestionnaire a un identifiant, un nom et un niveau d'accès. Que dessines-tu ?</summary>

Une mère abstraite `Utilisateur(identifiant, nom)`, et deux filles : `Collaborateur(bureau)` et `Gestionnaire(niveauAcces)`. Écrire identifiant et nom dans chaque fille, c'est l'erreur à éviter.

</details>

### Étape 6 : des classes aux tables

Le **schéma relationnel** liste les tables de la base de données. Une **clé primaire** identifie une ligne et se souligne. Une **clé étrangère** pointe vers une autre table et se marque `#`.

1. Chaque classe donne une table.
2. Un-à-plusieurs : le côté « plusieurs » reçoit la clé étrangère.
3. Plusieurs-à-plusieurs : une nouvelle table dont la clé est les deux clés étrangères.

Pour `Client "1" -- "0..*" Commande` : `Client(idClient, nom)` et `Commande(idCommande, date, #idClient)`. Plusieurs commandes pointent vers un client, donc la clé va dans `Commande`.

<details><summary>Essaie : quelles tables pour « un mécanicien a plusieurs compétences, une compétence est détenue par plusieurs mécaniciens » ?</summary>

`Mecanicien(idMec, nom)`, `Competence(idComp, libelle)` et `Posseder(#idMec, #idComp)`. Le lien est plusieurs-à-plusieurs, donc il reçoit sa propre table, avec le couple comme clé.

</details>

### Méthode pour l'examen : diagramme de classes à partir d'un texte

1. Souligne les noms. Ceux qui ont leurs propres données deviennent des classes.
2. Entoure les valeurs simples. Elles deviennent des attributs de la classe qu'elles décrivent.
3. Pour chaque verbe entre deux noms, dessine une association et nomme-la.
4. Pour chaque association, lis les deux phrases et écris les deux multiplicités.
5. Des données sur un couple ? Classe-association si le couple est unique, classe ordinaire s'il se répète.
6. « Types de » donne l'héritage ; monte les attributs communs. « Composé de » donne un losange.
7. Ajoute les opérations que le texte cite, et les contraintes comme `{ordered}` ou `{xor}`.
8. Vérifie : rien ne manque du texte, rien n'est ajouté que le texte ne dit pas.

### Méthode pour l'examen : avec et sans classe-association

1. Avec : dessine l'association plusieurs-à-plusieurs et accroche la classe par un trait pointillé.
2. Sans : rends la même classe ordinaire, avec `1` à côté de chaque ancienne classe et `0..*` à côté de la nouvelle.
3. Si un seul lien par couple est permis, ajoute `{unique (a, b)}` à la nouvelle classe.

### Méthode pour l'examen : schéma relationnel

1. Une table par classe, clé soulignée.
2. Un-à-plusieurs : clé étrangère du côté plusieurs.
3. Plusieurs-à-plusieurs ou classe-association : nouvelle table, clé = couple de clés étrangères, plus les attributs du lien.
4. Héritage : une table par classe, clé de la fille = clé de la mère, marquée `#`.

### Exercice type examen, résolu lentement

**Texte.** Une école de musique a des professeurs et des élèves, qui ont tous un nom et un téléphone. Un professeur a une spécialité. Un élève a un niveau. Un cours est donné par un professeur, un jour et à une heure, pour un instrument. Un élève s'inscrit à plusieurs cours ; on garde la date d'inscription. Un instrument a un nom. Donne le diagramme de classes et le schéma relationnel.

**Décision 1 : les classes.** Les noms avec des données : `Professeur`, `Eleve`, `Cours`, `Instrument`. « Des professeurs et des élèves, qui ont tous un nom et un téléphone » demande une mère commune : `Personne`, abstraite.

**Décision 2 : les attributs.** `Personne(nom, telephone)`, `Professeur(specialite)`, `Eleve(niveau)`, `Cours(jour, heure)`, `Instrument(nom)`.

**Décision 3 : associations et multiplicités.** Un cours est donné par un professeur ; un professeur donne zéro ou plusieurs cours. Un cours est pour un instrument ; un instrument a zéro ou plusieurs cours. Un élève s'inscrit à plusieurs cours ; un cours a plusieurs élèves.

**Décision 4 : la date d'inscription.** Elle appartient au couple (élève, cours). Un élève s'inscrit une seule fois à un cours donné, donc `Inscription` est une classe-association.

```mermaid
classDiagram
  class Personne {
    <<abstract>>
    nom
    telephone
  }
  class Professeur {
    specialite
  }
  class Eleve {
    niveau
  }
  class Cours {
    jour
    heure
  }
  class Instrument {
    nom
  }
  class Inscription {
    date
  }
  Personne <|-- Professeur
  Personne <|-- Eleve
  Professeur "1" -- "0..*" Cours : donne
  Cours "0..*" -- "1" Instrument : pour
  Eleve "0..*" -- "1..*" Cours : s inscrit a
  Inscription .. Eleve
  Inscription .. Cours
```

<p class="caption">Lis chaque nombre comme « combien de cette classe pour un objet à l'autre bout ».</p>

**Décision 5 : les tables.**

- `Personne(idPers, nom, telephone)`
- `Professeur(#idPers, specialite)` et `Eleve(#idPers, niveau)`
- `Instrument(idInst, nom)`
- `Cours(idCours, jour, heure, #idProf, #idInst)` : un professeur et un instrument par cours, donc les clés vont ici
- `Inscription(#idEleve, #idCours, date)` : le lien plusieurs-à-plusieurs, avec le couple comme clé

**Vérifie.** Chaque phrase du texte apparaît une fois dans le diagramme. Aucune classe n'est inventée. La date d'inscription est sur le lien, pas dans `Eleve`.

### À retenir

- La multiplicité à côté de la classe B répond à « combien de B pour un A ? ».
- Les données d'un lien vont dans une classe-association, seulement si chaque couple est lié une fois.
- « Est un » donne un triangle vide vers la mère ; les attributs communs montent.
- Losange plein : la partie meurt avec le tout. Losange vide : elle survit.
- Un lien plusieurs-à-plusieurs devient sa propre table, avec le couple comme clé.
- Modélise seulement ce que dit le texte.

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

Q: Quand les données d'un lien ne peuvent-elles PAS aller dans une classe-association ?
A: Quand le même couple d'objets peut être lié plusieurs fois (un client qui loue deux fois la même voiture). Utilise une classe ordinaire avec deux associations.

Q: Dans une association un-à-plusieurs, où va la clé étrangère ?
A: Dans la table du côté « plusieurs ».

Q: Comment une association plusieurs-à-plusieurs devient-elle des tables ?
A: Une nouvelle table dont la clé primaire est le couple de clés étrangères, plus les attributs du lien.

Q: Que veut dire `{xor}` entre deux associations ?
A: Un objet participe à une seule des deux (locataire ou propriétaire).

Q: Que garde une association ternaire que trois binaires perdent ?
A: Quels trois objets vont ensemble dans un même fait, par exemple quelle entreprise a affecté quel employé à quel projet.

Q: Qu'est-ce qu'une association réflexive ?
A: Une association d'une classe vers elle-même, avec un nom de rôle à chaque bout (chef, subordonné).

Q: Comment transformer un arbre d'héritage en tables ?
A: Une table par classe ; la clé primaire de la fille est aussi une clé étrangère vers la mère.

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

3. Un hôtel a des chambres (numéro, prix). Un client (nom, téléphone) réserve une chambre d'une date à une autre. Un client peut réserver la même chambre plus tard. Donne le diagramme de classes et le schéma relationnel.
   <details><summary>Solution</summary>

   Le même couple (client, chambre) peut se répéter, donc `Reservation(dateDebut, dateFin)` est une classe ordinaire, pas une classe-association. `Client "1" -- "0..*" Reservation` et `Chambre "1" -- "0..*" Reservation` ; `Hotel "1" *-- "1..*" Chambre`.

   Tables : `Hotel(idHotel, nom)`, `Chambre(numero, prix, #idHotel)`, `Client(idClient, nom, telephone)`, `Reservation(idResa, dateDebut, dateFin, #idClient, #numero)`.

   </details>

4. Un article a un titre et est écrit par un ou plusieurs auteurs, cités dans un ordre fixe. Un auteur a un nom et écrit plusieurs articles. Donne le diagramme de classes.
   <details><summary>Solution</summary>

   `Auteur "1..*" -- "0..*" Article : ecrit`, avec `{ordered}` du côté `Auteur`, car les auteurs d'un article viennent dans un ordre fixe. `Article(titre)`, `Auteur(nom)`. L'ordre peut aussi être un attribut `rang` d'une classe-association `Redaction`.

   </details>
