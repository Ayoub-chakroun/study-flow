---
id: uml-2026-exam
subject: uml-design
type: past-exam
kind: exam
year: 2026
session: January
duration_min: 90
lang: fr
source: ISIMM L2 Info, exam of 07/01/2026 (read from a scan, solutions written for this app)
---

## Terms

cercle :: circle
centre :: centre
rayon :: radius
surface :: area
périmètre :: perimeter
translater :: to translate (move)
foire du livre :: book fair
maison d'édition :: publishing house
librairie :: bookshop
louer un stand :: to rent a stand
emplacement :: location
avant, demi, arrière :: forward, half-back, back (rugby positions)
réparation :: repair
mécanicien :: mechanic
compétence :: skill
schéma relationnel :: relational schema
clé primaire / étrangère :: primary / foreign key
affecter :: to assign
date de début / de fin :: start / end date
frontière :: border
véhicule amphibie :: amphibious vehicle
salaire :: salary
poste :: position, job
employeur :: employer
classe d'association :: association class
congé annuel :: annual leave
arrêt de travail :: sick leave
démission :: resignation
retraite :: retirement
décès :: death
incapacité de travail :: inability to work
couloir :: swimlane
développeur, testeur :: developer, tester
édition de liens :: linking
tests unitaires :: unit tests
couteau, boîte de thon, pain, olive, œuf :: knife, tuna can, bread, olive, egg

### Exercice 1 : Diagramme de classes et objets
topics: [class-diagram]

Donner un diagramme de classes pour chaque énoncé, en se limitant aux informations de l'énoncé : classes, associations, propriétés, multiplicité, opérations, contraintes. Le diagramme d'objets ou le schéma relationnel ne sont demandés que lorsque la question les nomme.

**Question 1** : Un cercle a un centre, qui est un point, et un rayon. Un point est caractérisé par ses coordonnées. On construit un cercle à partir de son centre et de son rayon. Il est possible de calculer sa surface et son périmètre, ou encore de le translater. Pour translater un cercle, il faut translater son centre.

**Question 2** : La foire du livre est composée de plusieurs stands. Chaque maison d'édition ou librairie loue un stand. Un stand est qualifié par son emplacement et sa surface.

**Question 3** : Un joueur de rugby est un avant, un demi ou un arrière. Une équipe de rugby est composée de 8 avants, 2 demis et 5 arrières.

**Question 4** : Un client demande une réparation. Une réparation est effectuée par un mécanicien. Elle nécessite des compétences. Un mécanicien possède des compétences. (a) Proposer le diagramme de classes. (b) Proposer le schéma relationnel (relations, clés primaires, clés étrangères).

**Question 5** : Chaque entreprise affecte des employés à des projets. L'employé est affecté à un projet par l'entreprise entre une date de début et une date de fin. Plusieurs employés de la même entreprise ou d'entreprises différentes travaillent sur le même projet. Plusieurs projets sont conduits. (a) Modélisation avec une association de dimension 3. (b) Modélisation avec des associations binaires.

**Question 6** : Nous voulons modéliser les pays et leurs frontières (carte de la Palestine sous mandat britannique : Syrie, Irak, Arabie saoudite, Égypte, la Transjordanie étant exclue du mandat en 1922). (a) Donner le diagramme d'objets dans le cas de la Palestine avant 1922. (b) Donner le diagramme de classes.

**Question 7** : Un véhicule amphibie est conçu pour fonctionner à la fois sur terre et dans l'eau. La figure montre des ensembles : Véhicules contient Véhicules marins (avec Bateaux) et Véhicules terrestres (avec Voitures), et les véhicules amphibies sont à l'intersection des deux. (c) Proposer le diagramme de classes de la figure. (d) Proposer le schéma relationnel.

**Question 8** : Une personne occupe un poste dans une entreprise avec un salaire, une date de début et une date de fin. Dans ce cas, cette personne est un employé et l'entreprise est son employeur. L'entreprise a plusieurs employés et la personne peut travailler dans plusieurs entreprises, mais ne peut pas avoir plus d'un poste ou d'un emploi. (a) Modélisation avec une classe d'association. (b) Modélisation sans classe d'association.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

**Q1.** A circle is built from a centre (a `Point`) and a radius. The centre is part of the circle, so it is a composition, or at least a plain association with multiplicity 1.

```mermaid
classDiagram
  class Point {
    -x : float
    -y : float
    +translater(dx, dy)
  }
  class Cercle {
    -rayon : float
    +Cercle(centre, rayon)
    +surface() float
    +perimetre() float
    +translater(dx, dy)
  }
  Cercle "1" *-- "1" Point : centre
```

`Cercle.translater(dx, dy)` simply calls `centre.translater(dx, dy)`. That is why `Point` needs the same operation.

**Q2.** The fair is made of stands (composition: no fair, no stands). Publishers and bookshops are both exhibitors, so we generalize them. Each exhibitor rents one stand.

```mermaid
classDiagram
  class FoireLivre
  class Stand {
    emplacement
    surface
  }
  class Exposant
  class MaisonEdition
  class Librairie
  FoireLivre "1" *-- "1..*" Stand
  Exposant "1" -- "1" Stand : loue
  Exposant <|-- MaisonEdition
  Exposant <|-- Librairie
```

**Q3.** `Joueur` is abstract, with three subclasses. The team is composed of players with fixed multiplicities per subclass.

```mermaid
classDiagram
  class Joueur {
    <<abstract>>
  }
  class Equipe
  Joueur <|-- Avant
  Joueur <|-- Demi
  Joueur <|-- Arriere
  Equipe "1" *-- "8" Avant
  Equipe "1" *-- "2" Demi
  Equipe "1" *-- "5" Arriere
```

Add the constraint `{8 + 2 + 5 = 15 players}` as a note if you want to be explicit.

**Q4 (a).** Class diagram. The two many-to-many links (repair needs skills, mechanic has skills) are plain associations.

```mermaid
classDiagram
  Client "1" -- "0..*" Reparation : demande
  Reparation "0..*" -- "1" Mecanicien : effectuee par
  Reparation "0..*" -- "1..*" Competence : necessite
  Mecanicien "0..*" -- "1..*" Competence : possede
```

**Q4 (b).** Rule: one table per class, and one extra table for each many-to-many association. The foreign key of a one-to-many goes on the "many" side.

- `Client(idClient, nom)`
- `Mecanicien(idMec, nom)`
- `Competence(idComp, libelle)`
- `Reparation(idRep, #idClient, #idMec)`
- `Necessiter(#idRep, #idComp)`, primary key is the pair
- `Posseder(#idMec, #idComp)`, primary key is the pair

**Q5 (a).** The ternary association `Affectation` links an `Entreprise`, an `Employe` and a `Projet`, and carries the attributes `dateDebut` and `dateFin`. In UML it is drawn as one diamond joined to the three classes. Mermaid has no diamond, so here it is drawn as a class tied to the three, which means the same.

```mermaid
classDiagram
  class Affectation {
    dateDebut
    dateFin
  }
  Entreprise "1" -- "0..*" Affectation
  Employe "1" -- "0..*" Affectation
  Projet "1" -- "0..*" Affectation
```

**Q5 (b).** With binary associations only, we keep what is separately true: a company employs employees, a company conducts projects, and an employee works on a project (the dates belong to that last link, so it is an association class).

```mermaid
classDiagram
  class Affectation {
    dateDebut
    dateFin
  }
  Entreprise "1" -- "0..*" Employe : emploie
  Entreprise "1" -- "0..*" Projet : conduit
  Employe "0..*" -- "0..*" Projet : travaille sur
  Affectation .. Employe
  Affectation .. Projet
```

The binary version loses information: it no longer says which company assigned an employee to which project. The ternary version keeps it.

**Q6 (a).** Object diagram: before 1922 Palestine includes Transjordan, so Palestine touches Syria, Iraq, Saudi Arabia and Egypt. Each border is an object (a link with its own identity).

```mermaid
flowchart LR
  P["palestine : Pays"] --- F1["f1 : Frontiere"] --- S["syrie : Pays"]
  P --- F2["f2 : Frontiere"] --- I["irak : Pays"]
  P --- F3["f3 : Frontiere"] --- A["arabieSaoudite : Pays"]
  P --- F4["f4 : Frontiere"] --- E["egypte : Pays"]
```

**Q6 (b).** A country is related to other countries, so the association is reflexive. A border has its own data (length, date), so it is an association class.

```mermaid
classDiagram
  class Pays {
    nom
  }
  class Frontiere {
    longueur
    dateTrace
  }
  Pays "0..*" -- "0..*" Pays : voisin de
  Frontiere .. Pays
```

**Q7 (c).** `Amphibie` is both a marine and a land vehicle, so it uses multiple inheritance. The two subsets overlap, which we can note as `{overlapping}`.

```mermaid
classDiagram
  Vehicule <|-- VehiculeMarin
  Vehicule <|-- VehiculeTerrestre
  VehiculeMarin <|-- Bateau
  VehiculeTerrestre <|-- Voiture
  VehiculeMarin <|-- VehiculeAmphibie
  VehiculeTerrestre <|-- VehiculeAmphibie
```

**Q7 (d).** For an inheritance tree, the simplest rule is one table per class, where each subclass table has the parent's key as both primary key and foreign key.

- `Vehicule(idV, ...)`
- `VehiculeMarin(#idV, ...)`
- `VehiculeTerrestre(#idV, ...)`
- `Bateau(#idV, ...)`
- `Voiture(#idV, ...)`
- `VehiculeAmphibie(#idV)`, with `idV` also a foreign key to both `VehiculeMarin` and `VehiculeTerrestre`

**Q8 (a).** The link between `Personne` and `Entreprise` carries data (salary, dates), so it is an association class `Emploi`. A person may work in several companies, and a company has several employees.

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

The role names are `employé` on the person side and `employeur` on the company side.

**Q8 (b).** Without an association class, `Emploi` becomes a normal class with two one-to-many associations. A person has at most one position per company, so `(personne, entreprise)` must be unique, which we write as a constraint.

```mermaid
classDiagram
  class Emploi {
    poste
    salaire
    dateDebut
    dateFin
  }
  Personne "1" -- "0..*" Emploi
  Entreprise "1" -- "0..*" Emploi
```

Constraint: `{unique (personne, entreprise)}`.

</details>

### Exercice 2 : Diagramme d'états-transitions
topics: [state-activity-diagrams]

Représenter le diagramme d'états-transitions d'un objet personnel suivant les événements de gestion depuis le recrutement. Après le recrutement, une personne est en activité dès sa prise de fonction. Au cours de sa carrière, on retient seulement les événements congé de maladie et prise de congé annuel. En cas de maladie, elle est en situation d'arrêt de travail. En cas de congé, elle est en situation de congé. On retient quatre situations de fin de carrière : la démission, la retraite, le décès et l'incapacité de travail. La fin de carrière peut avoir lieu alors que la personne est active, en congé ou en arrêt.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

The key idea: the four end-of-career events can happen from three different states. Instead of drawing 12 arrows, we put the three states inside one composite state `EnCarriere`, and draw each end event once, from the composite state.

```mermaid
stateDiagram-v2
  [*] --> EnCarriere : recrutement
  state EnCarriere {
    [*] --> EnActivite : prise de fonction
    EnActivite --> EnConge : prise de congé annuel
    EnConge --> EnActivite : fin de congé
    EnActivite --> ArretTravail : congé de maladie
    ArretTravail --> EnActivite : fin d'arrêt
  }
  EnCarriere --> Demission : démission
  EnCarriere --> Retraite : retraite
  EnCarriere --> Deces : décès
  EnCarriere --> Incapacite : incapacité de travail
  Demission --> [*]
  Retraite --> [*]
  Deces --> [*]
  Incapacite --> [*]
```

An exam answer without the composite state is also correct, as long as all four end events leave each of the three states.

</details>

### Exercice 3 : Diagramme d'activité
topics: [state-activity-diagrams]

Le processus simplifié de développement d'un composant logiciel est le suivant : (a) on édite le code source ; (b) on compile le code ; (c) s'il y a des erreurs, on retourne en (a) ; (d) s'il n'y a pas d'erreur, on passe à l'édition de liens ; (e) s'il y a des erreurs, on retourne en (a) ; (f) s'il n'y a pas d'erreur, on peut générer le composant ; (g) on peut réaliser les tests unitaires ; (h) on peut ensuite générer un rapport de tests ; (i) si les tests ne sont pas concluants, on retourne en (a) ; (j) sinon le processus de développement est terminé.

Le processus est confié à plusieurs acteurs : développeur, testeur. Dessiner le diagramme d'activité en faisant apparaître les couloirs liés au développeur et au testeur.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

Each swimlane is one actor. The developer edits, compiles, links and builds the component. The tester runs the tests and writes the report. Every "errors" decision loops back to the editing step.

```mermaid
flowchart TD
  subgraph Dev["Couloir Développeur"]
    S((début)) --> A[Éditer le code source]
    A --> B[Compiler le code]
    B --> D1{Erreurs ?}
    D1 -- oui --> A
    D1 -- non --> L[Édition de liens]
    L --> D2{Erreurs ?}
    D2 -- oui --> A
    D2 -- non --> G[Générer le composant]
  end
  subgraph Test["Couloir Testeur"]
    G --> T[Réaliser les tests unitaires]
    T --> R[Générer le rapport de tests]
    R --> D3{Tests concluants ?}
  end
  D3 -- non --> A
  D3 -- oui --> E((fin))
```

</details>

### Exercice 4 : Diagramme de séquence de conception
topics: [sequence-diagram]

Dessiner un diagramme de séquence pour préparer un sandwich au thon, à l'olive et aux œufs. Objets : couteau, boîte de thon, pain, olive et œufs. N'oubliez pas d'ouvrir et de fermer la boîte de thon, ni de ranger et nettoyer le couteau. Vous avez l'option entre mettre 1 ou 2 œufs. Vous mettez un œuf à la fois. Vous mettez exactement 5 olives, une olive à la fois.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

The new ideas compared with a normal sequence diagram are the fragments. `alt` is the choice (1 or 2 eggs), `loop` repeats a block (exactly 5 olives). The diagram below uses `Moi` for the person making the sandwich.

```mermaid
sequenceDiagram
  actor Moi
  participant Couteau
  participant Boite as BoiteThon
  participant Pain
  participant Olive
  participant Oeuf
  Moi->>Boite: ouvrir()
  Moi->>Couteau: couper(pain)
  Moi->>Pain: ajouterThon()
  Boite-->>Pain: thon
  Moi->>Boite: fermer()
  loop 5 fois
    Moi->>Olive: prendre()
    Moi->>Pain: ajouter(olive)
  end
  alt 1 oeuf
    Moi->>Oeuf: prendre()
    Moi->>Pain: ajouter(oeuf)
  else 2 oeufs
    loop 2 fois
      Moi->>Oeuf: prendre()
      Moi->>Pain: ajouter(oeuf)
    end
  end
  Moi->>Couteau: nettoyer()
  Moi->>Couteau: ranger()
```

The order of ingredients is free, but opening the can must come before using the tuna, and closing it after. Cleaning the knife comes last.

</details>
