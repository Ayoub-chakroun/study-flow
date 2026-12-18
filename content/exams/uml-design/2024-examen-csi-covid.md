---
id: uml-2024-exam-csi-covid
subject: uml-design
type: past-exam
kind: exam
year: 2024
session: January (2ème LSI, Faculté des Sciences de Gafsa, same teacher)
duration_min: 90
lang: fr
source: Faculté des Sciences de Gafsa, Examen principal S1 Conception Système d'information, 01/2024, 2ème année LSI, Dr. Raik Aissaoui. Questions from the file. Solutions checked against the teacher's correction.
sources:
  - title: Exam CSI 2024, application Android de tests Covid-19 (énoncé)
    url: https://drive.google.com/file/d/16tGmCkSRckRuct5f8614y6a1p7K4SM0X/view
  - title: Exam CSI 2024 (correction)
    url: https://drive.google.com/file/d/1BcLEji4MIcdm-N5toWtDL0muqrIU7CJf/view
---

## Terms

tests à distance :: remote tests
centre de confinement :: quarantine centre
fiche patient :: patient record
conseils :: advice
emplacement :: location
s'inscrire :: sign up
faire un test :: take a test
modifier son état :: update their status
affecter :: assign
état de compte (activer/désactiver) :: account status (on/off)
score :: score
gestionnaire :: controller (manager object)
formulaire :: form
rubrique :: section of the app

### Partie 1 : Diagramme de cas d'utilisation
topics: [use-case-diagram]

**Étude de cas : une application Android pour les tests à distance du Covid-19.** L'application gère les tests des patients et le suivi de leur état. Elle permet de gérer les tâches du médecin et les tâches administratives, d'assurer une communication à distance entre le médecin et le patient, de mettre à jour les données pour concevoir des fichiers patients, et d'assurer une cohérence de l'information dans les centres de confinement.

Le système doit permettre aux responsables du ministère de la Santé de : Gérer compte, Gérer médecin, Gérer centre de confinement et Affecter patient tout en s'authentifiant. L'application permet aux simples visiteurs de Consulter conseils de Covid-19 et Consulter l'emplacement des centres de confinement dans la carte Google. Elle permet aux utilisateurs de S'inscrire. Le patient peut Faire test, Consulter sa fiche et Gérer son profil. Et pour le médecin, il peut aussi Gérer son profil, Consulter test patient et Modifier son état selon le résultat de test. A part le visiteur, tous les autres acteurs ont besoin de s'authentifier pour utiliser leurs rôles.

Décrire les différentes fonctionnalités de ce système en utilisant un diagramme de cas d'utilisation.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

**Actors.** Visiteur, Utilisateur, Patient, Médecin and Administrateur (the ministry's manager).

- Utilisateur **inherits** from Visiteur: a user can do everything a visitor does, and can also sign up.
- Patient **inherits** from Utilisateur.
- Médecin **inherits** from Visiteur, not from Utilisateur. So in the correction a doctor does not sign up: the administrator creates doctors through Gérer médecin.
- Administrateur inherits from nobody.

**Use cases.** Every case except the visitor's ones and S'inscrire includes S'authentifier ("A part le visiteur, tous les autres acteurs ont besoin de s'authentifier").

```mermaid
flowchart LR
  V([Visiteur])
  U([Utilisateur]) -- generalisation --> V
  P([Patient]) -- generalisation --> U
  M([Médecin]) -- generalisation --> V
  AD([Administrateur])
  subgraph Application tests Covid-19
    MAP(Consulter map)
    CON(Consulter conseils)
    INS(S'inscrire)
    FT(Faire test)
    CF(Consulter fiche)
    GP(Gérer profil)
    CTP(Consulter test patient)
    ME(Modifier état)
    AUTH(S'authentifier)
    GC(Gérer compte)
    AP(Affecter patient)
    GM(Gérer médecin)
    GCC(Gérer centre de confinement)
  end
  V --- MAP
  V --- CON
  U --- INS
  P --- FT
  P --- CF
  P --- GP
  M --- GP
  M --- CTP
  ME -. include .-> CTP
  FT -. include .-> AUTH
  CF -. include .-> AUTH
  GP -. include .-> AUTH
  CTP -. include .-> AUTH
  GC -. include .-> AUTH
  AP -. include .-> AUTH
  GM -. include .-> AUTH
  GCC -. include .-> AUTH
  AD --- GC
  AD --- AP
  AD --- GM
  AD --- GCC
```

Points to read carefully in the correction:

- **Modifier état includes Consulter test patient.** The arrow goes from Modifier état to Consulter test patient: to change a patient's status, the doctor must first look at the test. The correction draws no line from Médecin to Modifier état.
- **Gérer profil** is one case shared by the Patient and the Médecin, with one include to S'authentifier.
- **The note.** The correction adds a note: "Si résultat de test supérieur à 40 %, système créer fiche patient". A note (a box with a folded corner) is how you write a rule that the diagram cannot show.

</details>

### Partie 2 : Diagramme de classes
topics: [class-diagram]

L'administrateur est caractérisé par un identificateur de l'administrateur, adresse électronique et mot de passe. Le médecin est caractérisé par un identificateur de médecin, numéro de carte d'identité et spécialité du médecin. Le patient est caractérisé par un identificateur de patient, numéro de carte d'identité et état de compte (activer/désactiver). Le test est caractérisé par un identificateur du test, un identificateur de patient, un identificateur de médecin et un score. La fiche du patient est caractérisée par un identificateur de fiche, un identificateur de patient, une date d'entrée du patient, une date de sortie du patient et état du patient. Le centre de confinement est caractérisé par un identificateur du centre de confinement, type de centre et adresse du centre. Question_Réponse est caractérisé par un identifiant, une date et une liste des questions.

Décrire la structure de ce système en utilisant un diagramme de classe.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
classDiagram
  class Utilisateur {
    +id_Util
    +nom_Util
    +prenom_Util
    -cin_Util
    -adresse_Util
    -Tel_Util
    -login_Util
    -mdp_Util
    +inscrire()
  }
  class Patient {
    +statut
    +Desactiver_compte()
    +Activer_compte()
    +modifier(login_util, mdp_util)
  }
  class Medecin {
    +id_Med
    -nom
    -prenom
    -cin
    -login
    -motPass
    -numTel
    -specialite
    -nb_Patient
    +ajouter()
    +supprimer()
    +Desactiver_compte()
    +modifier(login, password)
  }
  class Test {
    +id_Test
    +id_Patient
    +score
    +Creer()
  }
  class Questions_Reponse {
    +id_QR
    +date
    +Q1 ... Q7
    +R1 ... R7
    +inserer()
  }
  class Fiche_Patient {
    +id_Fiche
    +id_Test
    +id_Utilisateur
    +id_Med
    +id_Conf
    +date_Entree
    +date_sortie
    +etat_Patient
    +Creer()
    +Modifier()
  }
  class Admin {
    +id_Admin
    -login
    -motPass
  }
  class Centre_Confinement {
    +id_conf
    -type
    -adresse
    +nom_centre
    -long
    -lat
    +capacite
    +Ajouter()
    +Supprimer()
  }
  Utilisateur <|-- Patient
  Test "1..*" -- "1" Patient : passer
  Questions_Reponse "1" -- "1" Test : avoir
  Medecin "1" -- "1..*" Test : Récupérer
  Medecin "1" -- "1..*" Fiche_Patient : Gérer
  Admin "1" -- "1..*" Patient : Gérer
  Admin "1" -- "1..*" Centre_Confinement : Affecter
```

How to read the multiplicities:

- **passer:** a patient takes one or more tests, and each test belongs to one patient.
- **avoir:** each test has exactly one Questions_Réponse (the patient's answers).
- **Récupérer:** a doctor retrieves one or more tests, and each test goes to one doctor.
- **Gérer (Médecin):** a doctor manages one or more patient records.
- **Gérer (Admin):** the administrator manages one or more patients.
- **Affecter:** the administrator assigns to one or more quarantine centres.

Where the correction differs from the statement:

- **Médecin does not inherit from Utilisateur.** It has its own login and password. This matches the use case diagram, where the Médecin inherits only from Visiteur.
- **Admin** has a login and a password, and no email, though the statement gives an email.
- **Test** has no doctor id. The link to the doctor is the Récupérer association instead.
- **Fiche_Patient** is linked only to Médecin. It points to the test, the patient and the centre with ids (id_Test, id_Utilisateur, id_Conf), not with associations.
- **Questions_Réponse** lists seven questions and seven answers as attributes (Q1, R1 ... Q7, R7). The correction draws each one; they are shortened here.
- **Centre_Confinement** adds a name, a longitude and a latitude (for the map) and a capacity.
- The correction gives no types. Names here drop the accents (Medecin, Desactiver_compte) only because the drawing tool needs it; write them with accents on paper.

</details>

### Partie 3 : Diagrammes de séquence
topics: [sequence-diagram]

Pendant la phase d'authentification, l'utilisateur demande le formulaire de connexion en visitant l'interface d'authentification de l'application androïde. Puis, afin d'accéder à son espace, il doit remplir les champs en saisissant son identifiant et son mot de passe. La gestion des permissions et des rôles sera gérée automatiquement par notre système.

Afin de créer un nouvel médecin, l'administrateur (le responsable du ministère de la santé) devra accéder à son espace en s'authentifiant. Puis il doit consulter la rubrique de gestion des médecins en choisissant l'ajout d'un nouvel employé. Enfin il doit remplir et valider le formulaire.

Après l'authentification, le patient peut passer son test en répondant aux questions puis clique sur le bouton confirmer pour enregistrer ses réponses.

Après la consultation des fiches des patients, l'administrateur peut affecter ces patients à des centres de confinement selon leurs états.

Représenter les diagrammes de séquences correspondant aux fonctionnalités suivantes :

1. Diagramme de séquence du cas d'utilisation « s'authentifier ».
2. Diagramme de séquence de sous cas d'utilisation « Ajouter médecin ».
3. Diagramme de séquence « Passer test ».
4. Diagramme de séquence « Affecter patient ».

<details><summary>Solution</summary>

This solution follows the teacher's correction. All four diagrams use the same split: the actor, an interface (what the user sees), a manager (gestionnaire, the controller that checks) and an entity (the stored data).

**1. S'authentifier** (drawn for the Médecin).

```mermaid
sequenceDiagram
  actor M as : Médecin
  participant I as : Interface authentification
  participant G as : Gestionnaire authentification
  participant E as : Médecin
  M->>I: 1 : saisir login et mot de passe()
  M->>I: 2 : Valider()
  I->>G: 3 : demander authentification()
  G->>E: 4 : select()
  E-->>G: 5 : réponse
  G->>G: 6 : vérification()
  alt Non (login et mot de passe accepté ?)
    G->>I: 7 : afficher message d'erreur()
  else oui
    create participant IM as : Interface médecin
    G->>IM: 8 : afficher l'interface de médecin()
  end
```

- The second `: Médecin` (an entity, a box) is the stored doctor data. The first one is the actor.
- 5 : réponse is a return, so it is dashed.
- In the [oui] part, the doctor's home screen is created: its box starts at the arrow, not at the top.
- On paper, the correction writes the question in the alt tab (alt login et mot de passe accepté ?) and the guards [Non] and [oui] in each part. The drawing here puts both in the guard.

**2. Ajouter médecin.**

```mermaid
sequenceDiagram
  actor A as : Administrateur
  participant I as : Interface d'ajout
  participant G as : Gestionnaire d'ajout
  participant E as : Médecin
  A->>I: 1 : saisir données()
  A->>I: 2 : confirmer()
  I->>G: 3 : créer demande()
  G->>G: 4 : Vérification()
  alt non (données correct ?)
    G->>I: 5 : Respecter les règles de saisie()
  else oui
    G->>E: 6 : insérer()
    E-->>G: 7 : Réponse
    G->>I: 8 : afficher message de confirmation()
  end
```

The correction leaves the number off the last message; it is 8 here.

**3. Passer test.**

```mermaid
sequenceDiagram
  actor P as : patient
  participant I as : interface test
  participant G as : gestionnaire test
  participant T as : test
  P->>I: 1 : répondre diagnostique()
  P->>I: 2 : confirmer()
  I->>G: 3 : envoyer donnée()
  G->>G: 4 : vérification()
  alt oui (Vérification ?)
    G->>T: 5 : insérer()
    T-->>G: 6 : réponse
    G->>I: 7 : afficher message confirmation()
  else non
    G->>I: 8 : afficher message d'erreur()
  end
```

**4. Affecter patient.**

```mermaid
sequenceDiagram
  actor A as : Administrateur
  participant IL as : Interface liste patient
  participant G as : Gestionnaire affectation
  participant F as : Fiche patient
  participant C as : Centre confinement
  rect rgba(128,128,128,0.12)
    Note over A,C: ref : Consulter fiche patient
  end
  A->>IL: 1 : clic_btn affecter()
  IL->>G: 2 : Demander liste centre()
  G->>C: 3 : Select_centre()
  C-->>G: 4 : Réponse
  create participant IA as : Interface Affectation
  G->>IA: 5 : Afficher centre()
  A->>IA: 6 : Choisir centre()
  IA->>G: 7 : Affecter patient()
  G->>F: 8 : Mise à jour()
  F-->>G: 9 : Réponse
  G->>IA: 10 : Afficher message succès()
```

- **ref Consulter fiche patient.** The statement says "Après la consultation des fiches des patients". That step is its own diagram, so the correction puts a `ref` frame across all the lifelines at the top instead of redrawing it. On paper, write `ref` in the corner tab and the diagram's name in the middle.
- **Interface Affectation** is created at message 5, when the list of centres is shown.
- Assigning a patient updates the patient's record (Mise à jour on Fiche patient), which holds id_Conf in the class diagram.

</details>
