---
id: uml-2026-ds-flotte
subject: uml-design
type: past-exam
kind: ds
year: 2026
session: November (L2 Info, this year's DS)
duration_min: 60
lang: fr
source: ISIMM L2 Info, DS Conception des systèmes d'information of 09/11/2026, Dr. Raik Aissaoui. Questions from the file. Solutions checked against the teacher's correction.
sources:
  - title: DS UML 2026, flotte de transport (énoncé et correction)
    url: https://drive.google.com/file/d/1CiQ2gbQlbtslm_9fdx6bpTWCDal__Rav/view
---

## Terms

flotte de transport multimodal :: fleet of several kinds of vehicles
logisticien :: logistics planner
chauffeur :: driver
mécanicien :: mechanic
référentiel :: master list (of vehicles, drivers)
planifier une mission :: plan a trip
feuille de route :: route sheet, list of assigned trips
signaler un incident :: report a problem
intervention de maintenance :: maintenance job
état technique :: technical condition
à la demande :: on request
immatriculation :: number plate
kilométrage :: mileage
coût au km :: cost per km
essieu :: axle
volume utile :: load volume
type de carburant :: fuel type
permis :: driving licence
étape de livraison :: delivery stop
colis :: parcel

### Partie 1 : Diagramme de cas d'utilisation (10 points)
topics: [use-case-diagram]

**Étude de cas : Système de Gestion d'une Flotte de Transport Multimodal.** Cette application permet à une entreprise de logistique de gérer ses différents types de véhicules, ses chauffeurs et ses missions de transport. Le système doit être capable de calculer les coûts opérationnels et d'assurer le suivi en temps réel des livraisons.

Le système interagit avec les acteurs suivants :

- **Le Logisticien** : il gère le référentiel des véhicules et des chauffeurs. Il planifie les missions en assignant un véhicule et un chauffeur disponibles à une mission. Il assure le suivi en temps réel de l'état des livraisons. Enfin, il peut générer des rapports de performance à la demande.
- **Le Chauffeur** : il consulte sa feuille de route (la liste des missions qui lui sont assignées). Il met à jour le statut de sa mission (En cours, Livré). En cas de problème, il signale un incident technique lié au véhicule.
- **Le Mécanicien** : il consulte les incidents signalés. Il effectue les interventions de maintenance sur les véhicules et met à jour leur état technique (Opérationnel, En panne, En maintenance).

**Contrainte** : toute action nécessite une authentification sécurisée. La génération de rapports n'est pas systématique à chaque action, elle est déclenchée à la demande par le Logisticien.

1. Identifiez les acteurs du système.
2. Elaborez le diagramme de cas d'utilisation.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

**1. Actors.** Logisticien, Chauffeur and Mécanicien. All three are people who start use cases, so they are primary actors. There is no outside system in the text.

**2. Use cases.** One ellipse per verb of the text:

- Logisticien: Gérer référentiel véhicules, Gérer référentiel chauffeurs, Planifier une mission, Suivre livraisons en temps réel, Générer rapport de performance.
- Chauffeur: Consulter feuille de route, Mettre à jour statut mission, Signaler incident technique.
- Mécanicien: Consulter incidents signalés, Effectuer intervention maintenance, Mettre à jour état technique véhicule.

Then the relations, from the key words:

- "Toute action nécessite une authentification": every use case **includes** S'authentifier.
- "n'est pas systématique ... déclenchée à la demande": the report is optional, so Générer rapport de performance **extends** Suivre livraisons en temps réel. The correction writes the condition next to the arrow: "déclenché à la demande".

```mermaid
flowchart LR
  LOG([Logisticien])
  CH([Chauffeur])
  MEC([Mécanicien])
  subgraph Système de Gestion de Flotte et Livraisons
    PLA(Planifier une mission)
    RAP(Générer rapport de performance)
    SUI(Suivre livraisons en temps réel)
    GV(Gérer référentiel véhicules)
    GC(Gérer référentiel chauffeurs)
    MAJ(Mettre à jour statut mission)
    SIG(Signaler incident technique)
    FEU(Consulter feuille de route)
    INT(Effectuer intervention maintenance)
    ETA(Mettre à jour état technique véhicule)
    INC(Consulter incidents signalés)
    AUTH(S'authentifier)
  end
  LOG --- PLA
  LOG --- RAP
  LOG --- SUI
  LOG --- GV
  LOG --- GC
  CH --- MAJ
  CH --- SIG
  CH --- FEU
  MEC --- INT
  MEC --- ETA
  MEC --- INC
  RAP -. "extend (déclenché à la demande)" .-> SUI
  PLA -. include .-> AUTH
  RAP -. include .-> AUTH
  SUI -. include .-> AUTH
  GV -. include .-> AUTH
  GC -. include .-> AUTH
  MAJ -. include .-> AUTH
  SIG -. include .-> AUTH
  FEU -. include .-> AUTH
  INT -. include .-> AUTH
  ETA -. include .-> AUTH
  INC -. include .-> AUTH
```

In the correction, the Logisticien is also linked directly to Générer rapport de performance, because the Logisticien is the one who asks for it.

</details>

### Partie 2 : Diagramme de classes (10 points)
topics: [class-diagram]

Le système repose sur une architecture orientée objet stricte pour gérer la diversité des véhicules et des missions.

Une classe abstraite **Vehicule** possède les attributs communs : immatriculation, marque, anneeFabrication, kilometrage et etatTechnique. Elle définit une méthode abstraite calculerCoutKm().

Deux classes concrètes héritent de Vehicule :

- **Camion** : ajoute capaciteCharge (tonnes) et nombreEssieux. Son coût au km est fixe selon sa catégorie.
- **Fourgon** : ajoute volumeUtile (m3) et typeCarburant. Son coût au km dépend du type de carburant.

La classe **Chauffeur** contient permisID, nom, prenom et disponibilite. Un Chauffeur est associé à un seul Vehicule à la fois lors d'une mission.

La classe **Mission** possède idMission, dateDepart, dateArriveePrevu, statut et distanceTotale.

Une Mission est composée d'une ou plusieurs **EtapeLivraison**. Si la mission est annulée, les étapes sont supprimées. Chaque EtapeLivraison contient adresseClient, colisDescription et statutEtape.

Relations et contraintes :

- Un Vehicule peut effectuer plusieurs Missions au fil du temps, mais une Mission active n'utilise qu'un seul Vehicule.
- Un Chauffeur réalise plusieurs Missions.

Dessinez le diagramme de classes UML.

<details><summary>Solution</summary>

This solution follows the teacher's correction. It has three parts: the inheritance, the composition and one n-ary association.

**The classes, the inheritance and the composition.**

```mermaid
classDiagram
  class Vehicule {
    <<abstract>>
    -immatriculation : String
    -marque : String
    -anneeFabrication : int
    -kilometrage : float
    -etatTechnique : String
    +calculerCoutKm() float*
  }
  class Camion {
    -capaciteCharge : float
    -nombreEssieux : int
    +calculerCoutKm() float
  }
  class Fourgon {
    -volumeUtile : float
    -typeCarburant : String
    +calculerCoutKm() float
  }
  class Chauffeur {
    -permisID : String
    -nom : String
    -prenom : String
    -disponibilite : boolean
  }
  class Mission {
    -idMission : String
    -dateDepart : Date
    -dateArriveePrevu : Date
    -statut : String
    -distanceTotale : float
  }
  class EtapeLivraison {
    -adresseClient : String
    -colisDescription : String
    -statutEtape : String
  }
  Vehicule <|-- Camion
  Vehicule <|-- Fourgon
  Mission "1" *-- "1..*" EtapeLivraison : est composée de
```

- "classe abstraite" and "méthode abstraite": the class name and calculerCoutKm() are written in italics. Camion and Fourgon each write calculerCoutKm() again, in normal letters, because each one computes the cost its own way.
- "Si la mission est annulée, les étapes sont supprimées": the steps die with the mission, so it is a **composition**. The black diamond is on Mission, with `1` on Mission and `1..*` on EtapeLivraison.

**The n-ary association.** One fact needs three classes at once: this driver drives this vehicle for this mission. The correction draws it as one association with a hollow diamond in the middle, linked to Chauffeur, Vehicule and Mission.

```mermaid
flowchart LR
  C[Chauffeur]
  V[Vehicule]
  M[Mission]
  A{" "}
  C -- "1" --- A
  V -- "1" --- A
  A -- "*" --- M
```

- Read each multiplicity by fixing the two other ends. For one mission, there is exactly `1` driver and `1` vehicle. For one driver and one vehicle, there can be `*` missions over time.
- The correction adds a note next to the diamond: one driver, one vehicle and one mission make one assignment, with one driver and one vehicle per active mission.
- On paper, draw everything on one diagram: the diamond sits between Chauffeur, Vehicule and Mission.

</details>
