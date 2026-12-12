---
id: uml-2026-ds-raik
subject: uml-design
type: past-exam
kind: ds
year: 2026
session: March (2ème CPI, same teacher)
duration_min: 60
lang: fr
source: ISIMM, DS Conception Orientée Objet of 11/03/2026, Dr. Raik Aissaoui. Given to the 2nd year CPI class, but it is your teacher's style. Questions from the file, solutions written for this app.
sources:
  - title: DS UML 2026 (énoncé)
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

**1. Actors.**

- **Collaborateur** and **Gestionnaire de Stock**: primary actors (they start the use cases). Both are users who must log in, so you can generalise them into an abstract actor **Utilisateur**.
- **Annuaire LDAP**: a secondary actor, an external system that validates new accounts.

**2. Use cases.** Decide each relation from the key words:

- "doivent obligatoirement s'authentifier": every use case **includes** S'authentifier.
- "S'ils ne possèdent pas de compte": S'inscrire **extends** S'authentifier (condition: no account).
- "ajouter, retirer, modifier": special cases of Gérer le catalogue (generalisation or extend).
- "consulte la liste ... et peut les valider ou les refuser": Traiter les demandes **includes** Consulter les demandes en attente; Valider and Refuser **extend** it.

```mermaid
flowchart LR
  U([Utilisateur])
  C([Collaborateur]) -- generalisation --> U
  G([Gestionnaire de Stock]) -- generalisation --> U
  L([Annuaire LDAP])
  subgraph Système de gestion des emprunts
    AUTH(S'authentifier)
    INS(S'inscrire)
    CAT(Consulter le catalogue)
    DEM(Effectuer une demande d'emprunt)
    HIS(Consulter l'historique)
    ANN(Annuler une demande)
    GCAT(Gérer le catalogue)
    ADD(Ajouter un équipement)
    DEL(Retirer du matériel)
    MOD(Modifier une fiche technique)
    TRT(Traiter les demandes d'emprunt)
    LIST(Consulter les demandes en attente)
    VAL(Valider une demande)
    REF(Refuser une demande)
  end
  C --- CAT
  C --- DEM
  C --- HIS
  C --- ANN
  G --- GCAT
  G --- TRT
  INS -. extend .-> AUTH
  INS --- L
  CAT -. include .-> AUTH
  DEM -. include .-> AUTH
  HIS -. include .-> AUTH
  ANN -. include .-> AUTH
  GCAT -. include .-> AUTH
  TRT -. include .-> AUTH
  ADD -- generalisation --> GCAT
  DEL -- generalisation --> GCAT
  MOD -- generalisation --> GCAT
  TRT -. include .-> LIST
  VAL -. extend .-> TRT
  REF -. extend .-> TRT
```

On paper, put a condition note on Annuler une demande ("demande non validée") and on Refuser ("matériel indisponible ou quota dépassé"). The LDAP actor is drawn on the right, linked to S'inscrire.

</details>

### Partie 2 : Diagramme de classes (8 points)
topics: [class-diagram]

L'application gère des Utilisateurs. Il existe deux types d'utilisateurs : le Collaborateur (identifiant, nom, prénom, email, mot de passe, fonction, numéro de bureau) et le Gestionnaire (identifiant, nom, prénom, email, mot de passe, niveau d'accès 1, 2 ou 3, matricule technique).

Chaque Collaborateur est rattaché à un Service (code service, libellé). Un Service est composé de plusieurs Collaborateurs, un Collaborateur ne travaille que dans un seul Service.

Chaque Matériel est identifié par un numéro de série, une marque, un modèle et un état (neuf, bon, usé). Chaque Matériel appartient à une Catégorie (ID, désignation). Une catégorie regroupe plusieurs matériels.

Un Collaborateur peut effectuer plusieurs Emprunts. Un Emprunt concerne un seul Matériel. Chaque Emprunt a une date de début, une date de fin prévue, une date de retour effective et un statut (en attente, validé, clôturé). Le Gestionnaire valide l'Emprunt.

Créez le diagramme de classes UML.

<details><summary>Solution</summary>

The shared attributes go up into an abstract class **Utilisateur**. Collaborateur and Gestionnaire inherit from it and keep only their own attributes.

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
    -numBureau : int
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
    -numSerie : String
    -marque : String
    -modele : String
    -etat : Etat
  }
  class Categorie {
    -id : String
    -designation : String
  }
  class Emprunt {
    -dateDebut : Date
    -dateFinPrevue : Date
    -dateRetourEffective : Date
    -statut : Statut
  }
  Utilisateur <|-- Collaborateur
  Utilisateur <|-- Gestionnaire
  Service "1" o-- "1..*" Collaborateur : est composé de
  Categorie "1" -- "0..*" Materiel : regroupe
  Collaborateur "1" -- "0..*" Emprunt : effectue
  Emprunt "0..*" -- "1" Materiel : concerne
  Gestionnaire "0..1" -- "0..*" Emprunt : valide
```

Notes on the choices:

- "Un Service est composé de plusieurs Collaborateurs": an **aggregation** (hollow diamond on Service). Not a composition: a collaborator still exists if the service is closed.
- Gestionnaire is `0..1` on "valide", because a loan that is still "en attente" has no validator yet.
- Etat (neuf, bon, usé) and Statut (en attente, validé, clôturé) can be `<<enumeration>>` classes.

</details>

### Partie 3 : Diagramme d'objets (4 points)
topics: [object-diagram]

Le collaborateur Mohamed Ben Said (identifiant : medsaid, email : mohamed.bensaid@entreprise.com, mot de passe : \*\*\*, fonction : Ingénieur, numéro de bureau : 101) travaille dans le service R&D (code : SRD, libellé : Recherche et Développement).

Il a effectué une demande d'emprunt pour un ordinateur portable Dell XPS 13 (numéro de série : DELL-XPS-001, état : neuf), catégorie "Laptop" (ID : CAT1, désignation : Ordinateur portable).

L'emprunt a été validé par le gestionnaire Ahmed Ben Salah (matricule technique : G123, niveau d'accès : 2), date de début le 10/02/2026, date de fin prévue le 17/03/2026, pas encore de date de retour effective, statut "validé".

Construisez le diagramme d'objets UML correspondant.

<details><summary>Solution</summary>

Every name is `instance : Class`, underlined on paper. No methods, no multiplicities, no inheritance arrow.

```mermaid
flowchart LR
  M["<u>medsaid : Collaborateur</u><br/>identifiant = medsaid<br/>nom = Ben Said<br/>prenom = Mohamed<br/>email = mohamed.bensaid@entreprise.com<br/>motDePasse = ***<br/>fonction = Ingénieur<br/>numBureau = 101"]
  S["<u>srd : Service</u><br/>codeService = SRD<br/>libelle = Recherche et Développement"]
  E["<u>e1 : Emprunt</u><br/>dateDebut = 10/02/2026<br/>dateFinPrevue = 17/03/2026<br/>statut = validé"]
  D["<u>dell : Materiel</u><br/>numSerie = DELL-XPS-001<br/>marque = Dell<br/>modele = XPS 13<br/>etat = neuf"]
  C["<u>cat1 : Categorie</u><br/>id = CAT1<br/>designation = Ordinateur portable"]
  A["<u>ahmed : Gestionnaire</u><br/>nom = Ben Salah<br/>prenom = Ahmed<br/>matriculeTechnique = G123<br/>niveauAcces = 2"]
  S --- M
  M --- E
  E --- D
  D --- C
  A --- E
```

`dateRetourEffective` is left out: the object is partially defined, which is allowed. Each link matches an association of Partie 2.

</details>
