---
id: uml-td3
subject: uml-design
type: past-exam
kind: td
year: 2026
session: TD 3
duration_min: 90
lang: fr
source: ISIMM L2 Info, TD N°3 "Diagramme de séquence", 2026-2027. Questions from the sheet. Solutions follow the teacher's correction.
sources:
  - title: TD 3 Diagramme de séquence (correction)
    url: https://drive.google.com/file/d/1owmi3Pe7Q8-ZwGz2hLsBQga0kaR99vMq/view
---

## Terms

système de réservation :: booking system
système de paiement :: payment system
base de données des vols :: flights database
billets électroniques :: e-tickets
panier d'achat :: shopping cart
serveur de paiement :: payment server
serveur de messagerie :: messaging server
transmettre :: forward
livreur :: delivery driver
base de données des chambres :: rooms database
indisponibilité :: unavailability

### Exercice 1 : Système de réservation en ligne
topics: [sequence-diagram]

Imaginez un système de réservation en ligne pour des vols d'avion. Créez un diagramme de séquence montrant le processus de réservation d'un vol par un utilisateur.

Acteurs : Utilisateur, Système de réservation, Système de paiement, Base de données des vols.

Scénario principal :

1. L'utilisateur se connecte au système de réservation.
2. L'utilisateur appuyer sur « Réserver vol ».
3. Le système affiche tous les vols.
4. L'utilisateur sélectionne un vol.
5. Le système vérifie la disponibilité.
6. Si le vol est disponible, l'utilisateur fournit les informations de paiement, sinon un message d'erreur d'indisponibilité sera affiché à l'utilisateur.
7. Le système de paiement traite la transaction.
8. Confirmation de la réservation.
9. Le système de réservation envoie les billets électroniques.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
sequenceDiagram
  actor U as Utilisateur
  participant R as Système de Réservation
  participant B as Base de données des vols
  participant P as Système de paiement
  U->>R: Se connecter
  R->>U: Afficher la page d'accueil
  U->>R: Cliquer sur « Réserver un vol »
  R->>B: Chercher les vols disponibles
  B-->>R: Liste des vols
  R->>U: Afficher les vols disponibles
  U->>R: Sélectionner un vol
  R->>B: Vérifier la disponibilité du vol
  alt Vol disponible
    B-->>R: Vol disponible
    R->>U: Demander les informations de paiement
    U->>R: Fournir les informations de paiement
    R->>P: Traiter la transaction
    P-->>R: Paiement confirmé
    R->>B: Mettre à jour la réservation
    B-->>R: Réservation mise à jour
    R->>U: Confirmation de la réservation
    R->>U: Envoyer les billets électroniques
  else Vol indisponible
    B-->>R: Vol indisponible
    R->>U: Afficher le message d'erreur
  end
```

- "Si ... sinon" in step 6 gives one `alt` with two guards: [Vol disponible] and [Vol indisponible].
- The database's answer (disponible or indisponible) opens each part of the alt, because the answer is what decides the branch.
- The correction adds a step the text implies: after payment, the system updates the booking in the database.

</details>

### Exercice 2 : Traitement de paiement en ligne
topics: [sequence-diagram]

Modélisez le processus de traitement d'un paiement en ligne pour un site de commerce électronique. Incluez l'interaction entre l'utilisateur, le panier d'achat, le serveur de paiement et la confirmation de la transaction.

Acteurs : Utilisateur, Panier d'achat, Interface de paiement, Serveur de paiement.

Scénario principal :

1. L'utilisateur ajoute des articles au panier.
2. L'utilisateur appuie sur le bouton « Payer » pour accéder à la page de paiement qui nécessite une authentification.
3. Le panier d'achat envoie les informations de commande à l'interface de paiement.
4. L'interface de paiement demande les détails de paiement à l'utilisateur.
5. L'utilisateur fournit les informations de paiement.
6. Le serveur de paiement traite la transaction.
7. Confirmation de la transaction.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
sequenceDiagram
  actor U as Utilisateur
  participant PA as Panier d'achat
  participant IP as Interface de paiement
  participant SP as Serveur de paiement
  alt encore des articles
    U->>PA: 1 Ajouter des articles au panier
    PA->>PA: 2 Mettre à jour le panier
  end
  U->>PA: 3 Appuyer sur le bouton « Payer »
  create participant IA as Interface d'authentification
  PA->>IA: 4 Afficher interface
  IA->>U: 5 demander info d'authentification
  U-->>IA: 6 s'authentifier
  destroy IA
  IA-->>PA: 7 authentification confirmée
  PA->>IP: 8 envoyer les infos de commande
  IP->>U: 9 demander les détails de paiement
  U-->>IP: 10 fournir les infos de paiement
  IP->>SP: 11 envoyer les infos de paiement
  SP->>SP: 12 Traiter transaction
  SP-->>IP: 13 confirmer la transaction
  IP-->>PA: 14 mise à jour des ventes
  IP-->>U: 15 Transaction confirmée
```

- **Creation and destruction.** "Nécessite une authentification" gives a new object, Interface d'authentification. It is created by message 4 (its box starts at the arrow) and destroyed after message 7 (a cross ends its lifeline). The slides draw both this way.
- **Dashed arrows from the user.** Messages 6 and 10 are the user's answers to requests 5 and 9, so the correction draws them as returns.
- **The alt around steps 1 and 2.** The correction frames them in `alt [encore des articles]`, with one part. By the slides, an alt with one part and no else is an `opt`, and a part that repeats ("tant que") is a `loop`. In an exam, `loop [encore des articles]` says "the user can add several articles" most clearly.

</details>

### Exercice 3 : Messagerie instantanée
topics: [sequence-diagram]

Modélisez l'échange de messages entre deux utilisateurs sur une plateforme de messagerie instantanée. Montrez comment les messages sont envoyés, reçus et affichés par les utilisateurs.

Acteurs : Utilisateur 1, Utilisateur 2, Serveur de messagerie.

Scénario principal :

1. Les deux utilisateurs se connectent à la plateforme.
2. Utilisateur 1 envoie un message.
3. Le serveur de messagerie transmet le message à Utilisateur 2.
4. Utilisateur 2 reçoit le message et envoie une réponse.
5. Le serveur de messagerie transmet la réponse à Utilisateur 1.
6. La conversation continue.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
sequenceDiagram
  actor U1 as Utilisateur 1
  participant S as Serveur de Messagerie
  actor U2 as Utilisateur 2
  U1->>S: Se connecter
  S-->>U1: Confirmation de connexion
  U2->>S: Se connecter
  S-->>U2: Confirmation de connexion
  alt *continue
    U1->>S: Envoyer message
    S->>U2: Transmettre message
    U2->>U2: Afficher message reçu
    U2->>S: Envoyer réponse
    S->>U1: Transmettre réponse
    U1->>U1: Afficher réponse reçue
  end
```

- The two users are both actors: one on the left, one on the right, with the server between them. They never talk to each other directly.
- **The repeat.** "La conversation continue" means the exchange repeats. The correction writes the guard `[*continue]`: the star is the slides' sign for iteration (`*[cond] message()`). With the fragments of the slides, the same thing is `loop [conversation continue]`.

</details>

### Exercice 4 : Système de traitement de commande d'un restaurant
topics: [sequence-diagram]

Acteurs : Client, interface de commande, Système de commande, Restaurant, Livreur.

Scénario principal :

1. Le client passe une commande.
2. Le système de commande reçoit la commande.
3. Le système transmet la commande au restaurant.
4. La cuisine du restaurant prépare la commande, si la commande est prête, le restaurant envoie une notification au système de commande.
5. Le système notifie le livreur.
6. Le livreur récupère la commande auprès du restaurant.
7. Le livreur livre la commande au client.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
sequenceDiagram
  actor C as Client
  participant I as Interface de Commande
  participant S as Système de Commande
  participant R as Restaurant
  actor L as Livreur
  C->>I: Passe la commande
  I->>S: Transmet la commande
  S->>R: Transmet la commande
  R->>R: Prépare la commande
  R->>S: Envoie notification de commande prête
  S->>L: Notifie le livreur
  L->>R: Récupère la commande
  R->>L: Remet la commande
  L->>C: Livre la commande
```

- The correction draws no fragment for "si la commande est prête": the notification is simply sent once the self-message Prépare la commande ends. If you want to show the condition, an `opt [commande prête]` around the notification is the slides' notation.
- The correction adds Remet la commande, the restaurant's answer when the driver collects the order.

</details>

### Exercice 5 : Système de réservation d'hôtel
topics: [sequence-diagram]

Modélisez le processus de réservation d'une chambre d'hôtel en ligne. Incluez l'interaction entre l'utilisateur, le système de réservation, la base de données des chambres disponibles et la confirmation de la réservation.

Acteurs : Client, interface de réservation, Système de réservation, Base de données des chambres.

Scénario principal :

1. Le client s'authentifie à la plateforme de réservation.
2. Le client appuie sur « Rechercher chambre » pour rechercher des chambres disponibles.
3. Le système de réservation vérifie la disponibilité.
4. Si la chambre est disponible, le client sélectionne une chambre et fournie ses informations personnelles, sinon un message d'indisponibilité de chambre.
5. Le système enregistre la réservation.
6. Le système envoie une confirmation au client par email.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
sequenceDiagram
  actor C as Client
  participant I as Interface de Réservation
  participant S as Système de Réservation
  participant B as Base de données des Chambres
  C->>I: S'authentifier
  I->>S: Authentifier le client
  S->>S: Vérifier les informations du client
  C->>I: Appuyer sur « Rechercher Chambre »
  I->>S: Demander recherche de chambres
  S->>B: Vérifier disponibilité des chambres
  B->>S: Retourner état de disponibilité
  alt Chambre Disponible
    S->>I: Afficher chambres disponibles
    I->>C: Afficher les chambres
    C->>I: Sélectionner une chambre et fournir les informations personnelles
    I->>S: Envoyer la chambre sélectionnée et les informations
    S->>S: Enregistrer la réservation
    S->>B: MAJ la BaseChambres
    S->>C: Envoyer l'email de confirmation
  else Chambre Indisponible
    S->>I: Afficher l'indisponibilité de la chambre
    I->>C: Afficher message d'indisponibilité
  end
```

- The client talks only to the interface. The interface passes each request to the system, and the system is the only one that talks to the database.
- The email goes straight from the system to the client, because an email does not go through the booking screen.

</details>
