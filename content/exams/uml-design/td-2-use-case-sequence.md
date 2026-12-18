---
id: uml-td2
subject: uml-design
type: past-exam
kind: td
year: 2026
session: TD 2
duration_min: 90
lang: fr
source: ISIMM L2 Info, TD 2 "Conception des systèmes d'information" 2025/2026 (questions from the printed sheet; exercise 1 follows the teacher's correction, diagrams of exercises 2 to 4 redrawn for this app)
---

## Terms

cas d'utilisation :: use case
description textuelle :: textual description
scénario nominal :: main scenario (nominal path)
scénario alternatif / exception :: alternative scenario / exception
précondition / postcondition :: precondition / postcondition
acteur principal :: primary actor
diagramme de séquence système :: system sequence diagram (actor and system only)
commande client :: customer order
ordre de fabrication :: manufacturing order
ordre de paiement :: payment order
rupture de stock :: out of stock
paiement refusé :: payment declined
lecteur / bibliothécaire :: library member / librarian
prêt en retard :: overdue loan
emprunt :: loan (a borrowed book)

### Exercice 1 : Description textuelle de cas d'utilisation
topics: [use-case-diagram]

Réécrire les cas d'utilisation suivants en respectant les recommandations d'écriture : (1) « Remplacer sa photo » ; (2) « Transférer de compte à compte ».

<details><summary>Solution</summary>

**Writing rules used:** one numbered step per action, always "the actor does X" or "the system does Y" in the active voice, no "go to step N" jumps in the main scenario (jumps go in the alternative scenarios), and a header with actor, goal, precondition and postcondition.

**1. Use case: replace one's photo**

- **Primary actor:** employee. **Goal:** change the photo stored in the organisation directory.
- **Precondition:** the user has a valid account. **Postcondition:** the photo in the directory is replaced.

Main scenario:

1. The user starts the photo replacement.
2. The system asks for login and password.
3. The user enters them.
4. The system checks them.
5. The system shows the current photo.
6. The user picks a new photo with a file explorer or a drop-down list.
7. The system receives the new photo.
8. The system checks the format and size.
9. The system replaces the old photo by the new one.
10. The system confirms that the operation succeeded.

Alternative scenarios: **4a. Wrong credentials:** the system refuses access and asks again, back to step 2. **8a. Invalid format:** the system tells the user, who chooses another photo, back to step 6.

**2. Use case: transfer from account to account**

- **Primary actor:** client. **Goal:** transfer money to another account.
- **Precondition:** the client has a valid active account, and the destination account is valid.
- **Postcondition:** the amount is moved and both balances are updated.

Main scenario:

1. The client asks for a transfer.
2. The system authenticates the client and lists the client's accounts.
3. The client selects the source account.
4. The system shows its balance.
5. The client enters the amount.
6. The client gives the destination account number.
7. The system checks that the amount is not above the balance.
8. The system asks for confirmation.
9. The client confirms.
10. The system performs the transfer, updates both balances and shows the new balance.
11. The system offers another transfer. If the client accepts, back to step 3.

Alternative scenarios: **2a. Authentication failed:** the system asks again. **7a. Insufficient balance:** the system informs the client, who changes the amount, back to step 5. **9a. Not confirmed:** the transfer is cancelled and the system returns to the account list.

</details>

### Exercice 2 : Logiciel de gestion commerciale (MBA)
topics: [sequence-diagram, use-case-diagram]

L'entreprise MBA de meubles en bois et acier veut un logiciel de gestion commerciale : l'agent commercial enregistre la commande client (et le client s'il est nouveau) ; le chef de service étudie la commande, établit un contrat (convention si montant <= 70 000, marché sinon), établit un ordre de fabrication exporté vers le logiciel de production, importe l'état de production et établit un ordre de paiement pour la comptabilité ; chaque mois l'agent édite des états statistiques pour le directeur ; le chef de service peut faire toutes les opérations de l'agent ; toutes les opérations nécessitent une authentification. Établir les diagrammes de séquence acteur/système pour les cas d'utilisation importants.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

**Actors:** commercial agent, service head (who inherits everything the agent can do), director, and the external systems production software and accounting.

**Use cases:** authenticate, register a customer order, establish a contract, create a manufacturing order, import the production state and create the payment order, edit monthly statistics.

**System sequence diagram, authenticate:**

```mermaid
sequenceDiagram
  actor U as Agent or service head
  participant S as Commercial system
  U->>S: login, password
  alt valid
    S-->>U: access granted
  else invalid
    S-->>U: error message
  end
```

**System sequence diagram, register a customer order:**

```mermaid
sequenceDiagram
  actor A as Commercial agent
  participant S as Commercial system
  A->>S: enter customer identity
  alt new customer
    S-->>A: customer not found
    A->>S: create customer
    S-->>A: customer saved
  end
  A->>S: enter order lines
  S-->>A: order total
  A->>S: validate order
  S-->>A: order saved with number
```

**System sequence diagram, establish the contract (service head):**

```mermaid
sequenceDiagram
  actor C as Service head
  participant S as Commercial system
  C->>S: choose an order
  S-->>C: order details and amount
  alt amount <= 70 000
    C->>S: create convention
  else amount > 70 000
    C->>S: create marche
  end
  S-->>C: contract saved
  C->>S: create manufacturing order
  S-->>C: order saved and exported to production
```

The import of the production state and the payment order follow the same pattern: the service head triggers the import, the system gets the production state from the production software, then the service head creates the payment order which is sent to accounting. The inheritance "service head does everything the agent does" is shown in the use case diagram by a generalisation arrow from service head to agent.

</details>

### Exercice 3 : Passer une commande en ligne
topics: [sequence-diagram]

Un site e-commerce permet de commander des produits. Cas d'utilisation « Passer une commande » avec les acteurs client, système e-commerce, système de paiement et service de livraison. Étapes : sélection des produits, validation du panier (vérification des stocks), identification et adresse de livraison, paiement, confirmation de la commande, préparation de la livraison. Établir le diagramme de séquence, avec la gestion des erreurs : produit en rupture de stock ou paiement échoué.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

```mermaid
sequenceDiagram
  actor C as Client
  participant S as E-commerce system
  participant DB as Database
  participant P as Payment system
  participant L as Delivery service
  C->>S: add products to cart
  C->>S: validate cart
  S->>DB: check stock
  DB-->>S: availability
  alt a product is out of stock
    S-->>C: out of stock, change the cart
  else all available
    C->>S: identify and give delivery address
    C->>S: choose payment method and pay
    S->>P: process payment
    alt payment declined
      P-->>S: refused
      S-->>C: payment failed, try another method
    else payment accepted
      P-->>S: confirmation
      S->>DB: update order state
      S-->>C: order confirmation
      S->>L: delivery information
      L-->>S: shipment prepared
    end
  end
```

Points to mention: the stock check happens **before** payment, so that nobody pays for a product that does not exist. The two error cases use an `alt` fragment with a guard on each branch. After a failed payment the client may retry, so the order stays pending and no delivery request is sent.

</details>

### Exercice 4 : Emprunter un livre
topics: [sequence-diagram]

Un lecteur emprunte un livre : il se connecte avec son identifiant, parcourt et choisit un livre, le système vérifie la disponibilité, le bibliothécaire valide l'emprunt qui est enregistré. Au retour, le bibliothécaire valide le retour et met à jour l'inventaire. Modéliser aussi la vérification des prêts en retard : si le lecteur a des livres en retard, le système refuse l'emprunt et informe le bibliothécaire.

<details><summary>Solution</summary>

*No teacher's correction was found for this exercise, so this answer follows only what the course slides teach.*

```mermaid
sequenceDiagram
  actor R as Lecteur
  actor B as Bibliothecaire
  participant S as Library system
  participant DB as Database
  R->>S: login
  S->>DB: check member exists
  DB-->>S: member found
  S-->>R: access granted
  R->>S: choose a book
  S->>DB: check overdue loans of the member
  DB-->>S: overdue list
  alt member has overdue books
    S-->>R: loan refused
    S-->>B: notify the librarian
  else no overdue book
    S->>DB: check book availability
    DB-->>S: available or not
    alt book available
      S-->>B: loan request to validate
      B->>S: validate the loan
      S->>DB: record the loan
      S-->>R: loan confirmed
    else not available
      S-->>R: book not available
    end
  end
  Note over R,B: Later, when the book comes back
  R->>B: bring back the book
  B->>S: validate the return
  S->>DB: close the loan and update the inventory
  S-->>B: return confirmed
```

Notice the overdue check comes before the availability check, because it is a reason to refuse the loan whatever the book is.

</details>
