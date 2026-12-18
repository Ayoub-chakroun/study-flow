---
id: uml-2023-exam-csi-rh
subject: uml-design
type: past-exam
kind: exam
year: 2023
session: January (LSI2, Faculté des Sciences de Gafsa, same teacher)
duration_min: 90
lang: fr
source: Faculté des Sciences de Gafsa, Examen principal S1 Conception des systèmes d'information, 01/2023, LSI2, Dr. Raik Aissaoui. Questions from the file. Solutions checked against the teacher's correction.
sources:
  - title: Exam CSI 2023, plateforme RH (énoncé)
    url: https://drive.google.com/file/d/1iR2BY6ixNpLt4hUnI3X1-2hfIJ9NgCY4/view
  - title: Exam CSI 2023 (correction)
    url: https://drive.google.com/file/d/1z2s_6T524JFjhAqzsh3hyzFXQdiVILHt/view
---

## Terms

plateforme RH :: HR platform
ressources humaines :: human resources
demande de congé :: leave request
solde congé :: leave balance
demande d'autorisation :: request for time off (a few hours)
quota :: allowance
formation :: training course
évènement :: event
approuver / refuser :: approve / refuse
jeton d'authentification :: authentication token (JWT)
page d'accueil :: home page
classe Control :: control class (the controller)
échec d'ajout :: failed to add

### Partie 1 : Diagramme de cas d'utilisation
topics: [use-case-diagram]

**Étude de cas : conception et développement d'une plateforme RH d'une entreprise.** Nous allons développer une application web, en digitalisant le processus interne RH, avec des coûts réduits et avec des interfaces simples, attractives et des actions faciles à utiliser.

L'administrateur (responsable des ressources humaines) gère les employés en s'authentifiant ; l'administrateur ajoute employé, modifie employé, consulte employé et supprime employé. L'employé met à jour profile son profile. Mettre à jour profile nécessite l'authentification d'employé ; l'employé modifie ses informations personnelles et change sa photo de profil. L'acteur employé gère les demandes de congé qui nécessite l'authentification de l'employé ; l'employé crée une demande de congé, consulte les demandes en attente et l'historique de congé. L'acteur administrateur consulte la liste des demandes de congé qui nécessite l'authentification de l'administrateur ; l'administrateur les approuve ou bien les refuse. L'acteur administrateur gère les évènements qui nécessite l'authentification de l'administrateur ; l'administrateur ajoute, modifie et supprime les évènements. L'acteur employé consulte la liste des formations après l'authentification de l'employé. L'administrateur fait tous les rôles de l'employé.

Décrire les différentes fonctionnalités de ce système en utilisant un diagramme de cas d'utilisation.

<details><summary>Solution</summary>

This solution follows the teacher's correction, which is a general diagram: one case per "gérer", without the sub-cases.

**Actors.** The correction calls the employee actor **Utilisateur**. "L'administrateur fait tous les rôles de l'employé", so Administrateur **inherits** from Utilisateur.

**Use cases.** Every case includes authentification ("nécessite l'authentification").

```mermaid
flowchart LR
  U([Utilisateur])
  A([Administrateur]) -- generalisation --> U
  subgraph Plateforme RH
    GD(gérer les demandes)
    GDA(gérer les demandes d'autorisation)
    MP(mettre à jour profil)
    GU(gérer les utilisateurs)
    GE(gérer les événements)
    GF(gérer les formations)
    AUTH(authentification)
  end
  U --- GD
  U --- GDA
  U --- MP
  A --- GU
  A --- GE
  A --- GF
  GD -. include .-> AUTH
  GDA -. include .-> AUTH
  MP -. include .-> AUTH
  GU -. include .-> AUTH
  GE -. include .-> AUTH
  GF -. include .-> AUTH
```

Where the correction differs from the statement:

- **gérer les formations** goes to the Administrateur. The statement says only that the employee "consulte la liste des formations".
- **gérer les demandes d'autorisation** comes from the class part of the statement (Autorisation), not from the use case text.
- **Approving or refusing leave requests**, which the statement gives to the administrator, has no case of its own. It sits inside gérer les demandes, which the administrator also has through the inheritance.
- If you are asked for the detailed diagram, add the sub-cases (ajouter, modifier, consulter, supprimer employé; créer une demande, consulter les demandes en attente, consulter l'historique; approuver, refuser) as generalisations of their "gérer" case, as in the teacher's other corrections.

</details>

### Partie 2 : Diagramme de classes
topics: [class-diagram]

Utilisateur présente l'utilisateur (en tant qu'Administrateur et Employé) de l'application qui appartient à l'entreprise. Chaque utilisateur est caractérisé par une matricule d'employé, un nom, un prénom, une date de naissance, un numéro de téléphone et un email. Administrateur est caractérisé par le nom de l'entreprise. Il peut ajouter un utilisateur. Employé est caractérisé par une poste. Congé contient les demandes de congé de chaque employé. Congé est caractérisé par un identifiant, type et raison. Congé-Employé est dédié au calcul de la solde congé concernant chaque demande de congé. Congé-Employé est caractérisé par une date début et fin. Formation contient les demandes de formation de chaque employé. Formation est caractérisée par un identifiant, nom, description et durée. Autorisation contient les demandes d'autorisation de chaque employé. Autorisation est caractérisée par un identifiant et une raison. Autorisation-Employé est dédié au calcul du quota nécessaire profité par chacun employé. Autorisation-Employé est caractérisée par nombre d'heure. Evènement contient les listes des évènements. Evènement est caractérisée par un identifiant, nom, description et durée.

Décrire la structure de ce système en utilisant un diagramme de classe.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

**Key idea: two association classes.** "Congé-Employé est dédié au calcul de la solde congé concernant chaque demande de congé": its dates belong to the link between one employee and one leave request, not to either class. So Congé_Emp is an **association class** on the association Demander between Employé and Congé. Autorisation_Employé is the same on the association between Employé and Autorisation.

```mermaid
classDiagram
  class Utilisateur {
    -id : int
    -nom : string
    -prenom : string
    -email : string
    -password : string
    -telephone : string
    -sexe : string
    -role : string
    +modifierProfil()
  }
  class Employe {
    -addresse : string
    -poste : string
    -date_de_naissance : date
  }
  class Administrateur {
    -company : string
    +ajouter_utilisateur()
  }
  class Conge {
    -id : string
    -type : string
    -raison : string
  }
  class Conge_Emp {
    -date_debut : date
    -date_fin : date
    +calcul_solde_conge()
  }
  class Autorisation {
    -id : string
    -raison : string
  }
  class Autorisation_Employe {
    -nbre_d_heure : int
    +calcul_solde_auto()
  }
  class Formation {
    -id : string
    -nom : string
    -description : string
    -duree : int
  }
  class Evenement {
    -id : string
    -nom : string
    -description : string
    -duree : int
  }
  Utilisateur <|-- Employe
  Utilisateur <|-- Administrateur
  Employe "1" -- "0..*" Conge : Demander
  Conge_Emp .. Employe
  Conge_Emp .. Conge
  Employe "1" -- "0..*" Autorisation
  Autorisation_Employe .. Employe
  Autorisation_Employe .. Autorisation
  Employe "*" -- "*" Formation
  Employe "*" -- "*" Evenement
  Employe "1..*" -- "1" Administrateur : ajouter
  Administrateur "0..*" -- "1" Administrateur : ajouter
```

<p class="caption">In UML the dashed line of an association class touches the middle of the association. Mermaid cannot draw that, so here it touches both classes.</p>

How to read it:

- **Demander:** an employee makes zero or more leave requests, and each request belongs to one employee. Congé_Emp holds the dates of that request and computes the balance.
- **Autorisation:** the same shape, with Autorisation_Employé holding the number of hours.
- **Formation and Evènement:** many to many. An employee follows several courses and events, and each has several employees.
- **ajouter:** one administrator adds one or more employees. The second ajouter is a **reflexive association** on Administrateur: an administrator can add other administrators ("Il peut ajouter un utilisateur").

Where the correction differs from the statement:

- The date of birth sits in Employé, not in Utilisateur. Utilisateur gains password, sexe and role; Employé gains an address.
- The matricule is the id of Utilisateur.
- The correction's Autorisation box still shows the drawing tool's placeholder `+ method(): Type`. It is left out here.
- Names here drop the accents (Employe, Conge) only because the drawing tool needs it; write them with accents on paper.

</details>

### Partie 3 : Diagrammes de séquence
topics: [sequence-diagram]

Pour s'authentifier l'utilisateur saisie son email et son mot de passe et demande de se connecter à l'application, cette demande est envoyée vers le serveur, elle sera traitée par « GestionAuth », ses coordonnées seront vérifiés, dans ce cas, une condition « alt » est présente , si l'accès à la base de données est accepté, un jeton d'authentification JWT « Token » sera créé et envoyé vers l'utilisateur, et par la suite la page d'accueil de l'application sera affichée. Sinon, un message d'erreur « nom utilisateur ou mot de passe incorrecte » sera affiché à l'utilisateur.

Pour ajouter un employé, l'administrateur va remplir le formulaire pour ajouter un employé, du côté Frontend, une vérification des champs établis. Après la validation des champs. Une requête va traiter par la classe Control « GestionUsers » et l'ajout de cet utilisateur dans la base de données va être assuré par la méthode « addUser ». Dans le cas de réussir, l'utilisateur sera ajouté. Sinon un message d'erreur « échec d'ajout ».

Pour supprimer un employé, L'administrateur sélectionne une liste des employés. Une requête de demande liste va connecter à la base pour afficher la liste. L'admin choisit l'utilisateur à supprimer. Après avoir confirmé la suppression d'un utilisateur, l'administrateur clique sur continuer. Une requête va traiter par la classe Control « GestionUsers » qui va assurer la suppression de cet utilisateur dans la base de données par la méthode « deleteUser ». Un message de confirmation sera affiché à l'administrateur.

Représenter les diagrammes de séquences correspondant aux fonctionnalités suivantes :

1. Diagramme de séquence du cas d'utilisation « s'authentifier ».
2. Diagramme de séquence de sous cas d'utilisation « ajouter un employé ».
3. Diagramme de séquence de sous cas d'utilisation « supprimer un employé ».

<details><summary>Solution</summary>

This solution follows the teacher's correction. Each diagram uses three kinds of object, each with its own symbol in the correction:

- **Boundary** (a circle with a bar on its left): the page the user sees, like `:Connexion`.
- **Control** (a circle with an arrow on top): the class that handles the request, like `:GestionAuth`.
- **Entity** (a circle on a line): the stored data, like `:BDUsers`.

**1. S'authentifier.**

```mermaid
sequenceDiagram
  actor U as :Utilisateur
  participant C as :Connexion (boundary)
  participant G as :GestionAuth (control)
  participant B as :BDUsers (entity)
  U->>C: 1 : saisir identifiant utilisateur
  C-->>U: 2 : identifiant utilisateur affiché
  U->>C: 3 : saisir mot de passe
  C-->>U: 4 : mot de passe affiché
  U->>C: 5 : se connecter
  C->>G: 6 : envoyer la requête
  G->>B: 7 : vérifier l'identité
  B->>B: 8 : traitement
  alt accès refusé
    B-->>G: 9 : message d'erreur
    G-->>U: 10 : réafficher l'interface d'authentification
  else accès accepté
    B-->>U: 11 : rediriger vers la page d'accueil
  end
```

- The correction writes no guards on the alt. The guards here come from the statement ("si l'accès à la base de données est accepté ... sinon").
- The statement asks for a JWT token, created and sent to the user. The correction does not draw it. If you add it, it goes in the accepted part, from GestionAuth to the user, before the redirect.

**2. Ajouter un employé.**

```mermaid
sequenceDiagram
  actor A as :Administrateur
  participant P as :AdminPage (boundary)
  participant G as :GestionUsers (control)
  participant B as :BDUsers (entity)
  A->>P: 1 : remplir le formulaire
  P->>P: 2 : vérifier les champs
  alt champs invalide
    P-->>A: 3 : message d'erreur
  else champs valide
    P->>G: 4 : envoyer la requête
    G->>B: 5 : addUser(user)
    alt échec
      B-->>A: 6 : message d'erreur (échec d'ajout)
    else réussir
      B-->>A: 7 : ajout réussi
    end
  end
```

- **Nested alt.** The first alt checks the fields on the page (Frontend). The second, inside [champs valide], checks whether the database insert worked.

**3. Supprimer un employé.**

```mermaid
sequenceDiagram
  actor A as :Administrateur
  participant L as :ListeEmployés (boundary)
  participant G as :GestionUsers (control)
  participant B as :BDUsers (entity)
  A->>L: 1 : sélectionner liste employés
  L->>G: 2 : demander la liste
  G->>B: 3 : select()
  B-->>G: 4 : liste employés
  G-->>L: 5 : afficher liste
  L-->>A: 6 : liste affichée
  A->>L: 7 : sélectionner employé
  L-->>A: 8 : employé sélectionné
  A->>L: 9 : cliquer sur delete
  L-->>A: 10 : confirmation de suppression affichée
  L->>G: 11 : envoyer la requête
  G->>B: 12 : deleteUser()
  alt confirmé
    B-->>A: 13 : suppression réussie
  else non confirmé
    L-->>A: 14 : liste employés affichée
  end
```

- The correction starts the numbering again at 3 after message 6. The numbers here run 1 to 14 without repeats.

**One point to know.** In this correction the database answers the actor directly (ajout réussi, suppression réussie, rediriger vers la page d'accueil). In the teacher's 2024 and 2025 corrections, the answer goes back through the controller to the interface, and only the interface talks to the actor. That second way keeps the actor talking only to the interface, which is the safer habit to copy.

</details>
