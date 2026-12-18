---
id: uml-2024-ds-conges
subject: uml-design
type: past-exam
kind: ds
year: 2024
session: leave management case study
duration_min: 60
lang: fr
source: ISIMM, DS UML 2024 from the same teacher (the file gives no date or length; 1 hour is assumed, as for the other DS). Questions from the file. Solutions checked against the teacher's correction.
sources:
  - title: DS UML 2024, gestion des congés (énoncé et correction)
    url: https://drive.google.com/file/d/18APhYc_Tp-xe03NBXyOTI42gmD-XXOAL/view
---

## Terms

gestion des congés :: leave management
congé :: leave, time off
déposer une demande :: submit a request
Responsable RH :: HR manager
solde de congés :: leave balance
avancement du travail :: work progress
coordonnées :: contact details
Système de Gestion du Personnel :: staff management system
matricule :: staff number
date d'embauche :: hiring date
type de contrat (CDI, CDD, stage) :: contract type (permanent, fixed-term, internship)
affecté à un projet :: assigned to a project
diagramme d'objets :: object diagram

### Partie 1 : Diagramme de cas d'utilisation (8 points)
topics: [use-case-diagram]

**Étude de cas : une application pour la gestion des congés des employés dans une entreprise.** Cette application est une solution permettant de gérer les congés des employés. Elle permet d'aider l'employé à dépasser la rédaction des demandes de congé sur papier et à gagner le temps. L'application permet d'informatiser ces tâches : gérer les employés, déposer une demande de congé, gérer les demandes, suivre les demandes déposées, consulter l'historique des demandes et des congés.

Le Responsable RH peut gérer les employés : il peut ajouter, supprimer, rechercher un employé et modifier leurs informations. Il a également la possibilité de gérer les demandes de congé des employés en les acceptant ou en les refusant, après avoir vérifié le solde de congés de l'employé et l'avancement de son travail.

L'Employé, de son côté, a accès à plusieurs fonctionnalités : il peut consulter son historique pour visualiser ses absences et ses jours de congé restants, déposer une demande de congé, vérifier l'état de sa demande déposée et consulter son profil en modifiant ses coordonnées personnelles si nécessaire.

L'Employé et le Responsable RH ont besoin de s'authentifier pour qu'ils puissent accéder à toutes les fonctionnalités qui leurs sont autorisées. Cependant, ils doivent d'abord créer un compte pour pouvoir se connecter. Cette étape doit être validée par le Système de Gestion du Personnel.

1. Identifiez les acteurs du système.
2. Elaborez le diagramme de cas d'utilisation.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

**1. Actors.** Employé and Responsable RH are primary actors. The Système de Gestion du Personnel is a secondary actor: an outside system that validates new accounts.

**2. Use cases.** Read the key words one by one:

- "ajouter, supprimer, rechercher ... modifier": four kinds of Gérer employé, drawn as **generalisations**.
- "en les acceptant ou en les refusant": Accepter and Refuser are **generalisations** of Gérer demande congé.
- "après avoir vérifié le solde ... et l'avancement": these checks always happen, so Gérer demande congé **includes** Vérifier le solde de congés and Vérifier avancement de travail.
- "consulter son historique pour visualiser ses absences et ses jours de congé restants": Absences and Jours congé restants are **generalisations** of Consulter historique.
- "consulter son profil en modifiant ses coordonnées si nécessaire": "si nécessaire" makes it optional, so Modifier coordonnées **extends** Consulter son profil.
- "ont besoin de s'authentifier": each main case **includes** S'authentifier.
- "créer un compte ... validée par le Système de Gestion du Personnel": the correction draws one case, Se connecter, linked to both actors and to the outside system.

```mermaid
flowchart LR
  RH([Responsable RH])
  E([Employé])
  SGP([Système de Gestion du Personnel])
  subgraph Gestion des congés
    CON(Se connecter)
    GE(Gérer employé)
    AJ(Ajouter)
    SU(Supprimer)
    MO(Modifier)
    RE(Rechercher)
    GD(Gérer demande congé)
    ACC(Accepter)
    REF(Refuser)
    VS(Vérifier le solde de congés)
    VA(Vérifier avancement de travail)
    HIS(Consulter historique)
    ABS(Absences)
    JR(Jours congé restants)
    DEP(Déposer une demande de congé)
    PRO(Consulter son profil)
    COO(Modifier coordonnées)
    ETA(Vérifier état de demande)
    AUTH(S'authentifier)
  end
  RH --- CON
  E --- CON
  CON --- SGP
  RH --- GE
  RH --- GD
  E --- HIS
  E --- DEP
  E --- PRO
  E --- ETA
  AJ -- generalisation --> GE
  SU -- generalisation --> GE
  MO -- generalisation --> GE
  RE -- generalisation --> GE
  ACC -- generalisation --> GD
  REF -- generalisation --> GD
  GD -. include .-> VS
  GD -. include .-> VA
  ABS -- generalisation --> HIS
  JR -- generalisation --> HIS
  COO -. extend .-> PRO
  GE -. include .-> AUTH
  GD -. include .-> AUTH
  HIS -. include .-> AUTH
  DEP -. include .-> AUTH
  PRO -. include .-> AUTH
  ETA -. include .-> AUTH
```

The correction file holds two versions of this diagram. This is the second one. The first one has a case Gérer profil with two children, Consulter son profil and Modifier coordonnées. The second fits "si nécessaire" better, because the change of details is optional.

</details>

### Partie 2 : Diagramme de classes et diagramme d'objets (12 points)
topics: [class-diagram, object-diagram]

Chaque utilisateur de l'application, qui peut être un Responsable RH et un Employé, est caractérisé par des attributs communs tels qu'une matricule, un nom, une date d'embauche, un numéro de téléphone, un solde de congé et un salaire. Pour le Responsable RH, il est caractérisé par un email professionnel et pour l'Employé, il est caractérisé par un poste et un type de contrat (CDI, CDD, stage, ...).

Chaque Employé est associé à un Département, qui est caractérisé par un identifiant de département et un nom (IT, Finance, Recherche, …). Un Département peut contenir plusieurs Employés. Chaque Employé peut être affecté à un ou plusieurs Projets, sachant que chaque Projet est caractérisé par un identifiant du projet et un nom du projet.

L'Employé peut envoyer plusieurs Demandes de congé, et chaque Demande de congé est définie par un identifiant, un type de congé (maladie, mariage, annuel, …), une date de début et une date de fin. Le Responsable RH approuve ou refuse les demandes de congé.

1. Créez le diagramme de classes UML qui modélise ces classes et leurs relations. Vous devez également ajouter les attributs appropriés pour chaque classe et au moins une opération de votre choix.
2. Ahmed est le responsable RH. Med est un employé de département « Finance » qui est affecté au projet nommé « Smart Poly », il demande son congé annuel qui débute le 15 Juillet et se termine le 31 Août. Sami est un employé de département « IT » qui est affecté au même projet que celui de Med, il demande son congé annuel qui débute le 15 Août et se termine le 31 Septembre. Ahmed accepte la demande de Med mais refuse celle de Sami. Créez le diagramme d'objets adéquat pour la description précédente, en ajoutant les informations manquantes dans chaque objet.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

**1. Class diagram.** The common attributes go into a parent class **Utilisateur**. Responsable_RH and Employé inherit from it. Each class gets at least one operation, as the question asks.

```mermaid
classDiagram
  class Utilisateur {
    +matricule : int
    +nom : string
    +date_embauche : Date
    +num_phone : int
    +solde_conge : int
    +salaire : float
    +ajouter_user()
  }
  class Responsable_RH {
    +email_pro : string
    +changer_mail()
  }
  class Employe {
    +poste : string
    +type_contrat : string
    +changer_type_contrat()
  }
  class Departement {
    +id_dep : int
    +nom : string
    +ajouter_dep()
  }
  class Projet {
    +id_projet : int
    +nom_projet : string
    +ajouter_proj()
  }
  class Demande_conge {
    +id_conge : int
    +type : string
    +date_deb : Date
    +date_fin : Date
    +approuver()
    +refuser()
  }
  Utilisateur <|-- Responsable_RH
  Utilisateur <|-- Employe
  Departement "1" -- "1..*" Employe : associer
  Employe "1..*" -- "1..*" Projet : affecter
  Employe "1" -- "1..*" Demande_conge : envoyer
  Responsable_RH "1" -- "1..*" Demande_conge : gérer
```

How to read the multiplicities:

- "Chaque Employé est associé à un Département ... peut contenir plusieurs Employés": `1` on Département, `1..*` on Employé.
- "affecté à un ou plusieurs Projets": `1..*` on Projet. The correction also puts `1..*` on Employé.
- "peut envoyer plusieurs Demandes": `1` on Employé, `1..*` on Demande_conge.
- "approuve ou refuse les demandes": an association gérer between Responsable_RH and Demande_conge, with `1` and `1..*`. The operations approuver() and refuser() go in Demande_conge.

**2. Object diagram.** One object per person, department, project and request. Each link is an instance of an association of the class diagram.

```mermaid
flowchart TD
  P["<u>p1 : Projet</u><br/>nom_projet = Smart Poly"]
  E2["<u>e2 : Employé</u><br/>nom = Sami"]
  E1["<u>e1 : Employé</u><br/>nom = Med"]
  D2["<u>d2 : Département</u><br/>nom = IT"]
  D1["<u>d1 : Département</u><br/>nom = Finance"]
  C2["<u>c2 : Demande_congé</u><br/>type = annuel<br/>date_deb = 15 Août<br/>date_fin = 31 Septembre"]
  C1["<u>c1 : Demande_congé</u><br/>type = annuel<br/>date_deb = 15 Juillet<br/>date_fin = 31 Août"]
  RH["<u>rh1 : Responsable_RH</u><br/>nom = Ahmed"]
  P --- E2
  P --- E1
  D2 --- E2
  E1 --- D1
  E2 --- C2
  E1 --- C1
  C2 -- refuser --- RH
  C1 -- accepter --- RH
```

- Med and Sami share the same project, so both are linked to the one object p1.
- The correction names the two links to Ahmed after the decision: accepter for Med's request, refuser for Sami's.
- The correction shows only the names. The question asks for the missing information too, so add made-up values such as a matricule or an id_conge.
- "31 Septembre" is copied from the statement. September has only 30 days.

</details>
