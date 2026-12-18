---
id: uml-2026-ds-coo
subject: uml-design
type: past-exam
kind: ds
year: 2026
session: March (2ème CPI, same teacher)
duration_min: 60
lang: fr
source: ISIMM, DS Conception Orientée Objet of 11/03/2026. Given to the 2nd year CPI class, but it is your teacher's style. Questions from the file. Solutions checked against the teacher's correction.
sources:
  - title: DS COO 2026 (énoncé et correction)
    url: https://drive.google.com/file/d/1b4iR-c3-RwBaZefxICR2rNPyCIVbtdBW/view
---

## Terms

emprunt :: loan, borrowing
matériel :: equipment
collaborateur :: employee
gestionnaire de stock :: stock manager
parc informatique :: IT equipment pool
fiche technique :: spec sheet
demande en attente :: pending request
quota :: allowance, limit
s'authentifier :: log in
formulaire d'inscription :: sign-up form
annuaire LDAP :: company directory (LDAP)
numéro de bureau :: office number
niveau d'accès :: access level
matricule :: staff number
libellé :: label, name
numéro de série :: serial number
état (neuf, bon, usé) :: condition (new, good, worn)
date de retour effective :: actual return date
statut :: status
diagramme d'objets :: object diagram

### Partie 1 : Diagramme de cas d'utilisation (8 points)
topics: [use-case-diagram]

Le Gestionnaire de Stock est responsable du parc informatique. Il peut gérer le catalogue du matériel (ajouter de nouveaux équipements, retirer du matériel défectueux, modifier les fiches techniques). Il doit également traiter les demandes d'emprunt : il consulte la liste des demandes en attente et peut les valider ou les refuser si le matériel n'est pas disponible ou si l'employé a dépassé son quota.

Le Collaborateur peut consulter le catalogue pour voir le matériel disponible. Il peut effectuer une demande d'emprunt en précisant les dates souhaitées. Il peut consulter l'historique de ses emprunts passés et annuler une demande tant qu'elle n'a pas encore été validée par le gestionnaire.

Pour utiliser l'application, le Collaborateur et le Gestionnaire de Stock doivent obligatoirement s'authentifier. S'ils ne possèdent pas de compte, ils doivent remplir un formulaire d'inscription. La validation finale de la création du compte est effectuée automatiquement par un acteur externe : l'Annuaire LDAP de l'entreprise.

1. Identifiez les acteurs du système.
2. Elaborez le diagramme de cas d'utilisation.

<details><summary>Solution</summary>

This solution follows the teacher's correction of this DS.

**1. Actors.**

- **Collaborateur** and **Gestionnaire de Stock**: primary actors. They start the use cases.
- **Annuaire LDAP**: a secondary actor. It is an outside system that validates new accounts.

The correction draws no abstract actor Utilisateur. Each of the two actors is linked to its own cases.

**2. Use cases.** Decide each relation from the key words:

- "doivent obligatoirement s'authentifier": every main use case **includes** S'authentifier.
- "S'ils ne possèdent pas de compte, ils doivent remplir un formulaire d'inscription": S'inscrire is a use case of its own, linked to both actors.
- "La validation finale ... par l'Annuaire LDAP": LDAP is linked to S'inscrire. The correction writes "valide" on that line.
- "ajouter, retirer, modifier": Ajouter, Retirer and Modifier are **generalisations** of Gérer le catalogue (kinds of managing).
- "il consulte la liste des demandes en attente et peut les valider ou les refuser": Valider and Refuser are **generalisations** of Traiter les demandes. Each of them **includes** Consulter les demandes en attente, because you must see the list before you decide.

```mermaid
flowchart LR
  C([Collaborateur])
  G([Gestionnaire de Stock])
  L([Annuaire LDAP])
  subgraph Système
    AUTH(S'authentifier)
    INS(S'inscrire)
    CAT(Consulter le catalogue)
    DEM(Effectuer une demande d'emprunt)
    HIS(Consulter l'historique des emprunts)
    ANN(Annuler une demande)
    GCAT(Gérer le catalogue)
    ADD(Ajouter un équipement)
    DEL(Retirer du matériel)
    MOD(Modifier une fiche technique)
    TRT(Traiter les demandes)
    LIST(Consulter les demandes en attente)
    VAL(Valider une demande)
    REF(Refuser une demande)
  end
  C --- CAT
  C --- DEM
  C --- HIS
  C --- ANN
  C --- INS
  G --- GCAT
  G --- TRT
  G --- INS
  INS -- valide --- L
  CAT -. include .-> AUTH
  DEM -. include .-> AUTH
  HIS -. include .-> AUTH
  ANN -. include .-> AUTH
  GCAT -. include .-> AUTH
  TRT -. include .-> AUTH
  ADD -- generalisation --> GCAT
  DEL -- generalisation --> GCAT
  MOD -- generalisation --> GCAT
  VAL -- generalisation --> TRT
  REF -- generalisation --> TRT
  VAL -. include .-> LIST
  REF -. include .-> LIST
```

Points to know about the teacher's correction:

- Only Gérer le catalogue and Traiter les demandes include S'authentifier. The correction notes that the parent includes authentication, so its children do too.
- In the correction, the include arrows are drawn from S'authentifier to each case. The slides draw an include arrow from the base case to the case it needs, so draw them the way shown here.
- The correction also draws Consulter les demandes en attente as a third child of Traiter les demandes. If you copy the correction exactly, add that generalisation too.

</details>

### Partie 2 : Diagramme de classes (8 points)
topics: [class-diagram]

L'application gère des Utilisateurs. Il existe deux types d'utilisateurs : le Collaborateur (identifiant, nom, prénom, email, mot de passe, fonction, numéro de bureau) et le Gestionnaire (identifiant, nom, prénom, email, mot de passe, niveau d'accès 1, 2 ou 3, matricule technique).

Chaque Collaborateur est rattaché à un Service (code service, libellé). Un Service est composé de plusieurs Collaborateurs, un Collaborateur ne travaille que dans un seul Service.

Chaque Matériel est identifié par un numéro de série, une marque, un modèle et un état (neuf, bon, usé). Chaque Matériel appartient à une Catégorie (ID, désignation). Une catégorie regroupe plusieurs matériels.

Un Collaborateur peut effectuer plusieurs Emprunts. Un Emprunt concerne un seul Matériel. Chaque Emprunt a une date de début, une date de fin prévue, une date de retour effective et un statut (en attente, validé, clôturé). Le Gestionnaire valide l'Emprunt.

Créez le diagramme de classes UML.

<details><summary>Solution</summary>

This solution follows the teacher's correction of this DS. The shared attributes go up into an abstract class **Utilisateur**. Collaborateur and Gestionnaire inherit from it and keep only their own attributes.

```mermaid
classDiagram
  class Utilisateur {
    <<abstract>>
    -identifiant : String
    -nom : String
    -prenom : String
    -email : String
    -motDePasse : String
  }
  class Collaborateur {
    -fonction : String
    -numeroBureau : String
  }
  class Gestionnaire {
    -niveauAcces : int
    -matriculeTechnique : String
  }
  class Service {
    -codeService : String
    -libelle : String
  }
  class Materiel {
    -numeroSerie : String
    -marque : String
    -modele : String
    -etat : String
  }
  class Categorie {
    -id : String
    -designation : String
  }
  class Emprunt {
    -dateDebut : Date
    -dateFinPrevue : Date
    -dateRetourEffective : Date
    -statut : String
  }
  Utilisateur <|-- Collaborateur
  Utilisateur <|-- Gestionnaire
  Collaborateur "0..*" -- "1" Service : travaille dans
  Collaborateur "1" -- "0..*" Emprunt : effectue
  Gestionnaire "1" -- "0..*" Emprunt : valide
  Emprunt "0..*" -- "1" Materiel : concerne
  Materiel "0..*" -- "1" Categorie : appartient à
```

How to read the multiplicities:

- "un Collaborateur ne travaille que dans un seul Service": `1` on the Service side. A service has many collaborators, so `0..*` on the other side.
- "Un Emprunt concerne un seul Matériel": `1` on Materiel. One piece of equipment can be borrowed many times, so `0..*` on Emprunt.
- "Le Gestionnaire valide l'Emprunt": the correction puts `1` on Gestionnaire.
- The correction uses plain associations everywhere. It draws no aggregation between Service and Collaborateur.

</details>

### Partie 3 : Diagramme d'objets (4 points)
topics: [object-diagram]

Le collaborateur Mohamed Ben Said (identifiant : medsaid, email : mohamed.bensaid@entreprise.com, mot de passe : \*\*\*, fonction : Ingénieur, numéro de bureau : 101) travaille dans le service R&D (code : SRD, libellé : Recherche et Développement).

Il a effectué une demande d'emprunt pour un ordinateur portable Dell XPS 13 (numéro de série : DELL-XPS-001, état : neuf), catégorie "Laptop" (ID : CAT1, désignation : Ordinateur portable).

L'emprunt a été validé par le gestionnaire Ahmed Ben Salah (matricule technique : G123, niveau d'accès : 2), date de début le 10/02/2026, date de fin prévue le 17/03/2026, pas encore de date de retour effective, statut "validé".

Construisez le diagramme d'objets UML correspondant.

<details><summary>Solution</summary>

This solution follows the structure of the teacher's correction. Every name is `instance : Class`, underlined on paper. There are no methods, no multiplicities and no inheritance arrow.

```mermaid
flowchart TD
  M["<u>medsaid : Collaborateur</u><br/>identifiant = medsaid<br/>nom = Ben Said<br/>prenom = Mohamed<br/>email = mohamed.bensaid@entreprise.com<br/>motDePasse = ***<br/>fonction = Ingénieur<br/>numeroBureau = 101"]
  S["<u>srd : Service</u><br/>codeService = SRD<br/>libelle = Recherche et Développement"]
  E["<u>e1 : Emprunt</u><br/>dateDebut = 10/02/2026<br/>dateFinPrevue = 17/03/2026<br/>dateRetourEffective = null<br/>statut = validé"]
  A["<u>ahmed : Gestionnaire</u><br/>nom = Ben Salah<br/>prenom = Ahmed<br/>niveauAcces = 2<br/>matriculeTechnique = G123"]
  D["<u>dell : Materiel</u><br/>numeroSerie = DELL-XPS-001<br/>marque = Dell<br/>modele = XPS 13<br/>etat = neuf"]
  C["<u>cat1 : Categorie</u><br/>id = CAT1<br/>designation = Ordinateur portable"]
  M -- travaille dans --> S
  M -- effectue --> E
  E -- validé par --> A
  E -- concerne --> D
  D -- appartient à --> C
```

Each link matches an association of Partie 2, and carries its name. "Pas encore de date de retour effective" becomes `dateRetourEffective = null`, as in the correction.

The correction itself uses other values (a collaborator named Jean Dupont, dates in March 2026, an identifiant and an email for the manager). Those are not in the statement, so this solution keeps the statement's values.

</details>
