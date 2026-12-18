---
id: uml-2025-exam
subject: uml-design
type: past-exam
kind: exam
year: 2025
session: January
duration_min: 90
lang: fr
source: ISIMM L2 Info, exam of 10/01/2025 (read from a scan, solutions written for this app)
---

## Terms

enchaînement nominal :: nominal flow (main scenario)
retrait d'espèces :: cash withdrawal
guichetier :: bank teller
valider le compte :: validate the account
système central :: central system
suffisamment approvisionné :: with enough funds
effectue le débit :: debits (takes money from) the account
délivrer le montant :: give out the amount
tour des blancs / noirs :: white's / black's turn
échec et mat :: checkmate
pat :: stalemate
égalité :: draw
aéroport de départ / d'arrivée :: departure / arrival airport
escale :: stopover
vol :: flight
réservation :: booking
fiche de réparation :: repair sheet
chef d'atelier :: workshop manager
sous garantie :: under warranty
assurance :: insurance
adhérent :: library member
prêt :: loan
retard :: delay, overdue
suspendre :: to suspend
bibliothécaire :: librarian
comptoir :: desk

### Exercice 1 : Diagramme de séquence
topics: [sequence-diagram]

La rubrique d'enchaînement nominal du cas d'utilisation « retrait d'espèces » contient les éléments suivants :

1. Le guichetier saisit le numéro de compte du client ;
2. L'application valide le compte auprès du système central ;
3. Le guichetier demande un retrait de 100 dinars ;
4. Le système guichet interroge le système central pour s'assurer que le compte est suffisamment approvisionné ;
5. Le système central effectue le débit du compte ;
6. En retour, le système notifie au guichetier qu'il peut délivrer le montant demandé.

**Question** : Donner le diagramme de séquences associé à cette description textuelle.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

There are three participants: the actor Guichetier, the system Guichet (the application), and the Système central, which is a secondary actor called by the system. Each numbered step becomes one or more messages.

```mermaid
sequenceDiagram
  actor G as Guichetier
  participant S as Système guichet
  participant C as Système central
  G->>S: saisirNumeroCompte(numero)
  S->>C: validerCompte(numero)
  C-->>S: compteValide
  G->>S: demanderRetrait(100)
  S->>C: verifierSolde(numero, 100)
  C-->>S: soldeSuffisant
  S->>C: debiter(numero, 100)
  C-->>S: debitEffectue
  S-->>G: delivrerMontant(100)
```

Notes:

- Steps 4 and 5 are two messages to the central system: first a balance check, then the debit.
- If the account is invalid or the balance is too low, an `alt` fragment would show the error branch. The nominal flow has none.

</details>

### Exercice 2 : Diagramme états/transitions
topics: [state-activity-diagrams]

Considérons une classe **Partie** dont la responsabilité est de gérer le déroulement d'une partie de jeu d'échecs. Cette classe peut être dans deux états : le tour des blancs, le tour des noirs. Les événements à prendre en considération sont :

- un déplacement de pièces de la part du joueur noir ;
- un déplacement de pièces de la part du joueur blanc ;
- la demande de prise en compte d'un échec et mat par un joueur. S'il est validé par la classe Partie, un échec et mat assure la victoire du dernier joueur. Dans ce cas, une activité « noirsGagnants » ou « blancsGagnants » selon le cas est déclenchée (appel de méthode) ;
- la demande de prise en compte d'un pat qui mène aussi à une fin de partie, avec une égalité. Dans ce cas, une activité « égalité » est déclenchée.

**Question** : Donner le diagramme d'états/transitions associé à la classe Partie.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

The game starts with white's turn. A move by the current player gives the turn to the other player. A validated checkmate or a stalemate ends the game and runs an activity.

```mermaid
stateDiagram-v2
  [*] --> TourBlancs
  TourBlancs --> TourNoirs : deplacementBlanc
  TourNoirs --> TourBlancs : deplacementNoir
  TourBlancs --> [*] : echecEtMat [valide] / blancsGagnants
  TourNoirs --> [*] : echecEtMat [valide] / noirsGagnants
  TourBlancs --> [*] : pat / egalite
  TourNoirs --> [*] : pat / egalite
```

Reading a transition: `event [guard] / action`. The guard `[valide]` means the checkmate is accepted by the class Partie. If it is not valid, the state does not change.

</details>

### Exercice 3 : Diagramme de classe
topics: [class-diagram]

Des interviews d'experts métier ont permis de mettre en évidence les éléments suivants :

- Un vol a un aéroport de départ et un aéroport d'arrivée ;
- Un vol a une heure de départ et une heure d'arrivée, ainsi qu'une date de départ et d'arrivée ;
- Un vol peut comporter des escales dans des aéroports ;
- Les escales interviennent dans un ordre déterminé ;
- Une escale a une heure d'arrivée et une heure de départ ;
- Chaque aéroport a un nom ;
- On peut ouvrir (et fermer) à la réservation chacun des vols.

**Question 1** : Proposer un diagramme de classe qui contient une classe association.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

A stopover links one flight and one airport, and it has its own data (arrival time, departure time, order). So `Escale` is an **association class** between `Vol` and `Aeroport`.

```mermaid
classDiagram
  class Vol {
    heureDepart
    heureArrivee
    dateDepart
    dateArrivee
    reservationOuverte
    ouvrir()
    fermer()
  }
  class Aeroport {
    nom
  }
  class Escale {
    ordre
    heureArrivee
    heureDepart
  }
  Vol "*" --> "1" Aeroport : depart
  Vol "*" --> "1" Aeroport : arrivee
  Vol "*" -- "*" Aeroport : escales
  Escale .. Vol
  Escale .. Aeroport
```

Points to mention:

- The two airports of a flight are two associations with roles `depart` and `arrivee`, each with multiplicity 1.
- The stopovers are ordered. The attribute `ordre` in `Escale` (or the constraint `{ordered}` on the association) shows it.
- Opening and closing booking are operations of `Vol`, and a Boolean attribute keeps the state.

</details>

### Exercice 4 : Diagramme d'activité
topics: [state-activity-diagrams]

Pour créer une fiche de réparation, le chef d'atelier saisit les critères de recherche de voitures dans le système. Le logiciel de gestion des réparations lui donne la liste des voitures correspondant aux critères entrés. Si la voiture existe, le chef d'atelier va sélectionner la voiture. Le logiciel va, ensuite, fournir les informations sur le véhicule. Si la voiture est sous garantie, le chef devra saisir la date de demande de réparation. Si la voiture n'existe pas, le chef va saisir les informations concernant ce nouveau véhicule. Dans tous les cas, le chef d'atelier devra saisir la date de réception et de restitution. Si le dommage de la voiture est payé par l'assurance, le logiciel va fournir une liste d'assurances au chef d'atelier. Ce dernier sélectionnera l'assurance adéquate. Enfin, le logiciel enregistre la fiche de réparation.

**Question** : Créer un diagramme d'activité pour le use case « Créer une fiche de réparation ».

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

Follow the text from top to bottom. Each "if" becomes a decision diamond. "In all cases" means the branches meet again before the next step.

```mermaid
flowchart TD
  S((Début)) --> A[Saisir les critères de recherche]
  A --> B[Afficher la liste des voitures]
  B --> D1{La voiture existe ?}
  D1 -- oui --> C[Sélectionner la voiture]
  C --> E[Afficher les informations du véhicule]
  E --> D2{Sous garantie ?}
  D2 -- oui --> F[Saisir la date de demande de réparation]
  D2 -- non --> G[Saisir les dates de réception et de restitution]
  F --> G
  D1 -- non --> H[Saisir les informations du nouveau véhicule]
  H --> G
  G --> D3{Dommage payé par l'assurance ?}
  D3 -- oui --> I[Afficher la liste des assurances]
  I --> J[Sélectionner l'assurance]
  J --> K[Enregistrer la fiche de réparation]
  D3 -- non --> K
  K --> Z((Fin))
```

</details>

### Exercice 5 : Diagrammes de séquence
topics: [sequence-diagram]

On s'intéresse au cas d'utilisation **Emprunter** qui utilise les cas **Vérifier retard** et **Suspendre** d'un logiciel de gestion de bibliothèque. Le diagramme de classe de l'application comprend les classes : adhérent, livre et prêt.

**Scénario Vérifier retard** : l'application vérifie s'il y a un retard dans les prêts de l'adhérent :

1. Elle récupère tous les prêts de l'adhérent ;
2. Pour chaque prêt, elle vérifie si la date de retour est dépassée ;
3. Si une date est dépassée, elle fixe le statut de l'adhérent à suspendu.

**Scénario Emprunter** :

1. L'adhérent se présente au comptoir et la bibliothécaire saisit la fonctionnalité pour emprunter un livre de l'application.
2. D'abord, il faut vérifier si l'adhérent a le droit d'emprunter des livres : est-ce qu'il est déjà suspendu, est-ce qu'il peut encore emprunter des livres ?
3. Ensuite, il faut vérifier si le livre est disponible.
4. Vérifier s'il y a des retards et faire la mise à jour éventuelle de statut de l'adhérent.
5. Si tout va bien, on crée un nouveau prêt avec la date de prêt et la date de retour, associé avec l'adhérent et le livre choisi.
6. On rend le livre indisponible.
7. On incrémente le nombre de livres empruntés par l'adhérent.

**Question 1** : Faire les diagrammes de séquence pour le cas d'utilisation Vérifier retard.
**Question 2** : Faire les diagrammes de séquence pour le cas d'utilisation Emprunter.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

This is a **design-level** diagram: the messages inside the system are operations of the classes `Adherent`, `Livre` and `Pret`. A message to an object is an operation of the class of that object.

**Question 1: Vérifier retard.**

```mermaid
sequenceDiagram
  participant A as a : Adherent
  participant P as p : Pret
  A->>A: getPrets()
  loop pour chaque prêt
    A->>P: estEnRetard()
    P-->>A: vrai ou faux
    opt retard
      A->>A: setStatut(suspendu)
    end
  end
```

The member asks for its loans, then asks each loan whether its return date has passed. If one is late, the member sets its own status to suspended. The loop is a `loop` fragment and the test is an `opt` fragment.

**Question 2: Emprunter.** The `ref` fragment reuses the diagram of Question 1.

```mermaid
sequenceDiagram
  actor B as Bibliothécaire
  participant S as Système
  participant A as a : Adherent
  participant L as l : Livre
  participant P as p : Pret
  B->>S: emprunter(idAdherent, idLivre)
  S->>A: peutEmprunter()
  A-->>S: oui ou non
  alt adhérent autorisé
    S->>L: estDisponible()
    L-->>S: oui ou non
    alt livre disponible
      S->>A: verifierRetard()
      Note over S,A: ref Vérifier retard
      A-->>S: statut à jour
      opt adhérent non suspendu
        S->>P: creer(dateRetour, a, l)
        S->>L: setDisponible(faux)
        S->>A: incrementerNbEmprunts()
        S-->>B: prêt enregistré
      end
    else livre indisponible
      S-->>B: livre indisponible
    end
  else adhérent non autorisé
    S-->>B: emprunt refusé
  end
```

`peutEmprunter()` covers the two checks of step 2: the member is not already suspended, and has not reached the maximum number of loans. After the late-loan check, the status may have changed to suspended, so the loan is created only if the member is still allowed.

</details>
