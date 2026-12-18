---
id: uml-td5
subject: uml-design
type: past-exam
kind: td
year: 2026
session: TD 5
duration_min: 90
lang: fr
source: ISIMM L2 Info, TD N°5 "Diagramme d'activité", 2026-2027. Questions from the sheet. Solutions follow the teacher's correction.
sources:
  - title: TD 5 Diagramme d'activité (correction)
    url: https://drive.google.com/file/d/1etELCG8_yJmFLDYOJFu4_qco_Rm8BmlP/view
---

## Terms

critères de recherche :: search criteria
disponibilité :: availability
numéro de réservation :: booking number
rupture de stock :: out of stock
réapprovisionnement :: restocking
emballage :: packing
expédition :: shipping
informations de suivi :: tracking information
pénalités en cas de retard :: late fees
solvabilité :: creditworthiness
antécédents financiers :: credit history
débloquer les fonds :: release the funds
chef de projet :: project manager
clôture :: closing
couloir (swimlane) :: swimlane (one column per actor)

### Exercice 1 : Système de réservation de billets en ligne
topics: [state-activity-diagrams]

Créez un diagramme d'activité pour le processus de réservation de billets en ligne pour un système de réservation de billets d'avion, de train ou de spectacle. Incluez des étapes telles que la recherche de disponibilité, la sélection des billets, le paiement et la confirmation de la réservation.

- **Recherche de disponibilité :** l'utilisateur entre les critères de recherche (destination, date, nombre de billets, etc.). Le système recherche la disponibilité en fonction des critères.
- **Sélection des billets :** le système affiche les options disponibles. L'utilisateur sélectionne les billets et les ajoute au panier.
- **Paiement :** l'utilisateur procède au paiement en fournissant les détails de paiement. Le système vérifie et confirme le paiement.
- **Confirmation de la réservation :** le système génère un numéro de réservation. Le système envoie une confirmation à l'utilisateur.

<details><summary>Solution</summary>

This solution follows the teacher's correction. Two swimlanes, Utilisateur and Système.

```mermaid
flowchart TD
  subgraph U["Utilisateur"]
    S((début)) --> M1{" "}
    M1 --> A1[Saisir les critères de recherche<br/>destination, date, nombre de billets]
    A4[Sélectionner les billets] --> A5[Ajouter les billets au panier]
    A5 --> M2{" "}
    M2 --> A6[Saisir les détails de paiement]
    A11[Recevoir la confirmation] --> F(((fin)))
  end
  subgraph SY["Système"]
    A2[Rechercher la disponibilité] --> D1{Billets disponibles ?}
    D1 -- oui --> A3[Afficher les options disponibles]
    A7[Vérifier le paiement] --> D2{Paiement accepté ?}
    D2 -- oui --> A8[Confirmer le paiement]
    A8 --> A9[Générer un numéro de réservation]
    A9 --> A10[Envoyer la confirmation à l'utilisateur]
  end
  A1 --> A2
  D1 -- non --> M1
  A3 --> A4
  A6 --> A7
  D2 -- non --> M2
  A10 --> A11
```

- **Two loops back.** If no ticket is free, the user searches again. If the payment is refused, the user types the details again. Each loop goes back to a **merge** (an empty diamond) just before the action that repeats, as the correction draws it. The slides call such a loop an *itération*.
- Each decision has two guards, [oui] and [non].
- The text does not say what happens when nothing is available; the correction chooses to loop back to the search.

</details>

### Exercice 2 : Processus de gestion des commandes
topics: [state-activity-diagrams]

Élaborez un diagramme d'activité pour le processus de gestion des commandes dans une entreprise. Ce processus pourrait inclure les étapes telles que la réception de la commande, la vérification de la disponibilité des produits, la préparation de la commande, l'emballage, l'expédition et la mise à jour des informations de suivi.

- **Réception de la commande :** le système reçoit une nouvelle commande.
- **Vérification de la disponibilité des produits :** le système vérifie si les produits sont en stock.
- **Préparation de la commande :** les articles sont retirés du stock pour la commande. La commande est préparée pour l'expédition.
- **Emballage :** les articles sont emballés conformément aux normes.
- **Expédition :** la commande est expédiée à l'adresse de livraison.
- **Mise à jour des informations de suivi :** le système met à jour les informations de suivi pour la commande.

<details><summary>Solution</summary>

This solution follows the teacher's correction. The correction adds a lane, **Logistique**, for the physical work (taking items, packing, shipping), and a branch the text does not give: what happens when a product is out of stock.

```mermaid
flowchart TD
  subgraph SY["Système"]
    S((début)) --> A1[Recevoir la nouvelle commande]
    A1 --> A2[Vérifier la disponibilité des produits]
    A2 --> D1{Tous les produits en stock ?}
    D1 -- non --> N1[Notifier le client<br/>rupture de stock]
    N1 --> N2[Mettre la commande en attente<br/>de réapprovisionnement]
    N2 --> F1(((fin)))
    A7[Mettre à jour les informations de suivi] --> F2(((fin)))
  end
  subgraph LO["Logistique"]
    A3[Retirer les articles du stock] --> A4[Préparer la commande pour l'expédition]
    A4 --> A5[Emballer les articles selon les normes]
    A5 --> A6[Expédier la commande à l'adresse de livraison]
  end
  D1 -- oui --> A3
  A6 --> A7
```

- **Two final nodes.** The out-of-stock branch ends on its own. A diagram can have several final nodes; the whole activity stops at the first one reached.
- The lanes say who does each action: the software (Système) or the warehouse (Logistique).

</details>

### Exercice 3 : Système de gestion de bibliothèque
topics: [state-activity-diagrams]

Élaborez un diagramme d'activité pour le système de gestion de bibliothèque. Ce diagramme pourrait montrer les activités impliquées dans l'emprunt d'un livre, telles que la recherche du livre, la vérification de la disponibilité, l'emprunt, le retour du livre, les pénalités en cas de retard, etc.

- **Recherche du livre :** l'utilisateur recherche le livre par titre, auteur, etc.
- **Vérification de la disponibilité :** le système vérifie si le livre est disponible.
- **Emprunt du livre :** l'utilisateur emprunte le livre.
- **Retour du livre :** l'utilisateur retourne le livre à la bibliothèque.
- **Pénalités en cas de retard :** le système calcule les pénalités si le livre est retourné en retard.

<details><summary>Solution</summary>

This solution follows the teacher's correction. Two lanes: Adhérent (the member) and Système.

```mermaid
flowchart TD
  subgraph AD["Adhérent"]
    S((début)) --> M1{" "}
    M1 --> A1[Rechercher un livre<br/>titre, auteur...]
    A3[Emprunter le livre]
    A6[Retourner le livre à la bibliothèque]
    A8[Payer la pénalité]
  end
  subgraph SY["Système"]
    A2[Vérifier la disponibilité du livre] --> D1{Livre disponible ?}
    A4[Enregistrer l'emprunt<br/>date du jour + date de retour prévue] --> A5[Mettre le livre à l'état « emprunté »]
    D2{Retour en retard ?}
    D2 -- oui --> A7[Calculer les pénalités]
    M2{" "} --> A9[Enregistrer le retour du livre]
    A9 --> A10[Rendre le livre disponible]
    A10 --> F(((fin)))
  end
  A1 --> A2
  D1 -- non --> M1
  D1 -- oui --> A3
  A3 --> A4
  A5 --> A6
  A6 --> D2
  A7 --> A8
  A8 --> M2
  D2 -- non --> M2
```

- **Decision, then merge.** "Si le livre est retourné en retard" opens a decision. The late path has two actions (calculate, pay); the on-time path has none. A **merge** joins them before Enregistrer le retour, so the rest is drawn once.
- **Loop on availability.** If the book is not available, the member searches again (back to the merge at the top).
- The correction adds actions the text implies: recording the loan with its dates, and setting the book's state.

</details>

### Exercice 4 : Processus de demande de prêt bancaire
topics: [state-activity-diagrams]

Élaborez un diagramme d'activité représentant le processus de demande de prêt bancaire. Incluez des étapes telles que la soumission de la demande, l'évaluation de la solvabilité, la vérification des antécédents financiers, l'approbation du prêt et la signature du contrat.

- **Soumission de la demande :** le demandeur soumet une demande de prêt.
- **Évaluation de la solvabilité :** la banque évalue la capacité de remboursement du demandeur.
- **Vérification des antécédents financiers :** la banque vérifie l'historique financier du demandeur.
- **Approbation du prêt :** la banque approuve ou rejette la demande de prêt.
- **Signature du contrat :** si approuvé, le demandeur signe le contrat de prêt.

<details><summary>Solution</summary>

This solution follows the teacher's correction. Two lanes, Demandeur and Banque, and one **fork and join**.

```mermaid
flowchart TD
  subgraph DE["Demandeur"]
    S((début)) --> A1[Soumettre la demande de prêt]
    R1[Recevoir la notification de rejet] --> F1(((fin)))
    A6[Signer le contrat de prêt]
  end
  subgraph BA["Banque"]
    FK[fork] --> A2[Évaluer la solvabilité<br/>capacité de remboursement]
    FK --> A3[Vérifier les antécédents financiers]
    A2 --> JN[join]
    A3 --> JN
    JN --> D1{Solvabilité et antécédents OK ?}
    D1 -- oui --> A4[Approuver la demande de prêt]
    D1 -- non --> A5[Rejeter la demande de prêt]
    A4 --> A7[Établir le contrat de prêt]
    A8[Débloquer les fonds] --> F2(((fin)))
  end
  A1 --> FK
  A5 --> R1
  A7 --> A6
  A6 --> A8
```

<p class="caption">Mermaid has no black bar, so the nodes fork and join stand for the two thick bars.</p>

- **Why a fork.** The two checks do not depend on each other, so the bank runs them at the same time: a fork (one thick bar, one arrow in, two out). The join (a second bar, two in, one out) waits for both before the decision.
- **Fork versus decision.** After a fork, both paths run. After a decision, only one runs.
- The slides call the fork a *synchronisation disjonctive* and the join a *synchronisation conjonctive*.
- The correction adds two steps the text implies: drawing up the contract, and releasing the funds after the signature.

</details>

### Exercice 5 : Processus de gestion des tâches d'un projet
topics: [state-activity-diagrams]

Élaborez un diagramme d'activité pour le processus de gestion des tâches d'un projet. Ce diagramme pourrait comprendre des activités telles que la création des tâches, l'attribution aux membres de l'équipe, la réalisation des tâches, l'approbation et la clôture des tâches.

- **Création des tâches :** le chef de projet crée les différentes tâches du projet.
- **Attribution aux membres de l'équipe :** les tâches sont attribuées aux membres de l'équipe.
- **Réalisation des tâches :** les membres de l'équipe travaillent sur leurs tâches respectives.
- **Approbation :** les tâches approuvées passent à l'étape suivante.
- **Clôture des tâches :** les tâches terminées sont marquées comme terminées dans le système.

<details><summary>Solution</summary>

This solution follows the teacher's correction. Three lanes: Chef de projet, Membre de l'équipe and Système.

```mermaid
flowchart TD
  subgraph CP["Chef de projet"]
    S((début)) --> A1[Créer les tâches du projet]
    A1 --> A2[Attribuer les tâches aux membres de l'équipe]
    D1{Tâche approuvée ?}
    D1 -- non --> A5[Demander des corrections]
    A7[Approuver la tâche]
  end
  subgraph ME["Membre de l'équipe"]
    A3[Réaliser la tâche assignée] --> A4[Soumettre la tâche pour approbation]
    A6[Corriger et resoumettre la tâche]
  end
  subgraph SY["Système"]
    A8[Marquer la tâche comme terminée<br/>clôture] --> F(((fin)))
  end
  A2 --> A3
  A4 --> D1
  A5 --> A6
  A6 --> D1
  D1 -- oui --> A7
  A7 --> A8
```

- **The correction loop.** A refused task goes back to the member, who corrects it and submits it again, and the manager decides again. The arrow from Corriger et resoumettre goes back to the decision.
- The correction places the decision in the manager's lane, because the manager is the one who approves.

</details>
