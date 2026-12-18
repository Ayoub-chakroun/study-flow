---
id: uml-2026-exam-cpi-reservation
subject: uml-design
type: past-exam
kind: exam
year: 2026
session: May (2ème CPI, same teacher)
duration_min: 90
lang: fr
source: ISIMM, Examen principal Conception Orientée Objet of 14/05/2026, 2ème CPI, Dr. Raik Aissaoui. Given to another class, but it is your teacher's style. Questions from the file. Solutions checked against the teacher's correction.
sources:
  - title: Exam UML 2026, réservation de cours en ligne (énoncé et correction)
    url: https://drive.google.com/file/d/1o7Y3A2AzwmUzg9kdKAlm825USKwkO8gQ/view
---

## Terms

réservation de cours en ligne :: online course booking
apprenant :: learner
Responsable pédagogique :: course manager
formateur :: trainer
prérequis :: prerequisites
taux de remplissage :: fill rate
annuler une réservation :: cancel a booking
réservations passées / futures :: past / upcoming bookings
examiner les demandes :: review the requests
valider ou rejeter :: accept or reject
critères de recherche :: search criteria
message d'indisponibilité :: "nothing available" message
notification d'échec :: failure notice
non-présence :: no-show
couloirs (swimlanes) :: swimlanes

### Partie 1 : Diagramme de cas d'utilisation (6 points)
topics: [use-case-diagram]

**Étude de cas : un système de réservation de cours en ligne (plateforme de formation).** Le processus de réservation de cours en ligne pour une plateforme de formation vise à optimiser l'accès aux formations disponibles, à garantir la planification des séances pour les apprenants et à faciliter la gestion des inscriptions.

Élaborez un diagramme de cas d'utilisation représentant les interactions entre les acteurs suivants : Apprenant, Responsable pédagogique.

L'Apprenant peut consulter le système pour rechercher des cours, en filtrant par date, par formateur, par catégorie ou par niveau. Après avoir lancé la recherche, l'apprenant sélectionne un cours adapté à ses besoins et envoie une demande de réservation, en spécifiant éventuellement des prérequis ou des besoins particuliers. Si l'apprenant ne peut pas suivre le cours, il a la possibilité d'annuler sa réservation. Ce cas d'utilisation permet de libérer une place pour d'autres apprenants. L'apprenant peut consulter ses réservations passées ainsi que ses réservations futures, afin de suivre son historique de formation et de planifier de nouvelles inscriptions.

Le Responsable pédagogique, acteur clé dans le processus de gestion des cours : il examine les demandes de réservation reçues et les valide ou les rejette, en vérifiant la disponibilité des places et la conformité avec les prérequis. Il peut générer des rapports et des statistiques sur le taux de remplissage des cours, la satisfaction des apprenants et la performance des formateurs, pour améliorer l'offre de formation. Le Responsable pédagogique peut gérer les informations sur les cours : ajouter de nouveaux cours, mettre à jour les horaires, les capacités, les descriptions, et assigner les formateurs.

<details><summary>Solution</summary>

This solution follows the teacher's correction. It uses only generalisations: the statement never asks to log in, and no step is optional or always included.

- Apprenant: Rechercher des cours, Réserver un cours, Annuler une réservation, Consulter ses réservations.
- "ses réservations passées ainsi que ses réservations futures": two kinds of Consulter ses réservations.
- "les valide ou les rejette": Valider and Rejeter are kinds of Examiner les demandes.
- "rapports ... sur le taux de remplissage, la satisfaction ... et la performance": three kinds of Générer des rapports et statistiques.
- "ajouter ..., mettre à jour ..., assigner les formateurs": three kinds of Gérer les cours.

```mermaid
flowchart LR
  A([Apprenant])
  R([Responsable pédagogique])
  subgraph Système de réservation de cours en ligne
    RECH(Rechercher des cours)
    RES(Réserver un cours)
    ANN(Annuler une réservation)
    CONS(Consulter ses réservations)
    FUT(Consulter réservations futures)
    PAS(Consulter réservations passées)
    EXA(Examiner les demandes)
    REJ(Rejeter une réservation)
    VAL(Valider une réservation)
    GEN(Générer des rapports et statistiques)
    RPF(Rapport performance des formateurs)
    RSA(Rapport satisfaction des apprenants)
    RTR(Rapport taux de remplissage des cours)
    GC(Gérer les cours)
    ASS(Assigner un formateur)
    MAJ(Mettre à jour les détails d'un cours)
    AJ(Ajouter un cours)
  end
  A --- RECH
  A --- RES
  A --- ANN
  A --- CONS
  R --- EXA
  R --- GEN
  R --- GC
  FUT -- generalisation --> CONS
  PAS -- generalisation --> CONS
  REJ -- generalisation --> EXA
  VAL -- generalisation --> EXA
  RPF -- generalisation --> GEN
  RSA -- generalisation --> GEN
  RTR -- generalisation --> GEN
  ASS -- generalisation --> GC
  MAJ -- generalisation --> GC
  AJ -- generalisation --> GC
```

The filters (date, formateur, catégorie, niveau) are details of Rechercher des cours. The correction does not turn them into use cases.

</details>

### Partie 2 : Diagramme de séquence (6 points)
topics: [sequence-diagram]

Pour le cas d'utilisation « Réserver un cours en ligne », concevez le diagramme de séquence détaillant les interactions entre l'Apprenant, l'Interface de réservation, le Système de réservation (Serveur) et la base de données « Cours », incluant la recherche de cours disponibles, la sélection d'un cours et la confirmation de la réservation.

1. **Recherche des cours disponibles.** L'apprenant démarre le processus de réservation en spécifiant la date, l'heure, la catégorie ou le formateur souhaité. Le système reçoit les critères de recherche et commence à chercher les cours correspondant à ces critères dans la base de données.
2. **Interaction avec le système de réservation.** Le système interagit avec sa base de données pour récupérer les cours disponibles. Le système retourne à l'apprenant la liste des cours disponibles, sinon un message d'indisponibilité.
3. **Sélection d'un cours.** L'apprenant examine la liste des cours disponibles et sélectionne celui qui convient le mieux à ses besoins. L'apprenant remplit un formulaire de demande de réservation pour le cours choisi, en spécifiant les détails (nom, email, éventuels prérequis, etc.).
4. **Confirmation de la réservation.** Le système reçoit la demande de réservation de l'apprenant et vérifie les informations saisies. Si le cours est toujours disponible (place restante) et les informations valides, le système confirme la réservation et envoie une notification à l'apprenant indiquant que la réservation a été effectuée avec succès. L'apprenant reçoit la confirmation de réservation contenant les détails du cours (titre, date, heure, formateur, lien de connexion, etc.). En cas d'indisponibilité (plus de places ou conflit d'horaire avec une autre réservation de l'apprenant), le système envoie une notification d'échec et propose des alternatives.

<details><summary>Solution</summary>

This solution follows the teacher's correction. There are four lifelines: the actor, the interface (a boundary object), the reservation system (a control object) and the database (an entity).

```mermaid
sequenceDiagram
  actor A as Apprenant
  participant I as Interface de réservation
  participant S as Système de réservation
  participant B as BD Cours
  A->>I: spécifierCritères(date, heure, catégorie, formateur)
  I->>S: rechercherCours(critères)
  S->>B: queryCoursDisponibles(critères)
  B-->>S: retourneListeCours()
  S-->>I: afficherListeCours(liste)
  I-->>A: présenterListeCours()
  A->>I: sélectionnerCours(idCours)
  A->>I: remplirFormulaire(détails)
  I->>S: soumettreDemande(demande)
  S->>B: vérifierDisponibilité(idCours, date, heure)
  B-->>S: disponible (true/false)
  alt disponible et valide
    S->>B: enregistrerRéservation(demande)
    B-->>S: confirmationEnregistrement()
    S-->>I: confirmerRéservation(numéro, détails)
    I-->>A: afficherConfirmation()
  else non disponible ou invalide
    S-->>I: notifierÉchec(raison)
    I-->>A: afficherErreur()
  end
```

- Solid arrows are calls. Dashed arrows are returns.
- One alt fragment covers the two outcomes of point 4. The guards are in square brackets on paper: [disponible et valide] and [non disponible ou invalide].
- The correction does not draw a fragment for "sinon un message d'indisponibilité" in point 2. It only shows the case where a list comes back.
- On paper, draw the interface with the boundary symbol, the system with the control symbol and BD Cours as a database, as the correction does.

</details>

### Partie 3 : Diagramme d'état-transition (4 points)
topics: [state-activity-diagrams]

Modélisez l'état d'une réservation de cours dans le système. Créez un diagramme d'état-transition décrivant les différents états d'une réservation (En attente, Confirmée, Suivie, Annulée, Terminée) et les transitions entre ces états.

- La transition de l'état « En attente » à « Confirmée » se produit lorsque le responsable pédagogique valide la demande ou que le système confirme automatiquement (place disponible).
- Une réservation « Confirmée » devient « Suivie » lorsque l'apprenant assiste effectivement au cours (par exemple, à l'heure de début).
- Une fois le cours terminé, la réservation passe à l'état « Terminée ».
- Si l'apprenant annule sa réservation avant le début du cours, la réservation passe de « En attente » ou « Confirmée » à « Annulée ».
- Si l'apprenant ne se connecte pas dans un délai spécifié après le début du cours, la réservation peut passer de « Confirmée » à « Annulée » (non-présence).

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
stateDiagram-v2
  [*] --> En_attente
  En_attente --> Confirmee : validation / place disponible
  En_attente --> Annulee : annulation par apprenant
  Confirmee --> Suivie : début du cours
  Confirmee --> Annulee : annulation avant début / non-présence
  Suivie --> Terminee : fin du cours
  Terminee --> [*]
  Annulee --> [*]
  state "Confirmée" as Confirmee
  state "Annulée" as Annulee
  state "Terminée" as Terminee
```

- Both Terminée and Annulée lead to the final state: the booking's life ends there.
- In these labels the slash means "or". In UML notation a slash starts an action (event / action), so you can write "ou" instead to avoid confusion.

</details>

### Partie 4 : Diagramme d'activité (4 points)
topics: [state-activity-diagrams]

Élaborez le diagramme d'activité, en utilisant les couloirs (swimlanes), décrivant le processus de réservation d'un cours en ligne.

1. **Consultation de la disponibilité d'un cours.** L'apprenant lance la recherche d'un cours en spécifiant la date, l'heure et la catégorie. Le système vérifie la disponibilité des cours pour les critères spécifiés.
2. **Affichage des cours disponibles.** Le système retourne à l'apprenant une liste des cours disponibles pour la période demandée ou un message d'erreur en cas d'indisponibilité.
3. **Réservation du cours sélectionné.** L'apprenant sélectionne un cours parmi ceux disponibles et envoie une demande de réservation en fournissant ses coordonnées et éventuels prérequis. Le système vérifie les informations fournies par l'apprenant.
4. **Confirmation de la réservation.** Si les informations sont correctes et que le cours est toujours disponible : le système confirme la réservation, une notification est envoyée à l'apprenant pour confirmer la réservation, et une fois la réservation confirmée, l'activité se termine. Si les informations sont incomplètes ou incorrectes, ou si le cours n'est plus disponible : le système génère un message d'erreur pour informer l'apprenant, et l'apprenant peut ajuster ses informations ou choisir un autre cours disponible.

<details><summary>Solution</summary>

This solution follows the teacher's correction. Two swimlanes, Apprenant and Système, and two decisions.

```mermaid
flowchart TD
  subgraph Apprenant
    START((début)) --> L1[Lancer recherche]
    L1 --> L2[Saisir date, heure, catégorie]
    C1[Consulter la liste] --> C2[Choisir un cours]
    C2 --> C3[Remplir formulaire de réservation]
    MC[Modifier les critères de recherche]
    RC[Recevoir confirmation] --> FIN(((fin)))
    MI[Modifier les informations ou choisir un autre cours]
  end
  subgraph Système
    V1[Vérifier disponibilité des cours] --> D1{Liste de cours trouvée ?}
    D1 -- oui --> R1[Retourner la liste des cours disponibles]
    D1 -- non --> R2[Retourner message d'indisponibilité]
    R2 --> R3[Afficher « Aucun cours disponible »]
    V2[Vérifier les informations] --> D2{Informations correctes et place encore disponible ?}
    D2 -- oui --> OK1[Confirmer la réservation]
    OK1 --> OK2[Envoyer notification de succès]
    D2 -- non --> KO1[Générer message d'erreur]
    KO1 --> KO2[Envoyer notification d'échec]
  end
  L2 --> V1
  R1 --> C1
  R3 --> MC
  MC -- retour à la saisie des critères --> L2
  C3 --> V2
  OK2 --> RC
  KO2 --> MI
  MI -- retour à la consultation de la liste --> C1
```

- Each decision diamond has one guard per exit: oui and non.
- The correction writes the two loops as boxes "Retour à la saisie des critères" and "Retour à la consultation de la liste". Here they are drawn as arrows back to those actions, which says the same thing.
- The error message in the correction reads in full: "informations incomplètes/incorrectes ou plus de place".

</details>
