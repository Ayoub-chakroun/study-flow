---
id: uml-2025-exam-coloc
subject: uml-design
type: past-exam
kind: exam
year: 2025
session: Case study ColocEasy (five diagrams)
duration_min: 120
lang: fr
source: Exam UML 2025, case study "ColocEasy", shared on Classroom. Questions from the file, solutions written for this app (the diagrams of the official correction are pictures and were not copied).
sources:
  - title: Exam UML 2025 (énoncé et correction)
    url: https://drive.google.com/file/d/1Gv4bnpZtxOtztGkupQOUT6o9ajyfdkAh/view
---

## Terms

colocation :: flat sharing
colocataire :: flatmate, co-tenant
propriétaire :: landlord, owner
logement :: home, flat
loyer :: rent
quittance :: rent receipt
dépense commune :: shared expense
tâche ménagère :: household chore
incident :: incident, problem in the flat (leak, broken machine)
déclarer un incident :: report an incident
gérer les incidents :: handle incidents
notification :: notification
authentification :: authentication, logging in
bannir :: ban
exporter en PDF :: export as PDF
solde :: balance
couloir :: swimlane
date limite :: deadline
justification :: justification, reason for the delay
non recevable :: not admissible, refused
artisan :: tradesperson (plumber, electrician)
travaux planifiés :: work scheduled

### Exercice 1 : Diagramme de cas d'utilisation
topics: [use-case-diagram]

**Étude de cas : « ColocEasy », application Android de gestion de colocation.** L'application aide les colocataires (étudiants ou jeunes actifs) au quotidien. Elle centralise les tâches ménagères, les dépenses communes et la communication avec le propriétaire. Fonctionnalités : suivi des dépenses communes, planification des tâches ménagères, gestion des incidents (fuite d'eau, panne), paiement du loyer.

Trois types d'acteurs :

- **Colocataires** : ils ajoutent des dépenses, cochent les tâches réalisées et signalent des incidents.
- **Propriétaire** : il reçoit les loyers, consulte les incidents majeurs et peut envoyer des quittances.
- **Administrateur** : il gère la maintenance technique et les comptes utilisateurs.

Élaborez le diagramme de cas d'utilisation. Utilisez les relations d'inclusion et d'extension si nécessaire.

- **Administrateur** : Gérer les comptes utilisateurs (créer/bannir) ; Configurer les catégories de dépenses (Alimentation, Factures, Divers).
- **Propriétaire** : Consulter l'historique des paiements de loyer ; Gérer les incidents (changer le statut d'un incident déclaré). Cette opération déclenche systématiquement l'envoi d'une notification.
- **Colocataire** : Saisir une nouvelle dépense commune ; Payer sa part de loyer ; Consulter le planning des tâches ménagères (il peut l'exporter en PDF) ; Déclarer un incident.

Note : l'accès à l'application nécessite toujours une authentification.

<details><summary>Solution</summary>

This matches the teacher's correction. Three key words in the statement decide the relations:

- "déclenche **systématiquement** l'envoi d'une notification": the notification happens every time, so *Gérer les incidents* **includes** *Envoyer une notification*.
- "il **peut** l'exporter en PDF": the export is optional, so *Exporter en PDF* **extends** *Consulter le planning*.
- "nécessite **toujours** une authentification": every main use case **includes** *S'authentifier*.

```mermaid
flowchart LR
  A([Administrateur]) --- GC(Gérer les comptes utilisateurs)
  A --- CC(Configurer les catégories de dépenses)
  P([Propriétaire]) --- HP(Consulter l'historique des paiements)
  P --- GI(Gérer les incidents)
  GI -. include .-> N(Envoyer une notification)
  C([Colocataire]) --- SD(Saisir une dépense commune)
  C --- PL(Payer sa part de loyer)
  C --- CP(Consulter le planning des tâches)
  E(Exporter en PDF) -. extend .-> CP
  C --- DI(Déclarer un incident)
  GC -. include .-> AU(S'authentifier)
  CC -. include .-> AU
  HP -. include .-> AU
  GI -. include .-> AU
  SD -. include .-> AU
  PL -. include .-> AU
  CP -. include .-> AU
  DI -. include .-> AU
```

On paper, put all use cases inside one rectangle named *ColocEasy*, with the actors outside. Draw one include arrow from each main use case to *S'authentifier*.

Common mistakes:

- Linking *Envoyer une notification* to the Propriétaire with a plain line. The notification is a step of *Gérer les incidents*, not a goal of the landlord.
- Drawing the extend arrow from *Consulter le planning* to *Exporter en PDF*. The arrow of an extend always starts at the optional case.
- Writing *Créer un compte* and *Bannir un compte* as two use cases. The statement groups them in one: *Gérer les comptes utilisateurs*.

</details>

### Exercice 2 : Diagramme de classes
topics: [class-diagram]

En se basant sur le diagramme de cas d'utilisation, donnez le diagramme de classes formé par les classes suivantes. Déterminez les relations d'association, d'héritage ou de composition nécessaires.

- **Utilisateur (abstrait)** : id, nom, email, motDePasse, telephone ; seConnecter(), editerProfil().
- **Colocataire (hérite d'Utilisateur)** : dateEntree, soldeCompte ; payerLoyer(), ajouterDepense().
- **Propriétaire (hérite d'Utilisateur)** : ribBancaire ; validerIncident().
- **Logement** : id, adresse, surface, montantLoyerTotal ; calculerCharges().
- **Dépense** : id, montant, date, description, preuvePhoto ; repartirMontant().
- **TâcheMénagère** : id, titre (ex : « Sortir poubelles »), dateLimite, estFaite (bool) ; validerTache().
- **Incident** : id, type, gravite, statut ; resoudre().
- **Paiement** : id, montant, datePaiement, mode (Virement/Carte) ; genererRecu().

<details><summary>Solution</summary>

Work in three passes.

1. **Inheritance** is given: Colocataire and Propriétaire inherit from the abstract class Utilisateur. Do not repeat id, nom, email, motDePasse and telephone in the subclasses.
2. **Composition** for what cannot exist without the flat: a chore and an incident belong to one Logement and disappear with it.
3. **Associations** for everything else, read from the use cases: a flatmate lives in a flat, pays rent, adds expenses, reports incidents.

```mermaid
classDiagram
  class Utilisateur {
    <<abstract>>
    -id : int
    -nom : String
    -email : String
    -motDePasse : String
    -telephone : String
    +seConnecter() bool
    +editerProfil() void
  }
  class Colocataire {
    -dateEntree : Date
    -soldeCompte : float
    +payerLoyer() void
    +ajouterDepense() void
  }
  class Proprietaire {
    -ribBancaire : String
    +validerIncident() void
  }
  class Logement {
    -id : int
    -adresse : String
    -surface : float
    -montantLoyerTotal : float
    +calculerCharges() float
  }
  class Depense {
    -id : int
    -montant : float
    -date : Date
    -description : String
    -preuvePhoto : String
    +repartirMontant() void
  }
  class TacheMenagere {
    -id : int
    -titre : String
    -dateLimite : Date
    -estFaite : bool
    +validerTache() void
  }
  class Incident {
    -id : int
    -type : String
    -gravite : String
    -statut : String
    +resoudre() void
  }
  class Paiement {
    -id : int
    -montant : float
    -datePaiement : Date
    -mode : String
    +genererRecu() void
  }
  Utilisateur <|-- Colocataire
  Utilisateur <|-- Proprietaire
  Proprietaire "1" -- "1..*" Logement : possède
  Colocataire "1..*" -- "1" Logement : habite
  Logement "1" *-- "*" TacheMenagere : contient
  Logement "1" *-- "*" Incident : concerne
  Colocataire "1" -- "*" TacheMenagere : réalise
  Colocataire "0..1" -- "*" Incident : déclaré par
  Colocataire "1" -- "*" Depense : crée
  Colocataire "1" -- "*" Paiement : effectue
```

Why each multiplicity:

- **Logement to Colocataire, `1` and `1..*`**: a flatmate lives in exactly one flat, and a shared flat has at least one flatmate.
- **Logement to TacheMenagere and Incident, composition**: a chore or an incident exists only inside its flat. The black diamond is on the Logement side.
- **Incident to Colocataire, `0..1`**: an incident is reported by at most one flatmate. The `0` allows an incident opened by the landlord.

This is the diagram of the teacher's correction. Like the correction, give every attribute a type and a visibility (`-` private) and every method a return type.

You can add a second link *Depense "*" -- "1..*" Colocataire : est partagée entre*, since an expense is shared between flatmates. It is not in the correction, so it is a bonus, not a requirement.

</details>

### Exercice 3 : Diagramme de séquence MVC
topics: [sequence-diagram]

Concevez le diagramme de séquence du cas d'utilisation « Ajouter une dépense commune » selon le modèle MVC. Le diagramme détaille les interactions entre le Colocataire, l'Interface Ajout Dépense (View), le Système de Gestion (Controller) et la Base de Données.

1. **Demande initiale** : le Colocataire clique sur le bouton « + Dépense ». L'interface affiche le formulaire de saisie.
2. **Saisie** : le Colocataire remplit le montant, la description et sélectionne les colocataires concernés par le partage. Il valide le formulaire.
3. **Traitement** : l'interface transmet les données au Système. Le Système vérifie que le montant est positif et que la description n'est pas vide.
4. **Enregistrement**, si les données sont valides : le Système demande à la Base d'enregistrer la dépense. La Base confirme et renvoie le nouvel ID. Le Système met à jour le solde des colocataires concernés dans la Base. Un message de succès (« Dépense ajoutée ») est affiché.
5. Si les données sont invalides : le Système renvoie une erreur à l'interface, qui demande au Colocataire de corriger la saisie.

<details><summary>Solution</summary>

In MVC the actor talks **only to the View**. The View talks to the Controller, and only the Controller talks to the database. The check of the data is a message from the Controller to itself.

```mermaid
sequenceDiagram
  actor C as Colocataire
  participant V as InterfaceAjoutDepense
  participant S as SystemeGestion
  participant B as BaseDeDonnees
  C->>V: cliquer sur « + Dépense »
  V-->>C: afficher le formulaire
  C->>V: saisir(montant, description, colocataires)
  C->>V: valider()
  V->>S: ajouterDepense(montant, description, colocataires)
  S->>S: verifierDonnees(montant > 0, description non vide)
  alt données valides
    S->>B: enregistrerDepense(montant, description)
    B-->>S: idDepense
    loop pour chaque colocataire concerné
      S->>B: mettreAJourSolde(idColoc, part)
    end
    S-->>V: succès
    V-->>C: afficher « Dépense ajoutée »
  else données invalides
    S-->>V: erreur
    V-->>C: demander de corriger la saisie
  end
```

The `alt` fragment has two operands, one per case of the statement, each with its guard. The `loop` is optional. The teacher's correction uses one message, *updateSoldes(listeColocs, partIndividuelle)*, which is also correct.

A frequent mistake is an arrow from the Colocataire straight to the Système or to the Base. That breaks MVC and loses points.

</details>

### Exercice 4 : Diagramme d'activité
topics: [state-activity-diagrams]

Donnez le diagramme d'activité, en utilisant les couloirs, décrivant le processus « Réalisation et validation d'une tâche ménagère ». Acteurs : le Colocataire (qui fait la tâche) et le Système.

1. **Début** : le Colocataire consulte la liste de ses tâches.
2. **Sélection** : il sélectionne une tâche (ex : « Nettoyer la cuisine »).
3. **Action** : il réalise physiquement la tâche.
4. **Validation** : il coche la case « Tâche terminée » sur l'application.
5. **Vérification** : le Système vérifie si la tâche est réalisée avant la date limite.
6. Si la tâche est faite à temps : le Système attribue des points « Bon Coloc » et marque la tâche comme « Clôturée ».
7. Si la tâche est en retard : pas de points, le Système demande une justification. Si une justification est saisie, la tâche passe à « En attente de révision ». Sinon, elle est marquée « Clôturée avec retard ».
8. **Fin** : le Système met à jour le planning pour la semaine suivante.

<details><summary>Solution</summary>

Two lanes. An action goes in the lane of whoever does it. Typing the justification is done by the flatmate, so that action and its decision are in the Colocataire lane.

```mermaid
flowchart TD
  subgraph Col["Couloir Colocataire"]
    S((début)) --> A[Consulter la liste de ses tâches]
    A --> B[Sélectionner une tâche]
    B --> C[Réaliser la tâche]
    C --> D[Cocher « Tâche terminée »]
    J{Justification saisie ?}
  end
  subgraph Sys["Couloir Système"]
    D --> V[Vérifier la date limite]
    V --> T{Date actuelle ≤ date limite ?}
    T -- oui --> P[Attribuer les points Bon Coloc]
    P --> K[Marquer « Clôturée »]
    T -- non --> N[Refuser l'attribution des points]
    N --> Q[Demander une justification]
    Q --> J
    J -- oui --> R[Passer à « En attente de révision »]
    J -- non --> L[Marquer « Clôturée avec retard »]
    K --> M{" "}
    R --> M
    L --> M
    M --> U[Mettre à jour le planning]
    U --> E((fin))
  end
```

The three paths meet in a **merge** diamond before the last action. Without it, *Mettre à jour le planning* would wait for all three arrows, which never happens.

This follows the teacher's correction. Two details from it are worth copying: the late branch has its own action, *Refuser l'attribution des points*, and the test is written as a comparison of dates.

</details>

### Exercice 5 : Diagramme d'état-transition
topics: [state-activity-diagrams]

Modélisez le diagramme d'état-transition du cycle de vie d'un « Incident » (ex : fuite d'eau). États : Signalé, En cours d'analyse, Validé par Propriétaire, Travaux planifiés, Résolu, Rejeté.

- L'incident est créé par un colocataire dans l'état Signalé.
- Dès qu'un administrateur ou le propriétaire ouvre le dossier, l'état devient En cours d'analyse.
- Si le problème est jugé non recevable (ex : ampoule à changer par le locataire), l'incident passe à Rejeté (état final).
- Si le problème nécessite une intervention, le Propriétaire le confirme : Validé par Propriétaire.
- Une fois qu'une date d'intervention est fixée avec un artisan : Travaux planifiés.
- Lorsque les travaux sont finis et confirmés par le colocataire : Résolu (état final).
- Si l'incident est Signalé depuis plus de 7 jours sans action, il passe automatiquement à Validé par Propriétaire.
- Si les travaux sont annulés (ex : artisan indisponible), l'incident repasse de Travaux planifiés à Validé par Propriétaire.

<details><summary>Solution</summary>

List the states, then write one arrow per rule. Each arrow carries the event that triggers it, and a guard in brackets when there is a condition.

```mermaid
stateDiagram-v2
  state "Signalé" as Signale
  state "En cours d'analyse" as Analyse
  state "Validé par Propriétaire" as Valide
  state "Travaux planifiés" as Planifie
  state "Résolu" as Resolu
  state "Rejeté" as Rejete
  [*] --> Signale : création par un colocataire
  Signale --> Analyse : ouverture du dossier
  Signale --> Valide : after(7 jours)
  Analyse --> Rejete : [non recevable]
  Analyse --> Valide : confirmation [intervention nécessaire]
  Valide --> Planifie : date d'intervention fixée
  Planifie --> Valide : travaux annulés
  Planifie --> Resolu : fin des travaux confirmée
  Rejete --> [*]
  Resolu --> [*]
```

Three details earn the points:

- **`after(7 jours)`** is a time event. It needs no actor: the change is automatic. The correction writes it as a guard, *[Après 7 jours sans action]*, which says the same thing.
- **Two final states**, Rejeté and Résolu. Each one has its own arrow to the end point.
- **The cancelled work** is an arrow going back, from Travaux planifiés to Validé par Propriétaire. A state diagram can have cycles.

</details>
