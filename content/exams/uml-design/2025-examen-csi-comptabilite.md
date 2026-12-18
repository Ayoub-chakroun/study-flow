---
id: uml-2025-exam-csi-comptabilite
subject: uml-design
type: past-exam
kind: exam
year: 2025
session: January (2ème LSI, same teacher)
duration_min: 90
lang: fr
source: ISIMM, Examen principal S1 Conception Système d'information, 01/2025, 2ème année LSI, Dr. Raik Aissaoui. Questions from the file. Solutions checked against the teacher's correction.
sources:
  - title: Exam CSI 2025, application de comptabilité (énoncé et correction)
    url: https://drive.google.com/file/d/1trZAZ1NzcvWXEPVLDtwXEZqcLoBvqP8C/view
---

## Terms

application de comptabilité :: accounting app
comptable :: accountant
gérant :: manager, owner
heure d'entrée / de sortie :: clock-in / clock-out time
avance :: salary advance
crédits :: loans
primes :: bonuses
calculer les salaires :: compute the salaries
contrôler le calcul :: check the computation
salaire brut :: gross salary
CIN :: national ID card number
contrôleur :: controller
contrôle de saisie :: input check
réessayer :: try again

### Partie 1 : Diagramme de cas d'utilisation (4 points)
topics: [use-case-diagram]

**Étude de cas : une application de comptabilité.** L'application sera utilisée par deux acteurs principaux :

- **Le Comptable** : c'est une personne qui travaille au sein de l'entreprise. Il aura l'accès à l'application pour gérer un employé, saisir les données de chaque employé (heure d'entrée, heure de sortie, son avance, ses crédits, ses primes, ...) et calculer des salaires des employés.
- **L'Administrateur** : c'est le gérant de l'entreprise et le responsable de l'administration de l'application dans son ensemble. Il gère l'intégration de tous les utilisateurs dans l'application, effectue les mêmes tâches que le comptable.

L'application assure à ses utilisateurs de nombreuses fonctionnalités. Le Comptable gère seulement les employés (Ajouter un employé, Modifier un employé, Consulter la liste des employés). Il saisit les données de chaque employé (heure d'entrée, heure de sortie, son avance, ses crédits, ses primes, ...). Il calcule les salaires. L'Administrateur effectue les mêmes tâches que le comptable. Il gère aussi tous les utilisateurs (Ajouter utilisateur, modifier utilisateur et consulter la liste des utilisateurs). Et il contrôle le calcul des salaires.

Le Comptable et l'Administrateur ont besoin de s'authentifier pour qu'ils puissent accéder à toutes les fonctionnalités qui leurs sont autorisées. Cependant, ils doivent d'abord créer un compte pour pouvoir se connecter. Cette étape doit être validée par le Système de Gestion du Personnel.

1. Identifiez les acteurs du système.
2. Elaborez le diagramme de cas d'utilisation.

<details><summary>Solution</summary>

This solution follows the teacher's correction.

**1. Actors.** Comptable and Administrateur. "L'Administrateur effectue les mêmes tâches que le comptable", so Administrateur **inherits** from Comptable: a solid line with a hollow triangle pointing to Comptable. The Administrateur then gets every case of the Comptable without extra lines.

**2. Use cases.** Each case includes S'authentifier ("ont besoin de s'authentifier").

```mermaid
flowchart LR
  C([Comptable])
  A([Administrateur]) -- generalisation --> C
  subgraph Application de comptabilité
    GE(Gérer les employés)
    SD(Saisir les données des employés)
    CS(Calculer les salaires)
    CC(Contrôler le calcul des salaires)
    GU(Gérer les utilisateurs)
    AUTH(S'authentifier)
  end
  C --- GE
  C --- SD
  C --- CS
  A --- CC
  A --- GU
  GE -. include .-> AUTH
  SD -. include .-> AUTH
  CS -. include .-> AUTH
  CC -. include .-> AUTH
  GU -. include .-> AUTH
```

What the correction leaves out:

- The sub-cases of Gérer les employés (Ajouter, Modifier, Consulter la liste) and of Gérer les utilisateurs. If you add them, draw them as generalisations, as in the teacher's other corrections.
- The account creation validated by the Système de Gestion du Personnel. The leave management DS has the same sentence, and its correction draws a case Se connecter linked to both actors and to that outside system. You can add it here the same way.

</details>

### Partie 2 : Diagramme de classes et diagramme d'objets (8 points : 4+4)
topics: [class-diagram, object-diagram]

Chaque utilisateur de l'application, qui peut être un Comptable, un Administrateur et un Employé, est caractérisé par des attributs communs tels qu'un identificateur, un nom, un prénom, un CIN, un numéro de téléphone. Pour le comptable, il est caractérisé par un email professionnel et pour l'Employé, il est caractérisé par une heure d'entrée, une heure de sortie, son avance, ses crédits, ses primes. Chaque Employé est associé à un Département, qui est caractérisé par un identifiant de département et un nom (IT, Finance, Recherche, …). Un Département peut contenir plusieurs Employés.

Le comptable et l'administrateur peuvent calculer plusieurs salaires, et chaque salaire est défini par un identifiant, une date de début et une date de fin et une valeur Brute. Chaque utilisateur reçoit un seul salaire. L'administrateur gère les employés. Le comptable saisit les données de chaque employé (heure d'entrée, heure de sortie, son avance, ses crédits, ses primes).

1. Créez le diagramme de classes UML qui modélise ces classes et leurs relations.
2. Ahmed est un comptable. Ali est un employé de département « Finance ». Samir est un employé de département « IT ». Ahmed calcule le salaire de Ali qui a commencé le 01 décembre 2024 et termine le 31 décembre 2024 avec un salaire brut de 2000 dinars. Ahmed calcule aussi le salaire de Samir qui a commencé le 15 décembre 2024 et a terminé le 31 décembre 2024 avec un salaire brut 1000 dinars. Créez le diagramme d'objets adéquat pour la description précédente.

<details><summary>Solution</summary>

This solution follows the teacher's correction, with one fix marked below.

**1. Class diagram.** Admin, Comptable and Employé inherit from Utilisateur. The correction adds a login and a password to Utilisateur, because the users log in.

```mermaid
classDiagram
  class Utilisateur {
    +id : int
    +nom : String
    +prenom : String
    +cin : int
    +telephone : long
    +login : String
    +motDePasse : String
    +getters()
    +setters()
    +ajouterUtilisateur()
    +modifierUtilisateur()
  }
  class Admin {
    +sAuthentifier()
  }
  class Comptable {
    +emailProfessionnel : String
    +sAuthentifier()
  }
  class Employe {
    +heureEntree : int
    +heureSortie : int
    +avance : double
    +extra : double
    +credit : double
    +poste : String
    +nbHeureSup : int
    +ajouterEmploye()
    +modifierEmploye()
  }
  class Departement {
    +id : int
    +nom : String
    +getters()
    +setters()
  }
  class Salaire {
    +debut : Date
    +fin : Date
    +brut : double
    +getters()
    +setters()
    +salaireCharge()
  }
  Utilisateur <|-- Admin
  Utilisateur <|-- Comptable
  Utilisateur <|-- Employe
  Admin "1..1" -- "1..*" Salaire : calculer
  Comptable "1..1" -- "1..*" Salaire : calculer
  Utilisateur "1..1" -- "1..1" Salaire : reçoit
  Employe "1..*" -- "1..1" Departement : appartient
```

- "Chaque utilisateur reçoit un seul salaire": `1..1` on both ends of reçoit.
- "Un Département peut contenir plusieurs Employés": `1..*` on Employé, `1..1` on Département.
- Admin and Comptable each have their own calculer association with Salaire.
- **The fix.** In the correction, the Comptable box repeats the employee's hours, avance and crédit, and has no email. That looks like a slip: the statement gives the Comptable only a professional email, and the correction's own object diagram gives Ahmed an emailProfessionnel. So Comptable has the email here.
- The correction's Employé box has Extra in place of the primes, and adds poste and nbHeureSup. The statement also asks for an identifiant in Salaire, which the correction leaves out.

**2. Object diagram.** The correction invents the values the statement does not give (ids, CIN, logins). You can invent your own.

```mermaid
flowchart TD
  AH["<u>Ahmed : Comptable</u><br/>id = 1<br/>nom = Ahmed<br/>cin = 12345678<br/>login = ahmed_comptable<br/>emailProfessionnel = ahmed@entreprise.com"]
  SA["<u>SalaireAli : Salaire</u><br/>debut = 01/12/2024<br/>fin = 31/12/2024<br/>brut = 2000.0"]
  SS["<u>SalaireSamir : Salaire</u><br/>debut = 15/12/2024<br/>fin = 31/12/2024<br/>brut = 1000.0"]
  AL["<u>Ali : Employe</u><br/>id = 2<br/>nom = Ali<br/>heureEntree = 8<br/>heureSortie = 16<br/>poste = Finance"]
  SM["<u>Samir : Employe</u><br/>id = 3<br/>nom = Samir<br/>heureEntree = 9<br/>heureSortie = 17<br/>poste = IT"]
  DF["<u>Finance : Departement</u><br/>id = 1<br/>nom = Finance"]
  DI["<u>IT : Departement</u><br/>id = 2<br/>nom = IT"]
  AH -- calcule --> SA
  AH -- calcule --> SS
  SA -- est associé à --> AL
  SS -- est associé à --> SM
  AL -- appartient à --> DF
  SM -- appartient à --> DI
```

The correction writes the object names without the class (Ahmed, SalaireAli). Write `nom : Classe`, underlined, as the slides do.

</details>

### Partie 3 : Diagrammes de séquence (8 points : 4+4)
topics: [sequence-diagram]

Pour s'authentifier, l'administrateur va remplir son login et mot de passe. Le contrôleur va vérifier la validation des données saisies au formulaire. Si les données respectent les formats demandés, le contrôleur va vérifier les données dans la base des données. Si les données sont valides, l'administrateur peut accéder à son espace, sinon il peut réessayer de nouveau.

Si l'administrateur ou le comptable est authentifié, alors il va demander l'interface de l'ajout d'un employé et il va remplir le formulaire nécessaire pour cette interface. Le contrôleur va vérifier la validation des données saisies au formulaire, si les données respectent les formats demandés, cet employé sera ajouté dans la base de données et un message de succès sera affiché à l'utilisateur.

Représentez les diagrammes de séquence correspondant aux fonctionnalités suivantes :

1. Diagramme de séquence du cas d'utilisation « s'authentifier ».
2. Diagramme de séquence du sous cas d'utilisation « Ajouter employé ».

<details><summary>Solution</summary>

This solution follows the teacher's correction. Both diagrams use the MVC split: an interface, a controller and a model.

**1. S'authentifier.**

```mermaid
sequenceDiagram
  actor A as Admin
  participant I as Interface Connexion
  participant C as AccountController
  participant M as Model
  A->>I: 1 : Demander interface authentification
  I-->>A: 2 : Interface affichée
  loop tant que la saisie n'est pas correcte
    A->>I: 3 : Saisir username
    A->>I: 4 : Saisir password
    A->>I: 5 : Cliquer sur « connexion »
    I->>I: 6 : Contrôle de saisie
    I-->>A: 7 : Afficher exception
  end
  I->>C: 8 : Succès de contrôle
  C->>M: 9 : Vérifier(username, password)
  M-->>C: 10 : Envoyer une réponse
  alt vérifier() = false
    C-->>I: 11 : Afficher alerte(« saisir votre Username et votre Password »)
    I-->>A: 12 : Afficher message d'erreur
  else
    C-->>I: 13 : Connexion validée
  end
```

- The loop holds the input check: the admin types again until the format is right. That is "il peut réessayer".
- The alt fragment holds the database check. In the correction, a validated connection opens the home page, drawn as a boundary object I:Accueil.

**2. Ajouter employé.**

```mermaid
sequenceDiagram
  actor A as admin
  participant I as Interface Ajout
  participant C as Contrôleur
  participant E as Employé
  A->>I: 1 : Demander l'ajout d'un employé
  I-->>A: 2 : Afficher le formulaire
  A->>I: 3 : Remplir les champs du formulaire
  I->>C: 4 : Envoyer le formulaire
  C->>C: 5 : Vérification
  alt échec : les champs du formulaire sont vides
    C-->>I: 6 : Envoyer un message d'erreur
    I-->>A: 7 : Afficher le message d'erreur
  else
    C->>E: 8 : Envoyer une requête d'insertion des données
    E-->>C: 9 : Succès de la requête
    C-->>I: 10 : Envoyer un message de succès
    I-->>A: 11 : Afficher un message de succès
  end
```

- Employé is the model (an entity) that stores the new employee.
- The guards go in square brackets on paper: [échec : les champs sont vides] and [else].

</details>
