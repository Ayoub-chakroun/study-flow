---
id: uml-td-classes
subject: uml-design
type: past-exam
kind: td
year: 2026
session: TD Diagramme de classes
duration_min: 90
lang: fr
source: ISIMM L2 Info, TD "Diagramme de classes et d'objets", 2026-2027 (the sheet is headed TD N°3, the correction file is named TD N2). Questions from the sheet. Solutions follow the teacher's correction.
sources:
  - title: TD Diagramme de classes (correction)
    url: https://drive.google.com/file/d/1fOxuWBtNLDUNN327FUNVwxMHOABkwn-M/view
---

## Terms

gestion d'inventaire :: inventory management
entrepôt :: warehouse
fournisseur :: supplier
quantité en stock :: quantity in stock
prix unitaire :: unit price
employé régulier / saisonnier :: permanent / seasonal employee
solde de congés :: leave balance
date d'embauche :: hiring date
infirmière :: nurse
rendez-vous :: appointment
immatriculation :: registration number
équipage :: crew
agent de bord :: flight attendant
salle de cours :: classroom
fiche signalétique :: personal details sheet
indice :: salary grade

### Exercice 1 : Modélisation d'un système de gestion d'inventaire

topics: [class-diagram]

Vous êtes chargés de modéliser un système de gestion d'inventaire pour une entreprise qui gère un entrepôt de produits. Le système doit suivre les produits, les fournisseurs, les commandes et les clients.

Étapes :

1. Créez une classe appelée "Produit" qui représente les produits stockés dans l'entrepôt. Ajoutez les attributs tels que le nom du produit, le numéro d'identification, la quantité en stock et le prix unitaire.
2. Créez une classe appelée "Fournisseur" pour représenter les entreprises qui fournissent les produits. Les attributs de cette classe sont le nom du fournisseur, l'adresse, le numéro de téléphone, etc.
3. Créez une classe appelée "Commande" qui représente les commandes passées par les clients. Les attributs de cette classe peuvent inclure un numéro de commande, une date de commande et le client associé.
4. Ajoutez une classe "Client" pour représenter les clients qui passent des commandes. Les attributs de cette classe sont le nom du client, l'adresse de livraison, et le numéro de téléphone.

Voici les relations entre les classes, telles que :

- Un produit peut être fourni par un fournisseur.
- Une commande peut inclure un ou plusieurs produits.
- Un client peut passer une ou plusieurs commandes.

Pour chaque classe, définissez des opérations. Par exemple, pour la classe "Produit", vous pourriez avoir une méthode pour mettre à jour la quantité en stock.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
classDiagram
  class Produit {
    +Nom : string
    +id : Int
    +qt_stock : int
    +prix_uni : int
    +maj_qt()
  }
  class Fournisseur {
    +nom : string
    +adresse : string
    +num_tel : string
    +modif_fourn()
  }
  class Commande {
    +num : int
    +date_c : Date
    +ajouter_com()
  }
  class Client {
    +nom : string
    +adresse : string
    +tel : string
    +ajouter_client()
  }
  Fournisseur "1" -- "1..*" Produit : fournir
  Commande "1" o-- "1..*" Produit
  Client "1" -- "1..*" Commande : passer
```

- **Commande and Produit** is an aggregation: the hollow diamond is on the Commande side, because an order groups products that still exist without it.
- **The client of an order** is not an attribute of Commande. The statement lists "le client associé" as an attribute, but the correction draws it as the association `passer`. A link to another class is always an association, never an attribute.
- Each class gets one operation, as the last step asks: `maj_qt()` updates the stock.

</details>

### Exercice 2 : Modélisation d'un système de gestion d'entreprise

topics: [class-diagram]

Vous êtes chargés de modéliser un système de gestion d'entreprise. L'entreprise comprend des employés de différents types, tels que des employés réguliers et des employés saisonniers. Chaque employé peut appartenir à un département, et l'entreprise peut avoir plusieurs départements.

Étapes :

1. Créez une classe appelée "Employé" pour représenter les informations communes à tous les employés, comme le nom, le numéro d'employé, la date d'embauche, et le salaire, sachant qu'il existe deux types d'employé : l'employé régulier caractérisé par un numéro de CNSS et un solde de congés et l'employé saisonnier caractérisé par une période de travail.
2. Ajoutez des classes pour représenter un "Département", "Projet" et "Entreprise". Chaque département a un identifiant et un nom, chaque projet a un nom, une date de début et une date de fin et l'entreprise a un nom et une adresse. L'entreprise est composée de plusieurs départements.

Voici les relations entre les classes, telles que :

- Un employé appartient à un seul département, tandis qu'un département peut avoir de nombreux employés.
- Un employé peut être assigné à un ou plusieurs projets, tandis qu'un projet a plusieurs employés.

<details><summary>Solution</summary>

This solution follows the teacher's correction. Accents are dropped from class names only because the drawing tool needs plain letters.

```mermaid
classDiagram
  class Employe {
    +nom : string
    +num : int
    +date_emb : Date
    +salaire : float
  }
  class Regulier {
    +CNSS : int
    +solde_cong : int
  }
  class Saisonnier {
    +periode : int
  }
  class Entreprise {
    +Nom : string
    +adresse : string
  }
  class Departement {
    +Id : Int
    +Nom : string
  }
  class Projet {
    +nom : string
    +date_deb : Date
    +date_fin : Date
  }
  Employe <|-- Regulier
  Employe <|-- Saisonnier
  Entreprise "1" *-- "1..*" Departement
  Employe "1..*" -- "1" Departement : appartenir
  Employe "1..*" -- "1..*" Projet : assigner
```

- **Two kinds of employee** give an inheritance: what all employees share stays in Employé, and each subclass keeps only its own attributes.
- **"L'entreprise est composée de"** gives a composition (filled diamond on the Entreprise side): a department does not exist without its company.
- **"Un seul département"** gives `1` on the Département side. **"Un ou plusieurs projets"** gives `1..*` on the Projet side.

</details>

### Exercice 3 : Modélisation d'un système de gestion d'un hôpital

topics: [class-diagram]

Vous êtes chargés de modéliser un système de gestion d'un hôpital. Le système doit gérer des patients, des médecins, des infirmières, des services, et des rendez-vous médicaux. Il doit également suivre les relations entre ces entités.

Étapes :

1. Créez une classe appelée "Personne" pour représenter les informations communes à toutes les personnes dans le système, telles que le nom, le numéro d'identification, la date de naissance et le sexe. Après créez les classes "Patient", "Médecin" et "Infirmière".
2. Ajoutez une classe pour représenter les "Service" de l'hôpital. Chaque Service a un nom, une liste de médecins et une liste d'infirmières qui y sont affectés.
3. Créez une classe nommée "RendezVous" pour représenter les rendez-vous médicaux. Chaque rendez-vous a une date, une heure, un patient, un médecin et un service associé.

Voici les relations entre les classes, telles que :

- Un patient peut avoir plusieurs rendez-vous, et un rendez-vous est associé à un seul patient.
- Un médecin peut avoir plusieurs rendez-vous, et chaque rendez-vous est effectué par un médecin.

<details><summary>Solution</summary>

This solution follows the teacher's correction. It comes in two drawings, because Mermaid cannot draw the diamond that joins four classes.

**1. People and services.**

```mermaid
classDiagram
  class Sexe {
    <<enumeration>>
    Feminin
    Masculin
  }
  class Personne {
    Nom : string
    Id : Int
    Date_nai : date
    sexe : Sexe
  }
  class Patient
  class Medecin
  class Infirmiere
  class Service
  Personne <|-- Patient
  Personne <|-- Medecin
  Personne <|-- Infirmiere
  Service "1" o-- "1..*" Medecin
  Service "1" o-- "1..*" Infirmiere
```

**2. The appointment.** In the correction, one diamond joins Patient, Médecin, Service and RendezVous. This is an association between more than two classes (an n-ary association).

```mermaid
flowchart LR
  P[Patient] ---|1| D{" "}
  M[Médecin] ---|1| D
  S[Service] ---|1| D
  D ---|1..*| R["RendezVous<br/>Date : date<br/>heure : Int"]
```

<p class="caption">The diamond is the n-ary association: each appointment links one patient, one doctor and one service.</p>

- **The sex** is a list of fixed values, so the correction makes it an enumeration `Sexe` and uses it as the type of the attribute `sexe`.
- **"Une liste de médecins et une liste d'infirmières"** in a service gives two aggregations (hollow diamond on the Service side), not list attributes.
- **The patient, doctor and service of an appointment** are not attributes of RendezVous. They are the other ends of the association.
- The service has no name attribute in the correction, although the statement gives it one. If you add `nom : string` to Service, it matches the statement.

</details>

### Exercice 4 : Modélisation d'un système de gestion de vols

topics: [class-diagram]

Vous êtes chargés de modéliser un système de gestion de vols pour une compagnie aérienne. Le système doit gérer des vols, des avions, des passagers, des réservations et des équipages.

Étapes :

1. Créez une classe "Avion" pour représenter les informations sur les avions utilisés par la compagnie aérienne, telles que le numéro d'immatriculation, le modèle, la capacité passagers et la compagnie d'origine.
2. Créez une classe "Vol" pour représenter les informations spécifiques à chaque vol, telles que le numéro de vol, la destination, la date et l'heure de départ, la date et l'heure d'arrivée prévues, ainsi que l'avion affecté au vol.
3. Créez une classe "Passager" pour représenter les informations sur les passagers, telles que le nom, le numéro de passeport, la date de naissance et les coordonnées de contact.
4. Créez une classe "Réservation" pour représenter les réservations de passagers sur des vols. Une réservation peut concerner un ou plusieurs passagers et est associée à un vol spécifique sachant qu'une réservation peut être confirmée ou annulée.
5. Créez une classe "Équipage" pour représenter les membres de l'équipage, comme les pilotes et les agents de bord. Chaque membre de l'équipage a un nom, un identifiant unique, et un rôle (par exemple, pilote ou agent de bord).

Voici les relations entre les classes, telles que :

- Chaque vol peut avoir plusieurs passagers.
- Chaque réservation est composée d'un ou plusieurs passagers, et qu'un passager peut être associé à une réservation.
- Chaque vol peut avoir plusieurs membres d'équipage.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
classDiagram
  class Avion {
    +immatricule : int
    +modele : string
    +capacite : int
    +compagnie_orig : string
  }
  class Vol {
    +num : int
    +destination : string
    +date_dep : Date
    +heure_dep : int
    +date_arriv : Date
    +heure_arriv : int
  }
  class Reservation {
    +confirmer()
    +annuler()
  }
  class Passager {
    +nom : string
    +num_pass : string
    +date_naiss : Date
    +contact : string
  }
  class Equipage {
    +nom : string
    +id : int
    +role : Role
  }
  class Role {
    <<enumeration>>
    pilote
    agent_bord
  }
  Avion "1" -- "1" Vol : effectuer
  Reservation "0..*" -- "1" Vol : associer
  Reservation "1" o-- "1..*" Passager : concerner
  Vol "0..1" -- "0..*" Passager : avoir
  Vol "0..1" -- "*" Equipage : avoir
```

- **"L'avion affecté au vol"** is not an attribute of Vol: it is the association `effectuer`.
- **"Confirmée ou annulée"** becomes two operations of Réservation, `confirmer()` and `annuler()`.
- **"Composée d'un ou plusieurs passagers"** gives an aggregation, hollow diamond on the Réservation side, with `1..*` on the Passager side.
- **The role** is pilot or flight attendant, a fixed list, so it is the enumeration `Role`.

</details>

### Exercice 5 : Gestion du cours dans une académie

topics: [class-diagram]

Une académie souhaite gérer les cours dispensés dans plusieurs collèges. Pour cela, on dispose des renseignements suivants :

Chaque collège possède un site Internet et il est structuré en départements, qui regroupent chacun des enseignants spécifiques. Parmi ces enseignants, l'un d'eux est responsable du département. Un enseignant se définit par son nom, prénom, tél, mail, date de prise de fonction et son indice. Chaque enseignant ne dispense qu'une seule matière.

Les étudiants suivent quant à eux plusieurs matières et reçoivent une note pour chacune d'elle. Pour chaque étudiant, on veut gérer son nom, prénom, tél, mail, ainsi que son année d'entrée au collège.

Une matière peut être enseignée par plusieurs enseignants mais a toujours lieu dans la même salle de cours (chacune ayant un nombre de places déterminé).

On désire pouvoir calculer la moyenne par matière ainsi que par département. On veut également calculer la moyenne générale d'un élève et pouvoir afficher les matières dans lesquelles il n'a pas été noté.

Enfin, on doit pouvoir imprimer la fiche signalétique (nom, prénom, tél, mail) d'un enseignant ou d'un élève.

Élaborer le diagramme de classes correspondant. Pour simplifier l'exercice, on limitera le diagramme à une seule année d'étude

<details><summary>Solution</summary>

This solution follows the teacher's correction.

```mermaid
classDiagram
  class Personne {
    +nom : string
    +prenom : string
    +tel : int
    +mail : string
    +imprimer_la_fiche_signaletique()
  }
  class Enseignant {
    +date_prise : Date
    +indice : int
  }
  class ResponsableDepartement
  class Etudiant {
    +date_entree : Date
    +calcul_moy_gen()
    +affiche_mat_sans_note()
  }
  class College {
    +site : string
    +Nom : string
    +code : int
  }
  class Departement {
    +code_dep : int
    +nom_dep : string
    +calculer_moyenne()
  }
  class Matiere {
    +calculer_moyC()
  }
  class Salle {
    +nbre_place : int
  }
  class Note {
    +note_cont : int
  }
  Personne <|-- Enseignant
  Personne <|-- Etudiant
  Enseignant <|-- ResponsableDepartement
  College "1" *-- "1..*" Departement : structurer
  Departement "1" o-- "1..*" Enseignant : regrouper
  Matiere "1" -- "1..*" Enseignant : dispenser
  Salle "1" -- "0..*" Matiere : avoir lieu
  Matiere "*" -- "*" Etudiant : suivre
  Note .. Matiere
  Note .. Etudiant
```

<p class="caption">In UML the dashed line of an association class touches the middle of the association. Mermaid cannot draw that, so here it touches both classes.</p>

- **Personne** holds what teachers and students share (name, first name, phone, mail) and the operation that prints the details sheet, since both need it.
- **"Structuré en départements"** gives a composition on the Collège side. **"Regroupent des enseignants"** gives an aggregation on the Département side.
- **The head of department** is drawn as a subclass of Enseignant. The correction draws no link between it and Département, so the diagram does not say which department it runs.
- **The mark** belongs to one student in one subject, so `Note` is an association class on `suivre`.
- **Each average** goes where its data is: `calculer_moyC()` in Matière, `calculer_moyenne()` in Département, `calcul_moy_gen()` in Etudiant.

</details>
