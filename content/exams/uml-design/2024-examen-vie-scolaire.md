---
id: uml-2024-exam-vie-scolaire
subject: uml-design
type: past-exam
kind: exam
year: 2024
session: Case study school life app (five diagrams)
duration_min: 120
lang: fr
source: Exam UML 2024, case study "application Android de gestion de vie scolaire", shared on Classroom. Questions from the file, solutions written for this app (the diagrams of the official correction are pictures and were not copied).
sources:
  - title: Exam UML 2024 (énoncé et correction)
    url: https://drive.google.com/file/d/1NiPxJH1OiMuJTnamkeos5RglLuksBzwI/view
---

## Terms

vie scolaire :: school life
lycée :: high school
élève :: pupil, student
emploi du temps :: timetable
absence :: absence
séance :: class session, period
prendre un rendez-vous :: book an appointment
créneau :: time slot
disponibilités :: available slots
associer un enfant :: link a child to the parent account
imprimer :: print
exporter sous le format PDF :: export as PDF
recevoir des notifications :: receive notifications
précédée par une authentification :: done after logging in
privilèges :: access rights
matières enseignées :: subjects taught
motif :: reason
destinataire :: recipient
couloir :: swimlane
cohérence de la date :: the date makes sense
en attente :: waiting
retard :: delay

### Exercice 1 : Diagramme de cas d'utilisation
topics: [use-case-diagram]

**Étude de cas : une application Android de gestion de vie scolaire.** L'application est destinée aux élèves et surtout à leurs parents. Elle centralise les cours, l'emploi du temps, les absences et les notifications sur les nouveautés scolaires. Elle permet aussi de prendre rendez-vous avec l'établissement. Les parents consultent les informations de leurs enfants, le personnel du lycée alimente la plateforme, les élèves accèdent à leurs propres informations.

Élaborez le diagramme de cas d'utilisation. Utilisez les relations d'inclusion et d'extension si nécessaire.

- **Administrateur** : Gérer les utilisateurs (ajouter/modifier/supprimer) ; Gérer les emplois du temps ; Configurer les paramètres de l'application.
- **Professeur** : Enregistrer les absences ; Gérer les cours (ajouter/modifier/supprimer). Cette opération est validée par l'administrateur.
- **Parent** : Associer un enfant ; Consulter les absences ; Consulter les cours, et il peut les imprimer en cas de besoin ; Consulter l'emploi du temps, et il peut l'exporter sous le format PDF ; Prendre un rendez-vous, qui doit être validé par le professeur ; Recevoir des notifications.
- **Élève** : Consulter ses cours, et il peut les imprimer en cas de besoin ; Consulter ses absences ; Consulter son emploi du temps, et il peut l'exporter sous le format PDF ; Recevoir des notifications.

Toute opération effectuée sur l'application est précédée par une authentification.

<details><summary>Solution</summary>

This follows the teacher's correction. Read the key words first:

- "**peut** les imprimer", "**peut** l'exporter": optional, so *Imprimer les cours* and *Exporter l'emploi du temps en PDF* **extend** the consultation they belong to.
- "**doit** être validé par le professeur", "validée par l'administrateur": the validation always happens. It is a use case of the validating actor, **included** by the main case.
- "**Toute** opération est précédée par une authentification": each main case **includes** *Authentification*.
- The Parent does **everything the Élève does**, plus more. So the Parent **inherits** from the Élève (actor generalisation). The four shared cases are drawn once, on the Élève.
- "ajouter/modifier/supprimer": the correction draws the three actions as **specialised** use cases of *Gérer les utilisateurs* and *Gérer les cours*.

The diagram is large, so it is split in two here. On paper it is one diagram.

**Staff side.**

```mermaid
flowchart LR
  A([Administrateur]) --- GU(Gérer les utilisateurs)
  A --- GE(Gérer les emplois du temps)
  A --- CP(Configurer les paramètres)
  A --- VC(Valider les cours)
  AJ(Ajouter un utilisateur) -- generalisation --> GU
  MO(Modifier un utilisateur) -- generalisation --> GU
  SU(Supprimer un utilisateur) -- generalisation --> GU
  P([Professeur]) --- EA(Enregistrer les absences)
  P --- GC(Gérer les cours)
  GC -. include .-> VC
  P --- VR(Valider le rendez-vous)
  GU -. include .-> AU(Authentification)
  GE -. include .-> AU
  CP -. include .-> AU
  EA -. include .-> AU
  GC -. include .-> AU
```

*Gérer les cours* has the same three children (Ajouter, Modifier, Supprimer un cours). They are left out here to keep the picture readable.

**Family side.**

```mermaid
flowchart LR
  PA([Parent]) -- generalisation --> EL([Élève])
  PA --- AE(Associer un enfant)
  PA --- PR(Prendre un rendez-vous)
  PR -. include .-> VR(Valider le rendez-vous)
  EL --- CA(Consulter les absences)
  EL --- CC(Consulter les cours)
  EL --- CE(Consulter l'emploi du temps)
  EL --- RN(Recevoir des notifications)
  IM(Imprimer les cours) -. extend .-> CC
  EX(Exporter l'emploi du temps en PDF) -. extend .-> CE
  AE -. include .-> AU(Authentification)
  PR -. include .-> AU
  CA -. include .-> AU
  CC -. include .-> AU
  CE -. include .-> AU
  RN -. include .-> AU
```

On paper, a generalisation is a solid line with a **hollow triangle** at the parent end: at the Élève for the actors, at *Gérer les utilisateurs* for the use cases. *Valider le rendez-vous* is the same use case in both pictures, linked to the Professeur.

Linking both the Parent and the Élève to the four shared cases is also correct. The generalisation is shorter, and it is what the correction does.

</details>

### Exercice 2 : Diagramme de classes
topics: [class-diagram]

En se basant sur le diagramme de cas d'utilisation, donnez le diagramme de classes formé par les classes suivantes et les relations d'association à déterminer.

- **Utilisateur** : id, nom, prénom, email, mot de passe ; seConnecter(), seDéconnecter().
- **Administrateur** : id, nom, prénom, email, mot de passe, privilèges ; gérerUtilisateurs(), configurerApplication().
- **Professeur** : id, nom, prénom, email, mot de passe, matièresEnseignées ; enregistrerAbsences(), mettreAJourCours().
- **Parent** : id, nom, prénom, email, mot de passe, listeEnfants ; consulterInformations(), recevoirNotifications().
- **Élève** : id, nom, prénom, email, mot de passe, classe, emploiDuTemps ; consulterCours(), consulterEmploiDuTemps().
- **Cours** : id, titre, description, professeur ; consulterDetails().
- **Absence** : id, date, élève, motif ; enregistrerAbsence().
- **Notification** : id, message, destinataire ; envoyerNotification().

<details><summary>Solution</summary>

Two steps.

1. **Repeated attributes.** id, nom, prénom, email and mot de passe appear in five classes. Keep them only in Utilisateur, and make the four others inherit from it.
2. **Attributes that are objects.** listeEnfants, professeur, élève and destinataire point to other classes. Each one also becomes an **association** with its multiplicities.

```mermaid
classDiagram
  class Utilisateur {
    +id : int
    +nom : string
    +prenom : string
    +email : string
    +motDePasse : string
    +seConnecter()
    +seDeconnecter()
  }
  class Administrateur {
    +privileges : string
    +gererUtilisateurs()
    +configurerApplication()
  }
  class Professeur {
    +matieresEnseignees : List~string~
    +enregistrerAbsences()
    +mettreAJourCours()
  }
  class Parent {
    +listeEnfants : List~Eleve~
    +consulterInformations()
    +recevoirNotifications()
  }
  class Eleve {
    +classe : string
    +emploiDuTemps : string
    +consulterCours()
    +consulterEmploiDuTemps()
  }
  class Cours {
    +id : int
    +titre : string
    +description : string
    +professeur : Professeur
    +consulterDetails()
  }
  class Absence {
    +id : int
    +date : Date
    +eleve : Eleve
    +motif : string
    +enregistrerAbsence()
  }
  class Notification {
    +id : int
    +message : string
    +destinataire : Utilisateur
    +envoyerNotification()
  }
  Utilisateur <|-- Administrateur
  Utilisateur <|-- Professeur
  Utilisateur <|-- Parent
  Utilisateur <|-- Eleve
  Administrateur "1" -- "0..*" Utilisateur : gère
  Parent "1" -- "1..*" Eleve : a comme enfant
  Professeur "1" -- "0..*" Cours : enseigne
  Cours "1" -- "1..*" Eleve : est suivi par
  Professeur "1" -- "0..*" Absence : enregistre
  Eleve "1" -- "0..*" Absence : avoir
  Notification "1" -- "1..*" Utilisateur : est envoyée à
```

Why each multiplicity:

- **Administrateur gère Utilisateur**: this link comes from the use case *Gérer les utilisateurs*. It is easy to forget.
- **Parent and Élève, `1` and `1..*`**: a parent account follows at least one child.
- **Absence**: it concerns exactly one pupil and is recorded by exactly one teacher.
- **Notification, `1..*`**: one message can go to several users.

This is the teacher's correction, multiplicities included. It also keeps the attributes like `listeEnfants : List<Eleve>` next to the associations.

</details>

### Exercice 3 : Diagramme de séquence MVC
topics: [sequence-diagram]

Concevez le diagramme de séquence du cas d'utilisation « Prendre un rendez-vous » selon le modèle MVC. Participants : le Parent, l'Interface de prise de rendez-vous (View), le Système (Controller), à l'écoute des requêtes du parent, et la base de données « Rendez-vous ».

1. **Demande initiale** : le Parent sélectionne l'option « Prendre un rendez-vous ». L'interface transmet la requête au Système.
2. **Disponibilités** : le Système demande à la base les disponibilités. La base renvoie les créneaux disponibles, qui sont affichés à l'utilisateur.
3. **Sélection** : l'utilisateur choisit un créneau. L'interface transmet ce choix au Système.
4. **Validation** : le Système vérifie la disponibilité du créneau en interrogeant la base.
5. Si le créneau est toujours disponible : la base réserve le créneau et envoie une confirmation au Système. L'utilisateur reçoit un message de confirmation.
6. Si le créneau n'est plus disponible : la base informe le Système. L'utilisateur reçoit un message d'erreur l'invitant à choisir un autre créneau.

<details><summary>Solution</summary>

Follow the numbered steps in order: each step gives one or two arrows. The Parent talks only to the View, and only the Controller talks to the database.

```mermaid
sequenceDiagram
  actor P as Parent
  participant V as InterfaceRendezVous
  participant S as Systeme
  participant B as BD RendezVous
  P->>V: sélectionner « Prendre un rendez-vous »
  V->>S: demanderRendezVous()
  S->>B: getDisponibilites()
  alt des créneaux sont disponibles
    B-->>S: créneaux disponibles
    S-->>V: créneaux disponibles
    V-->>P: afficher les créneaux
    P->>V: choisirCreneau(c)
    V->>S: transmettreChoix(c)
    S->>B: verifierDisponibilite(c)
    alt créneau disponible
      B-->>S: disponible
      S->>B: reserver(c)
      B-->>S: confirmation de réservation
      S-->>V: réservation confirmée
      V-->>P: message de confirmation
    else créneau indisponible
      B-->>S: créneau indisponible
      S-->>V: erreur
      V-->>P: choisir un autre créneau
    end
  else aucun créneau disponible
    B-->>S: aucun créneau
    S-->>V: erreur
    V-->>P: message d'erreur
  end
```

This follows the teacher's correction. It has **two `alt` fragments, one inside the other**. The outer one handles a list with no free slot at all, a case the statement does not spell out. The inner one is the check of step 4. Replies use dashed arrows.

</details>

### Exercice 4 : Diagramme d'activité
topics: [state-activity-diagrams]

Donnez le diagramme d'activité, en utilisant les couloirs, décrivant le cas d'utilisation « Marquer l'absence de l'élève », réalisé par le professeur.

1. **Début** : le professeur sélectionne l'option « Marquer l'absence ».
2. **Classes** : le système affiche la liste des classes concernées. Le professeur sélectionne une classe.
3. **Élèves** : le système affiche la liste des élèves de la classe. Le professeur sélectionne un élève.
4. **Séance et date** : le professeur choisit la séance concernée et saisit la date de l'absence.
5. **Validation** : le système vérifie la validité des informations (cohérence de la date).
6. Si les informations sont valides, le système enregistre l'absence dans la base. En cas d'erreur, un message d'erreur est envoyé au professeur, qui peut corriger les informations.
7. Si l'enregistrement réussit, le système envoie un message de confirmation au professeur et une notification aux parents, ce qui termine le processus. Sinon, un message d'erreur s'affiche au professeur.

<details><summary>Solution</summary>

This follows the teacher's correction. Two lanes, Professeur and Système. One decision checks the data, and a loop sends the teacher back to correct it.

```mermaid
flowchart TD
  subgraph Prof["Couloir Professeur"]
    S((début)) --> A[Sélectionner « Marquer l'absence »]
    C[Sélectionner une classe]
    D[Sélectionner un élève]
    D --> F[Choisir la séance concernée]
    F --> G[Saisir la date de l'absence]
    X[Corriger les informations]
    X --> Y[Retourner à la séance et à la date]
  end
  subgraph Sys["Couloir Système"]
    A --> B[Afficher la liste des classes]
    B --> C
    C --> L[Afficher la liste des élèves]
    L --> D
    G --> V[Vérifier la validité des informations]
    V --> T{Informations valides ?}
    T -- non --> W[Envoyer un message d'erreur]
    W --> X
    Y --> T
    T -- oui --> R[Enregistrer l'absence]
    R --> M[Envoyer la confirmation au professeur]
    M --> N[Envoyer la notification aux parents]
    N --> E((fin))
  end
```

The arrow from *Retourner à la séance et à la date* back to the decision is the loop "il peut corriger les informations".

The statement's last sentence adds a case: if saving fails, an error message is shown. The correction leaves it out. If you want to show it, add a decision *Enregistrement réussi ?* after *Enregistrer l'absence*.

</details>

### Exercice 5 : Diagramme d'état-transition
topics: [state-activity-diagrams]

Modélisez le diagramme d'état-transition des états d'un rendez-vous (Créé, En attente, Validé, En cours, Terminé, Annulé).

- De « Créé » à « En attente » : le parent choisit une date.
- Un rendez-vous « En attente » devient « Validé » quand le professeur le confirme.
- Quand la date courante est égale à la date du rendez-vous, il passe à « En cours ».
- Chaque rendez-vous dure une heure : après une heure, il passe à « Terminé ».
- Si le rendez-vous ne commence pas après 15 minutes de retard, ou s'il est annulé avant son début, il passe de « Validé » à « Annulé ».

<details><summary>Solution</summary>

This is the teacher's correction. One arrow per rule. Two of them are **time events**: a date reached, and a delay of one hour.

```mermaid
stateDiagram-v2
  state "Créé" as Cree
  state "En attente" as Attente
  state "Validé" as Valide
  state "En cours" as EnCours
  state "Terminé" as Termine
  state "Annulé" as Annule
  [*] --> Cree : le parent crée un rendez-vous
  Cree --> Attente : le parent choisit une date
  Attente --> Valide : le professeur confirme
  Valide --> EnCours : date courante = date du RDV
  EnCours --> Termine : après 1 heure
  Valide --> Annule : annulé avant le début ou 15 min de retard
  Termine --> [*]
  Annule --> [*]
```

The correction draws **one arrow** from Validé to Annulé, labelled with both events. Annulé and Terminé lead to the final state. In UML notation you may also write the time events as `when(date du RDV)` and `after(1 h)`.

</details>
