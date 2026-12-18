---
id: state-activity-diagrams
title: Diagrammes d'états-transitions et d'activités
lang: fr
---

## Learn

### Diagramme d'états-transitions

Il décrit le **comportement dynamique d'un objet** (ou d'un composant, ou d'une machine). Il appartient toujours à **une et une seule classe**.

- **État** : une période de la vie d'un objet pendant laquelle il satisfait certaines conditions et attend un événement ou réalise une activité. Un rectangle aux coins arrondis.
- **État initial** : un point noir, l'état juste après la création.
- **État final** : un point dans un cercle, la destruction de l'objet. Certains objets n'en ont pas, car ils ne sont jamais détruits.
- **Transition** : une flèche entre deux états, déclenchée par un événement.

### Les quatre types d'événement

1. **Événement signal** : un signal asynchrone reçu d'un acteur ou d'un objet.
2. **Événement d'appel** : un autre objet appelle une opération de cet objet.
3. **Événement de changement** : une expression booléenne sur des attributs devient vraie. S'écrit `when(condition)`.
4. **Événement temporel** : `after(3 mois)` (relatif) ou `when(date = 21 mars)` (absolu). Le chronomètre démarre à l'entrée dans l'état.

Une transition peut s'écrire `événement [garde] / action`.

### Exemple : une commande

<figure class="fig">
<svg viewBox="0 0 340 382" role="img" aria-label="Les états d'une commande">
<circle class="f-ink" cx="100" cy="10" r="9"/>
<path class="f-line" d="M100,20 L100.0,37.0"/>
<polygon class="f-head" points="100.0,45.0 94.0,34.0 106.0,34.0"/>
<rect class="f-a" x="25" y="46" width="150" height="40" rx="14"/>
<text x="100" y="71.6">Creee</text>
<path class="f-line" d="M100,87 L100.0,117.0"/>
<polygon class="f-head" points="100.0,125.0 94.0,114.0 106.0,114.0"/>
<text class="f-c f-l" x="108" y="111.2">payer</text>
<rect class="f-a" x="25" y="126" width="150" height="40" rx="14"/>
<text x="100" y="151.6">Payee</text>
<path class="f-line" d="M100,167 L100.0,197.0"/>
<polygon class="f-head" points="100.0,205.0 94.0,194.0 106.0,194.0"/>
<text class="f-c f-l" x="108" y="191.2">expedier</text>
<rect class="f-a" x="25" y="206" width="150" height="40" rx="14"/>
<text x="100" y="231.6">Expediee</text>
<path class="f-line" d="M100,247 L100.0,277.0"/>
<polygon class="f-head" points="100.0,285.0 94.0,274.0 106.0,274.0"/>
<text class="f-c f-l" x="108" y="271.2">livrer</text>
<rect class="f-a" x="25" y="286" width="150" height="40" rx="14"/>
<text x="100" y="311.6">Livree</text>
<path class="f-line" d="M100,327 L100.0,345.0"/>
<polygon class="f-head" points="100.0,353.0 94.0,342.0 106.0,342.0"/>
<circle class="f-ring" cx="100" cy="366" r="12"/>
<circle class="f-ink" cx="100" cy="366" r="7"/>
<rect class="f-a" x="197" y="166" width="130" height="40" rx="14"/>
<text x="262" y="191.6">Annulee</text>
<path class="f-line" d="M176,60 L284,60 L284.0,157.0"/>
<polygon class="f-head" points="284.0,165.0 278.0,154.0 290.0,154.0"/>
<text class="f-c" x="230" y="55.2">annuler</text>
<path class="f-line" d="M176,146 L240,146 L240.0,157.0"/>
<polygon class="f-head" points="240.0,165.0 234.0,154.0 246.0,154.0"/>
<text class="f-c" x="208" y="141.2">annuler</text>
<path class="f-line" d="M262,207 L262.0,225.0"/>
<polygon class="f-head" points="262.0,233.0 256.0,222.0 268.0,222.0"/>
<circle class="f-ring" cx="262" cy="246" r="12"/>
<circle class="f-ink" cx="262" cy="246" r="7"/>
</svg>
</figure>

### Exemple : les saisons

Une boucle qui ne finit jamais, avec des événements temporels.

<figure class="fig">
<svg viewBox="0 0 340 375" role="img" aria-label="Les saisons : une boucle sans fin">
<circle class="f-ink" cx="175" cy="10" r="9"/>
<path class="f-line" d="M175,20 L175.0,31.0"/>
<polygon class="f-head" points="175.0,39.0 169.0,28.0 181.0,28.0"/>
<rect class="f-a" x="95" y="40" width="160" height="40" rx="14"/>
<text x="175" y="65.6">Printemps</text>
<path class="f-line" d="M175,81 L175.0,111.0"/>
<polygon class="f-head" points="175.0,119.0 169.0,108.0 181.0,108.0"/>
<text class="f-c f-l" x="183" y="105.2">after(3 mois)</text>
<rect class="f-a" x="95" y="120" width="160" height="40" rx="14"/>
<text x="175" y="145.6">Ete</text>
<path class="f-line" d="M175,161 L175.0,191.0"/>
<polygon class="f-head" points="175.0,199.0 169.0,188.0 181.0,188.0"/>
<text class="f-c f-l" x="183" y="185.2">after(3 mois)</text>
<rect class="f-a" x="95" y="200" width="160" height="40" rx="14"/>
<text x="175" y="225.6">Automne</text>
<path class="f-line" d="M175,241 L175.0,271.0"/>
<polygon class="f-head" points="175.0,279.0 169.0,268.0 181.0,268.0"/>
<text class="f-c f-l" x="183" y="265.2">after(3 mois)</text>
<rect class="f-a" x="95" y="280" width="160" height="40" rx="14"/>
<text x="175" y="305.6">Hiver</text>
<path class="f-line" d="M175,321 L175,346 L22,346 L22,60 L86.0,60.0"/>
<polygon class="f-head" points="94.0,60.0 83.0,66.0 83.0,54.0"/>
<text class="f-c" x="100" y="367.2">after(3 mois)</text>
</svg>
</figure>

### Diagramme d'activités

C'est une variante du diagramme d'états. Il montre le **flux d'activités** d'une méthode ou d'un cas d'utilisation, c'est-à-dire le « comment » d'un processus.

- Les transitions sont **automatiques** : elles se déclenchent quand l'activité précédente se termine.
- Il utilise des nœuds de début et de fin, des activités, des décisions (losanges) et des débranchements et jonctions pour le travail en parallèle.
- Il peut utiliser des **couloirs** (swimlanes) pour montrer qui fait quoi.

<figure class="fig">
<svg viewBox="0 0 340 388" role="img" aria-label="Traiter une commande, étape par étape">
<circle class="f-ink" cx="100" cy="12" r="9"/>
<path class="f-line" d="M100,22 L100.0,33.0"/>
<polygon class="f-head" points="100.0,41.0 94.0,30.0 106.0,30.0"/>
<rect class="f-a" x="4" y="42" width="192" height="42" rx="14"/>
<text class="f-m" x="100" y="67.9">Recevoir la commande</text>
<path class="f-line" d="M100,85 L100.0,107.0"/>
<polygon class="f-head" points="100.0,115.0 94.0,104.0 106.0,104.0"/>
<path class="f-hol" d="M100,116 L172,150 L100,184 L28,150 Z"/>
<text x="100" y="155.6">En stock ?</text>
<path class="f-line" d="M100,185 L100.0,271.0"/>
<polygon class="f-head" points="100.0,279.0 94.0,268.0 106.0,268.0"/>
<text class="f-c f-l" x="108" y="237.2">[oui]</text>
<path class="f-line" d="M173,150 L268,150 L268.0,187.0"/>
<polygon class="f-head" points="268.0,195.0 262.0,184.0 274.0,184.0"/>
<text class="f-c" x="220" y="145.2">[non]</text>
<rect class="f-a" x="202" y="196" width="132" height="56" rx="14"/>
<text class="f-m" x="268" y="218.9">Commander au</text>
<text class="f-m" x="268" y="238.9">fournisseur</text>
<rect class="f-a" x="4" y="280" width="192" height="42" rx="14"/>
<text class="f-m" x="100" y="305.9">Préparer le colis</text>
<path class="f-line" d="M268,253 L268,301 L205.0,301.0"/>
<polygon class="f-head" points="197.0,301.0 208.0,295.0 208.0,307.0"/>
<path class="f-line" d="M100,323 L100.0,351.0"/>
<polygon class="f-head" points="100.0,359.0 94.0,348.0 106.0,348.0"/>
<circle class="f-ring" cx="100" cy="372" r="12"/>
<circle class="f-ink" cx="100" cy="372" r="7"/>
</svg>
</figure>

### Diagramme d'états ou diagramme d'activités

| Diagramme d'états | Diagramme d'activités |
| --- | --- |
| évolution d'**un objet** dans le temps | **flux d'activités** d'un processus |
| piloté par des événements | les transitions se déclenchent à la fin de l'activité |
| un par classe | un par méthode ou cas d'utilisation |

### Écrire une transition

L'étiquette complète d'une transition est `evenement [garde] / action`. Chaque partie est facultative, sauf en général l'événement.

- L'**événement** déclenche la transition : `deplacement`, `echecEtMat`, `after(30 s)`.
- La **garde** est une condition entre crochets. La transition se fait seulement si elle est vraie : `[valide]`.
- L'**action** après la barre s'exécute pendant la transition, rapidement : `/ blancsGagnants`.

Une **transition réflexive** sort d'un état et y revient. Un code PIN faux dans l'état `Verrouille` peut revenir sur `Verrouille` avec `/ compterEssai`.

Un état peut aussi faire des choses pendant qu'on y est. `entry / action` s'exécute en entrant, `exit / action` en sortant, et `do / activite` dure tant qu'on reste.

```mermaid
stateDiagram-v2
  [*] --> TourBlancs
  TourBlancs --> TourNoirs : deplacementBlanc
  TourNoirs --> TourBlancs : deplacementNoir
  TourBlancs --> [*] : echecEtMat [valide] / blancsGagnants
  TourNoirs --> [*] : echecEtMat [valide] / noirsGagnants
```

<p class="caption">Si l'échec et mat n'est pas valide, la garde est fausse et l'état ne change pas.</p>

### États composites : une flèche au lieu de plusieurs

Un **état composite** (ou super-état) est un état qui contient d'autres états. Une transition qui sort de l'état composite sort de n'importe quel état qu'il contient.

On gagne des flèches. Dans l'examen 2026, quatre événements de fin de carrière peuvent arriver quand la personne est active, en congé ou en arrêt. Dessinés un par un, cela fait 12 flèches. Avec un état composite `EnCarriere` autour des trois états, cela fait 4 flèches.

```mermaid
stateDiagram-v2
  [*] --> EnCarriere : recrutement
  state EnCarriere {
    [*] --> Active
    Active --> EnConge : congeAnnuel
    EnConge --> Active : finConge
    Active --> Arret : maladie
    Arret --> Active : guerison
  }
  EnCarriere --> Demission : demission
  EnCarriere --> Retraite : retraite
  Demission --> [*]
  Retraite --> [*]
```

<p class="caption">La flèche qui part de EnCarriere part aussi bien de Active, EnConge ou Arret.</p>

### D'un texte à un diagramme d'états

1. Trouve l'objet dont parle le diagramme. C'est une seule classe.
2. Liste les situations que le texte cite (« est en activité », « en congé », « tour des blancs »). Chacune est un état.
3. Liste les événements (« un déplacement », « une maladie », « une démission »). Chaque événement donne une ou plusieurs transitions.
4. Les conditions (« s'il est validé ») deviennent des gardes. Ce qui est « déclenché » devient une action après `/`.
5. Marque l'état initial. Ajoute un état final seulement si la vie de l'objet se termine.
6. Si plusieurs états ont la même sortie, regroupe-les dans un état composite.

<details><summary>Vérifie-toi : « le pat peut être demandé au tour des blancs ou au tour des noirs, et mène à une égalité ». Combien de flèches sans état composite ?</summary>

Deux : `TourBlancs --> [*] : pat / egalite` et `TourNoirs --> [*] : pat / egalite`. Avec un état composite `EnJeu` autour des deux tours, c'est une seule flèche.

</details>

### Le diagramme d'activités en détail

Un diagramme d'activités se lit comme un organigramme, avec ces nœuds :

| Nœud | Dessin | Usage |
| --- | --- | --- |
| début / fin | point noir / point dans un cercle | où le flot commence et s'arrête |
| action | boîte arrondie | une étape, nommée par un verbe |
| décision | losange, une sortie par garde | « si » : un seul chemin est pris |
| fusion | losange, plusieurs entrées | les chemins se rejoignent (« dans tous les cas ») |
| fourche (fork, *synchronisation disjonctive* dans les diapos) | barre épaisse, une entrée, plusieurs sorties | des étapes qui se font en même temps |
| jonction (join, *synchronisation conjonctive* dans les diapos) | barre épaisse, plusieurs entrées, une sortie | attendre que toutes les étapes parallèles finissent |
| couloir | une colonne par acteur | qui fait chaque étape |

Une **boucle** est juste une flèche qui remonte vers une action précédente. « S'il y a des erreurs, on retourne en (a) » est une décision dont la sortie « oui » revient à l'étape d'édition.

### D'un texte à un diagramme d'activités

1. Chaque verbe du processus devient une action, dans l'ordre du texte.
2. « Si ... » donne une décision. Écris une garde sur chaque sortie : `[oui]`, `[non]`.
3. « Dans tous les cas », « ensuite, quoi qu'il arrive » donne une fusion avant l'action suivante.
4. « On retourne en », « on recommence » donne une flèche qui remonte.
5. « En même temps », « en parallèle » donne une fourche, puis plus loin une jonction.
6. Si le texte cite des acteurs, dessine un couloir par acteur et mets chaque action dans le couloir de celui qui la fait.

<details><summary>Vérifie-toi : « Si la voiture est sous garantie, saisir la date de demande. Dans tous les cas, saisir la date de réception. » Que dessines-tu ?</summary>

Une décision `[sous garantie]` / `[pas sous garantie]`. La branche oui contient « Saisir la date de demande ». Les deux branches se rejoignent dans une fusion, puis vient « Saisir la date de réception ».

</details>

### Exemple résolu : un vélo de location

**Énoncé.** Dessine le diagramme d'états d'un vélo de location. Un vélo neuf est disponible. Quand un client le loue, il est loué ; quand il est rendu, il est de nouveau disponible. Si un contrôle trouve une panne, il part en réparation, et revient disponible une fois réparé. Un vélo peut être volé ou mis à la casse, qu'il soit disponible, loué ou en réparation. Si une location dure plus de 24 heures, le client paie une pénalité.

**Étape 1 : l'objet.** Une seule classe : `Velo`.

**Étape 2 : les états.** `Disponible`, `Loue`, `EnReparation`. Volé et mis à la casse terminent la vie du vélo, donc ils mènent à des états finaux.

**Étape 3 : les événements.** `louer`, `rendre`, `panneTrouvee`, `repare`, `vol`, `casse`, et un événement temporel `after(24 h)`.

**Étape 4 : les sorties communes.** Le vol et la casse peuvent arriver depuis les trois états. Regroupe-les dans un état composite `EnService` et dessine chaque événement une fois.

**Étape 5 : la pénalité.** `after(24 h)` dans `Loue` est une transition réflexive avec l'action `/ facturerPenalite`. Le vélo reste loué.

```mermaid
stateDiagram-v2
  [*] --> EnService
  state EnService {
    [*] --> Disponible
    Disponible --> Loue : louer
    Loue --> Disponible : rendre
    Loue --> Loue : after(24 h) / facturerPenalite
    Disponible --> EnReparation : panneTrouvee
    EnReparation --> Disponible : repare
  }
  EnService --> Vole : vol
  EnService --> Casse : casse
  Vole --> [*]
  Casse --> [*]
```

<p class="caption">Deux flèches de sortie sur EnService remplacent six flèches séparées.</p>

**Vérifie le résultat.** Chaque situation du texte est un état. Chaque événement est sur une flèche. La pénalité ne change pas l'état, donc c'est une transition réflexive avec une action.

### Exemple résolu : une demande de congé avec couloirs

**Énoncé.** Un employé remplit une demande de congé. Le chef l'étudie. Si elle est refusée, l'employé est prévenu et le processus s'arrête. Si elle est acceptée, les RH mettent à jour le solde de congés et, en même temps, le chef met à jour le planning de l'équipe. Quand les deux sont faits, l'employé est prévenu que le congé est accordé.

**Étape 1 : les couloirs.** Trois acteurs : Employé, Chef, RH.

**Étape 2 : les actions dans l'ordre.** Remplir la demande (Employé), étudier la demande (Chef), puis une décision.

**Étape 3 : la partie parallèle.** « En même temps » donne une fourche. Les RH mettent à jour le solde pendant que le chef met à jour le planning. Une jonction attend les deux avant de prévenir l'employé.

```mermaid
flowchart TD
  subgraph E["Employe"]
    S((debut)) --> A[Remplir la demande de conge]
    N[Recevoir le refus] --> X((fin))
    OK[Recevoir l accord] --> Y((fin))
  end
  subgraph M["Chef"]
    A --> B[Etudier la demande]
    B --> D{Acceptee ?}
    D -- non --> N
    D -- oui --> F[fourche]
    F --> C[Mettre a jour le planning]
  end
  subgraph H["RH"]
    F --> U[Mettre a jour le solde de conges]
  end
  C --> J[jonction]
  U --> J
  J --> OK
```

<p class="caption">Mermaid n'a pas de barre noire, donc les nœuds fourche et jonction remplacent les deux barres épaisses.</p>

**Vérifie le résultat.** Chaque action est dans le couloir de l'acteur qui la fait. Une seule branche de la décision s'exécute. La jonction attend les deux actions parallèles.

### Exemple résolu : une fiche de réparation (examen 2025)

**Énoncé.** Pour créer une fiche de réparation, le chef d'atelier saisit des critères de recherche. Le logiciel donne la liste des voitures correspondantes. Si la voiture existe, le chef la sélectionne et le logiciel affiche ses informations. Si la voiture est sous garantie, le chef saisit la date de demande de réparation. Si la voiture n'existe pas, le chef saisit les informations du nouveau véhicule. Dans tous les cas, il saisit les dates de réception et de restitution. Si l'assurance paie le dommage, le logiciel affiche les assurances et le chef en choisit une. Enfin, le logiciel enregistre la fiche. Dessine le diagramme d'activités.

**Étape 1 : les actions dans l'ordre.** Chaque verbe devient une boîte arrondie : saisir les critères, afficher les voitures, sélectionner la voiture, afficher les infos, etc. Garde l'ordre du texte.

**Étape 2 : le premier « si ».** « Si la voiture existe » donne une décision avec deux gardes. La branche `[non]` a une seule action : saisir le nouveau véhicule.

**Étape 3 : le « si » dans une branche.** « Si sous garantie » est une deuxième décision du côté `[oui]`. Sa branche `[non]` n'a aucune action : elle continue tout droit.

**Étape 4 : « dans tous les cas ».** Les trois chemins doivent se rejoindre avant les dates de réception. C'est une **fusion** : un petit losange avec trois flèches qui entrent et une qui sort.

**Étape 5 : l'assurance.** Une troisième décision. La branche `[oui]` a deux actions, puis une deuxième fusion rejoint la branche `[non]` avant « Enregistrer ».

<figure class="fig">
<svg viewBox="0 0 350 874" role="img" aria-label="Diagramme d’activité : créer une fiche de réparation">
<path class="f-line" d="M130,21 L130,29"/>
<polygon class="f-head" points="130,39 124.5,29 135.5,29"/>
<path class="f-line" d="M130,77 L130,91"/>
<polygon class="f-head" points="130,101 124.5,91 135.5,91"/>
<path class="f-line" d="M130,139 L130,146"/>
<polygon class="f-head" points="130,156 124.5,146 135.5,146"/>
<path class="f-line" d="M130,196 L130,207"/>
<polygon class="f-head" points="130,217 124.5,207 135.5,207"/>
<path class="f-line" d="M130,255 L130,269"/>
<polygon class="f-head" points="130,279 124.5,269 135.5,269"/>
<path class="f-line" d="M130,317 L130,326"/>
<polygon class="f-head" points="130,336 124.5,326 135.5,326"/>
<path class="f-line" d="M130,376 L130,385"/>
<polygon class="f-head" points="130,395 124.5,385 135.5,385"/>
<path class="f-line" d="M130,433 L130,446"/>
<polygon class="f-head" points="130,456 124.5,446 135.5,446"/>
<path class="f-line" d="M32,356 L14,356 L14,470 L106,470"/>
<polygon class="f-head" points="116,470 106,475.5 106,464.5"/>
<path class="f-line" d="M210,176 L292,176 L292,199"/>
<polygon class="f-head" points="292,209 286.5,199 297.5,199"/>
<path class="f-line" d="M292,263 L292,470 L154,470"/>
<polygon class="f-head" points="144,470 154,464.5 154,475.5"/>
<path class="f-line" d="M130,484 L130,495"/>
<polygon class="f-head" points="130,505 124.5,495 135.5,495"/>
<path class="f-line" d="M130,559 L130,560"/>
<polygon class="f-head" points="130,570 124.5,560 135.5,560"/>
<path class="f-line" d="M130,610 L130,619"/>
<polygon class="f-head" points="130,629 124.5,619 135.5,619"/>
<path class="f-line" d="M130,667 L130,681"/>
<polygon class="f-head" points="130,691 124.5,681 135.5,681"/>
<path class="f-line" d="M130,729 L130,734"/>
<polygon class="f-head" points="130,744 124.5,734 135.5,734"/>
<path class="f-line" d="M228,590 L254,590 L254,758 L154,758"/>
<polygon class="f-head" points="144,758 154,752.5 154,763.5"/>
<path class="f-line" d="M130,772 L130,779"/>
<polygon class="f-head" points="130,789 124.5,779 135.5,779"/>
<path class="f-line" d="M130,827 L130,836"/>
<polygon class="f-head" points="130,846 124.5,836 135.5,836"/>
<circle class="f-ink" cx="130" cy="12" r="9"/>
<circle class="f-ring" cx="130" cy="859" r="12"/><circle class="f-ink" cx="130" cy="859" r="7"/>
<rect class="f-a" x="25" y="39" width="210" height="38" rx="14"/>
<text class="f-m" x="130" y="62.9">Saisir les critères</text>
<rect class="f-a" x="25" y="101" width="210" height="38" rx="14"/>
<text class="f-m" x="130" y="124.9">Afficher les voitures</text>
<rect class="f-a" x="30" y="217" width="200" height="38" rx="14"/>
<text class="f-m" x="130" y="240.9">Sélectionner la voiture</text>
<rect class="f-a" x="30" y="279" width="200" height="38" rx="14"/>
<text class="f-m" x="130" y="302.9">Afficher les infos</text>
<rect class="f-a" x="30" y="395" width="200" height="38" rx="14"/>
<text class="f-m" x="130" y="418.9">Saisir la date de demande</text>
<rect class="f-a" x="236" y="209" width="112" height="54" rx="14"/>
<text class="f-m" x="292" y="231.9">Saisir le</text>
<text class="f-m" x="292" y="249.9">véhicule</text>
<rect class="f-a" x="25" y="505" width="210" height="54" rx="14"/>
<text class="f-m" x="130" y="527.9">Saisir les dates de</text>
<text class="f-m" x="130" y="545.9">réception et restitution</text>
<rect class="f-a" x="30" y="629" width="200" height="38" rx="14"/>
<text class="f-m" x="130" y="652.9">Afficher les assurances</text>
<rect class="f-a" x="30" y="691" width="200" height="38" rx="14"/>
<text class="f-m" x="130" y="714.9">Choisir l’assurance</text>
<rect class="f-a" x="35" y="789" width="190" height="38" rx="14"/>
<text class="f-m" x="130" y="812.9">Enregistrer la fiche</text>
<path class="f-hol" d="M130,154 L210,176 L130,198 L50,176 Z"/>
<text class="f-s" x="130" y="180.6">Voiture existe ?</text>
<path class="f-hol" d="M130,334 L228,356 L130,378 L32,356 Z"/>
<text class="f-s" x="130" y="360.6">Sous garantie ?</text>
<path class="f-hol" d="M130,456 L144,470 L130,484 L116,470 Z"/>
<path class="f-hol" d="M130,568 L228,590 L130,612 L32,590 Z"/>
<text class="f-s" x="130" y="594.6">Payé par l’assurance ?</text>
<path class="f-hol" d="M130,744 L144,758 L130,772 L116,758 Z"/>
<text class="f-c f-l" x="138" y="211">[oui]</text>
<text class="f-c f-l" x="212" y="170">[non]</text>
<text class="f-c f-l" x="138" y="391">[oui]</text>
<text class="f-c f-l" x="20" y="380">[non]</text>
<text class="f-c f-l" x="138" y="625">[oui]</text>
<text class="f-c f-l" x="262" y="620">[non]</text>
</svg>
</figure>
<p class="caption">Les trois entrées du petit losange sont le « dans tous les cas » du texte. La deuxième fusion rejoint la branche assurance.</p>

**Vérifie le résultat.** Chaque « si » a un losange avec deux gardes. Chaque branche revient par une fusion. Un seul début, une seule fin.

### Exemple résolu : compiler, lier, tester (examen 2026)

**Énoncé.** Développer un composant : (a) éditer le code source ; (b) compiler ; (c) s'il y a des erreurs, retourner en (a) ; (d) sinon faire l'édition de liens ; (e) s'il y a des erreurs, retourner en (a) ; (f) sinon générer le composant ; (g) réaliser les tests unitaires ; (h) générer un rapport de tests ; (i) si les tests ne sont pas concluants, retourner en (a) ; (j) sinon le processus est terminé. Un développeur et un testeur se partagent le travail. Dessine le diagramme d'activités avec leurs couloirs.

**Étape 1 : les couloirs.** Deux colonnes : Développeur et Testeur. Les étapes (a) à (f) sont au développeur. Les étapes (g) à (i) sont au testeur.

**Étape 2 : les boucles.** « Retourner en (a) » apparaît trois fois. Les trois flèches doivent arriver au même point avant « Éditer le code source ». Place une fusion juste au-dessus : la flèche du début et les trois boucles y entrent.

**Étape 3 : les décisions.** Chaque « s'il y a des erreurs » est un losange : `[oui]` revient en arrière, `[non]` continue.

**Étape 4 : le passage de main.** La flèche de « Générer le composant » vers « Tests unitaires » passe dans le couloir du testeur.

<figure class="fig">
<svg viewBox="0 0 350 644" role="img" aria-label="Diagramme d’activité à deux couloirs : développer un composant">
<rect class="f-box" x="4" y="2" width="210" height="640" rx="6"/>
<text class="f-s f-b" x="109" y="22.9">Développeur</text>
<rect class="f-box" x="218" y="2" width="128" height="640" rx="6"/>
<text class="f-s f-b" x="282" y="22.9">Testeur</text>
<path class="f-line" d="M110,53 L110,60"/>
<polygon class="f-head" points="110,70 104.5,60 115.5,60"/>
<path class="f-line" d="M110,94 L110,99"/>
<polygon class="f-head" points="110,109 104.5,99 115.5,99"/>
<path class="f-line" d="M110,147 L110,161"/>
<polygon class="f-head" points="110,171 104.5,161 115.5,161"/>
<path class="f-line" d="M110,209 L110,220"/>
<polygon class="f-head" points="110,230 104.5,220 115.5,220"/>
<path class="f-line" d="M110,270 L110,281"/>
<polygon class="f-head" points="110,291 104.5,281 115.5,281"/>
<path class="f-line" d="M110,329 L110,340"/>
<polygon class="f-head" points="110,350 104.5,340 115.5,340"/>
<path class="f-line" d="M110,390 L110,397"/>
<polygon class="f-head" points="110,407 104.5,397 115.5,397"/>
<path class="f-line" d="M54,370 L16,370 L16,82 L88,82"/>
<polygon class="f-head" points="98,82 88,87.5 88,76.5"/>
<path class="f-line" d="M195,434 L218,434"/>
<polygon class="f-head" points="228,434 218,439.5 218,428.5"/>
<path class="f-line" d="M280,461 L280,473"/>
<polygon class="f-head" points="280,483 274.5,473 285.5,473"/>
<path class="f-line" d="M280,537 L280,552"/>
<polygon class="f-head" points="280,562 274.5,552 285.5,552"/>
<path class="f-line" d="M280,602 L280,608"/>
<polygon class="f-head" points="280,618 274.5,608 285.5,608"/>
<path class="f-line" d="M338,582 L342,582 L342,82 L132,82"/>
<polygon class="f-head" points="122,82 132,76.5 132,87.5"/>
<path class="f-line" d="M54,250 L16,250"/>
<circle class="f-ink" cx="110" cy="44" r="9"/>
<circle class="f-ring" cx="280" cy="630" r="12"/><circle class="f-ink" cx="280" cy="630" r="7"/>
<rect class="f-a" x="25" y="109" width="170" height="38" rx="14"/>
<text class="f-m" x="110" y="132.9">Éditer le code source</text>
<rect class="f-a" x="25" y="171" width="170" height="38" rx="14"/>
<text class="f-m" x="110" y="194.9">Compiler</text>
<rect class="f-a" x="25" y="291" width="170" height="38" rx="14"/>
<text class="f-m" x="110" y="314.9">Édition de liens</text>
<rect class="f-a" x="25" y="407" width="170" height="54" rx="14"/>
<text class="f-m" x="110" y="429.9">Générer le</text>
<text class="f-m" x="110" y="447.9">composant</text>
<rect class="f-a" x="228" y="407" width="104" height="54" rx="14"/>
<text class="f-m" x="280" y="429.9">Tests</text>
<text class="f-m" x="280" y="447.9">unitaires</text>
<rect class="f-a" x="228" y="483" width="104" height="54" rx="14"/>
<text class="f-m" x="280" y="505.9">Rapport</text>
<text class="f-m" x="280" y="523.9">de tests</text>
<path class="f-hol" d="M110,70 L122,82 L110,94 L98,82 Z"/>
<path class="f-hol" d="M110,230 L166,250 L110,270 L54,250 Z"/>
<text class="f-s" x="110" y="254.6">Erreurs ?</text>
<path class="f-hol" d="M110,350 L166,370 L110,390 L54,370 Z"/>
<text class="f-s" x="110" y="374.6">Erreurs ?</text>
<path class="f-hol" d="M280,562 L338,582 L280,602 L222,582 Z"/>
<text class="f-s" x="280" y="586.6">Réussis ?</text>
<text class="f-c f-l" x="22" y="240">[oui]</text>
<text class="f-c f-l" x="22" y="360">[oui]</text>
<text class="f-c f-l" x="118" y="286">[non]</text>
<text class="f-c f-l" x="118" y="404">[non]</text>
<text class="f-c f-l" x="288" y="614">[oui]</text>
<text class="f-c f-e" x="336" y="552">[non]</text>
</svg>
</figure>
<p class="caption">Chaque échec revient au même petit losange, juste au-dessus d’Éditer le code source. La flèche de Générer vers les tests traverse la ligne des couloirs : le travail change de mains.</p>

**Vérifie le résultat.** Chaque action est dans le couloir de qui la fait. Trois boucles, une fusion. La seule fin arrive après des tests réussis.

### Erreurs fréquentes

- **Dessiner un état par événement.** Un état est une situation qui dure ; un événement est l'instant qui la change.
- **Oublier l'événement sur une transition.** Seuls les diagrammes d'activités ont des transitions automatiques.
- **Répéter la même sortie depuis chaque état.** Utilise un état composite et dessine la sortie une fois.
- **Écrire la condition comme un événement.** « S'il est valide » est une garde `[valide]`, pas un événement.
- **Confondre décision et fourche.** Une décision prend un chemin ; une fourche prend tous les chemins à la fois.
- **Oublier la fusion après « dans tous les cas ».** Sans elle, les branches ne se rejoignent jamais.
- **Mettre une action dans le mauvais couloir.** Demande-toi qui la fait, pas à qui elle profite.

### En une phrase

Un diagramme d'états suit un objet avec des flèches `evenement [garde] / action` ; un diagramme d'activités suit un processus avec décisions, fusions, fourches et couloirs.

## Learn (beginner)

### Ce que tu sauras faire

- Dessiner le diagramme d'états d'un objet à partir d'un court texte.
- Écrire correctement une étiquette de transition `evenement [garde] / action`.
- Utiliser un état composite pour ne pas répéter les flèches.
- Dessiner un diagramme d'activités avec décisions, fusions, retours en arrière, fourches et couloirs.
- Choisir lequel des deux diagrammes une question demande.

### Étape 1 : états et événements

Un **état** est une situation qui dure un moment, comme un téléphone « verrouillé ». Un **événement** est quelque chose qui arrive à un instant, comme « code PIN saisi ». Les événements font passer l'objet d'un état à un autre.

```mermaid
stateDiagram-v2
  [*] --> Verrouille
  Verrouille --> Deverrouille : pinOk
  Deverrouille --> Verrouille : after(30 s)
```

Ligne par ligne : le point noir pointe vers `Verrouille`, l'état du départ. Un bon code PIN fait passer le téléphone à `Deverrouille`. Après 30 secondes sans usage, il revient à `Verrouille`.

<details><summary>Essaie : « le téléphone sonne », est-ce un état ou un événement ?</summary>

Un événement : il arrive à un instant. « En train de sonner », la période où le téléphone sonne, pourrait être un état.

</details>

### Étape 2 : l'étiquette complète d'une transition

Une étiquette de transition a trois parties : `evenement [garde] / action`.

- L'**événement** est ce qui arrive.
- La **garde**, entre crochets, est une condition. La flèche est prise seulement si elle est vraie.
- L'**action**, après la barre, est une chose courte faite pendant le passage.

Exemple : `echecEtMat [valide] / blancsGagnants`. Ligne par ligne : un joueur demande l'échec et mat ; la partie avance seulement si l'échec et mat est valide ; puis elle exécute `blancsGagnants`.

<details><summary>Essaie : « quand le code PIN est faux pour la troisième fois, le téléphone bloque la SIM ». Écris l'étiquette.</summary>

`pinFaux [troisieme essai] / bloquerSim`. L'événement est le code faux, la garde est « troisième essai », et bloquer la SIM est l'action.

</details>

### Étape 3 : début et fin

Chaque diagramme d'états a un **état initial**, un point noir. Sa flèche pointe vers le premier vrai état.

Un **état final** est un point dans un cercle. Dessine-le seulement quand la vie de l'objet se termine, comme une partie qui finit. Une saison ou un feu tricolore ne finit jamais, donc il n'a pas d'état final.

<details><summary>Essaie : une partie d'échecs a-t-elle un état final ? Et un feu tricolore ?</summary>

La partie, oui : elle finit par une victoire ou une égalité. Le feu, non : il tourne en boucle pour toujours.

</details>

### Étape 4 : regrouper des états

Quand le même événement peut arriver depuis plusieurs états, tu peux mettre ces états dans une boîte : un **état composite**. Une flèche qui part de la boîte veut dire « depuis n'importe quel état à l'intérieur ».

```mermaid
stateDiagram-v2
  [*] --> EnPoste
  state EnPoste {
    [*] --> Active
    Active --> EnConge : conge
    EnConge --> Active : retour
  }
  EnPoste --> Retraite : retraite
  Retraite --> [*]
```

Ligne par ligne : la personne commence active, peut partir en congé et revenir. La retraite peut arriver dans les deux situations, donc une seule flèche sort de la boîte `EnPoste`.

<details><summary>Essaie : trois états et quatre événements de fin. Combien de flèches de fin avec et sans boîte ?</summary>

Sans : 3 × 4 = 12 flèches. Avec un état composite : 4 flèches, une par événement.

</details>

### Étape 5 : un diagramme d'activités est une recette

Un **diagramme d'activités** montre les étapes d'un processus, comme une recette. Chaque **action** est une boîte nommée par un verbe. Les flèches vont d'une action à la suivante, sans événement écrit : l'étape suivante commence quand la précédente finit.

```mermaid
flowchart TD
  S((debut)) --> A[Editer le code]
  A --> B[Compiler le code]
  B --> E((fin))
```

Ligne par ligne : début, éditer le code, le compiler, fin. Chaque flèche part dès que l'étape d'avant est finie.

<details><summary>Essaie : pourquoi n'y a-t-il pas d'événement sur ces flèches ?</summary>

Dans un diagramme d'activités, une transition part toute seule quand l'action finit. Les événements appartiennent aux diagrammes d'états.

</details>

### Étape 6 : décisions, fusions et retours en arrière

Une **décision** est un losange avec une entrée et plusieurs sorties, chacune avec une garde. Une **fusion** est un losange où plusieurs chemins se rejoignent. Une flèche qui remonte vers une action précédente fait une **boucle**.

```mermaid
flowchart TD
  A[Compiler le code] --> D{Erreurs ?}
  D -- oui --> E[Editer le code]
  E --> A
  D -- non --> L[Edition de liens]
```

Ligne par ligne : après la compilation, teste les erreurs. S'il y en a, édite le code et recompile. Sinon, passe à l'édition de liens.

<details><summary>Essaie : que te dit de dessiner « dans tous les cas, saisir les dates » ?</summary>

Une fusion : les branches de la décision précédente se rejoignent dans un losange, puis « Saisir les dates » vient une seule fois.

</details>

### Étape 7 : fourches, jonctions et couloirs

Une **fourche** est une barre épaisse qui lance plusieurs actions en même temps. Une **jonction** est une barre épaisse qui attend qu'elles soient toutes finies. Un **couloir** est une colonne pour un acteur ; chaque action va dans le couloir de celui qui la fait.

Exemple : après « Accepter la commande », une fourche lance « Préparer les articles » (couloir entrepôt) et « Envoyer la facture » (couloir comptabilité). Une jonction attend les deux avant « Expédier la commande ».

<details><summary>Essaie : « le testeur réalise les tests unitaires ». Dans quel couloir va l'action ?</summary>

Le couloir du testeur. Chaque action est dans le couloir de l'acteur qui la réalise.

</details>

### Méthode pour l'examen : diagramme d'états à partir d'un texte

1. Nomme la seule classe dont parle le diagramme.
2. Écris chaque situation du texte comme un état.
3. Dessine le point initial vers le premier état, et un état final seulement si la vie se termine.
4. Pour chaque événement, dessine une flèche depuis chaque état où il peut arriver.
5. Ajoute des gardes pour les conditions « si » et `/ action` pour ce qui est « déclenché ».
6. Si un événement part de plusieurs états, entoure-les d'un état composite et dessine-le une fois.

### Méthode pour l'examen : diagramme d'activités à partir d'un texte

1. Si des acteurs sont cités, dessine un couloir par acteur.
2. Transforme chaque verbe en action, dans l'ordre, dans le bon couloir.
3. Chaque « si » donne une décision avec une garde sur chaque sortie.
4. « Dans tous les cas » donne une fusion ; « on retourne en » donne une flèche qui remonte.
5. « En même temps » donne une fourche puis, plus loin, une jonction.
6. Termine par le nœud final.

### Méthode pour l'examen : quel diagramme ?

1. « La vie d'un objet », « les états de », des événements : diagramme d'états.
2. « Les étapes de », « le processus », « avec les couloirs » : diagramme d'activités.

### Exercice type examen, résolu lentement

**Texte.** Un colis est enregistré, puis préparé. Quand il est remis au transporteur, il est en transit. À l'arrivée, il est en livraison. Si le client est présent, il est livré. Sinon, un avis est laissé et le colis attend au point relais. Il est livré quand le client le récupère, ou renvoyé à l'expéditeur au bout de 10 jours. Un colis peut être perdu à tout moment entre l'enregistrement et la livraison. Dessine le diagramme d'états de `Colis`.

**Décision 1 : les états.** `Prepare`, `EnTransit`, `EnLivraison`, `AuPointRelais`. Livré, renvoyé et perdu terminent le trajet du colis, donc chacun mène à l'état final.

**Décision 2 : les événements et les gardes.** `remisTransporteur`, `arrivee`, `tentativeLivraison [client present]`, `tentativeLivraison [client absent] / laisserAvis`, `recupere`, `after(10 jours)`, `perte`.

**Décision 3 : la sortie commune.** « Perdu à tout moment » vaut pour les quatre états. Entoure-les d'un état composite `EnRoute` et dessine `perte` une fois.

```mermaid
stateDiagram-v2
  [*] --> EnRoute : enregistrement
  state EnRoute {
    [*] --> Prepare
    Prepare --> EnTransit : remisTransporteur
    EnTransit --> EnLivraison : arrivee
    EnLivraison --> AuPointRelais : tentativeLivraison [client absent] / laisserAvis
  }
  EnLivraison --> Livre : tentativeLivraison [client present]
  AuPointRelais --> Livre : recupere
  AuPointRelais --> Renvoye : after(10 jours)
  EnRoute --> Perdu : perte
  Livre --> [*]
  Renvoye --> [*]
  Perdu --> [*]
```

<p class="caption">Deux flèches partent de EnLivraison avec le même événement ; leurs gardes décident laquelle est prise.</p>

**Vérifie.** Chaque situation est un état, chaque événement est sur une flèche. Les deux gardes de `tentativeLivraison` ne peuvent pas être vraies en même temps. `after(10 jours)` compte à partir de l'entrée dans `AuPointRelais`.

### À retenir

- Un état dure ; un événement arrive à un instant.
- Étiquette : `evenement [garde] / action`.
- Un diagramme d'états parle d'une seule classe.
- Une sortie commune à plusieurs états : utilise un état composite.
- Activités : la décision prend un chemin, la fourche les prend tous ; fusion et jonction les ramènent.
- Couloirs : chaque action dans le couloir de celui qui la fait.

## Key points

- Diagramme d'états : un objet, des états, des transitions, des événements.
- L'état initial est un point noir. L'état final est un point dans un cercle.
- Événements : signal, appel, changement `when(...)`, temporel `after(...)`.
- Diagramme d'activités : flux d'un processus, les transitions sont automatiques.
- Les diagrammes d'activités peuvent utiliser des décisions, des débranchements et des couloirs.

## Cards

Q: Que décrit un diagramme d'états-transitions ?
A: Le comportement dynamique d'un seul objet au cours de sa vie, sous forme d'états et de transitions.

Q: À combien de classes appartient un diagramme d'états ?
A: Exactement une.

Q: Quatre types d'événement dans un diagramme d'états ?
A: Signal, appel, changement et temporel.

Q: Comment s'écrit un événement temporel ?
A: `after(durée)` pour un temps relatif, ou `when(date = ...)` pour un temps absolu.

Q: Symboles de l'état initial et de l'état final ?
A: Un point noir pour l'état initial, un point dans un cercle pour l'état final.

Q: Diagramme d'activités ou diagramme d'états ?
A: Le diagramme d'activités montre le flux d'un processus. Le diagramme d'états montre l'évolution d'un objet.

Q: Qu'est-ce qui déclenche une transition dans un diagramme d'activités ?
A: La fin de l'activité précédente. C'est automatique.

Q: Que sont les couloirs (swimlanes) ?
A: Des colonnes ou lignes qui montrent quel acteur ou quelle partie est responsable de chaque activité.

Q: Quelles sont les trois parties d'une étiquette de transition ?
A: `evenement [garde] / action` : ce qui arrive, la condition qui doit être vraie, et l'action courte faite pendant le passage.

Q: À quoi sert un état composite ?
A: À regrouper des états qui ont la même sortie, pour dessiner la flèche de sortie une seule fois depuis le groupe.

Q: Qu'est-ce qu'une transition réflexive ?
A: Une flèche qui sort d'un état et y revient, souvent avec une action (`after(24 h) / facturerPenalite`).

Q: Décision ou fusion dans un diagramme d'activités ?
A: Une décision sépare le flot en chemins avec des gardes, un seul est pris. Une fusion rassemble ces chemins.

Q: Fourche ou jonction ?
A: Une fourche lance plusieurs actions en même temps. Une jonction attend qu'elles soient toutes finies.

Q: Comment dessiner « s'il y a des erreurs, on retourne à l'édition » dans un diagramme d'activités ?
A: Une décision après l'étape, avec la flèche `[erreurs]` qui remonte vers l'action d'édition.

## Quiz

### Quel événement est `after(3 mois)` ?
- [ ] Signal
- [ ] Appel
- [x] Temporel
> C'est un événement temporel.

### Combien de classes couvre un diagramme d'états ?
- [x] Une
- [ ] Deux
- [ ] Toutes les classes
> Il est toujours lié à une seule classe.

### Quel diagramme convient à « étapes du traitement d'une commande » ?
- [ ] Diagramme d'états
- [x] Diagramme d'activités
- [ ] Diagramme de classes
> Il montre le flux d'un processus.

### Quel symbole marque le début d'un diagramme d'états ?
- [x] Un point noir
- [ ] Un losange
- [ ] Un double cercle
> Le point noir est l'état initial.

## Practice

1. Dessine les états d'un feu de circulation.
   <details><summary>Solution</summary>

   États : Vert, Orange, Rouge. Transitions : Vert vers Orange `after(30 s)`, Orange vers Rouge `after(5 s)`, Rouge vers Vert `after(30 s)`. Départ au Rouge.

   </details>

2. Dessine le diagramme d'activités de « se connecter ».
   <details><summary>Solution</summary>

   Début, puis « Saisir login et mot de passe », puis une décision « Correct ? ». Si oui, « Afficher la page d'accueil » puis Fin. Si non, « Afficher une erreur » et retour à « Saisir login et mot de passe ».

   </details>

3. Une chambre d'hôtel est libre. Quand elle est réservée, elle est réservée ; quand le client arrive, elle est occupée. Au départ, elle passe au ménage, puis redevient libre quand le ménage est fini. Une réservation annulée avant l'arrivée rend la chambre libre. Qu'elle soit libre, réservée ou au ménage, la chambre peut être fermée pour travaux, et elle rouvre libre. Dessine le diagramme d'états de `Chambre`.
   <details><summary>Solution</summary>

   États `Libre`, `Reservee`, `Occupee`, `Menage`, `FermeeTravaux`. Flèches : `Libre -> Reservee : reservation`, `Reservee -> Occupee : arrivee`, `Reservee -> Libre : annulation`, `Occupee -> Menage : depart`, `Menage -> Libre : menageFini`. Mets `Libre`, `Reservee` et `Menage` dans un état composite `Ouverte`, avec `Ouverte -> FermeeTravaux : fermerTravaux` et `FermeeTravaux -> Ouverte : rouvrir`. Une chambre n'est jamais détruite, donc il n'y a pas d'état final.

   </details>

4. Un client commande en ligne. Le site vérifie le stock. Si un produit manque, le client est prévenu et le processus s'arrête. Sinon le client paie. Si le paiement échoue, le client peut payer à nouveau. Quand le paiement réussit, l'entrepôt prépare le colis et, en même temps, la comptabilité envoie la facture. Quand les deux sont faits, l'entrepôt expédie le colis. Dessine le diagramme d'activités avec les couloirs Client, Site, Entrepôt, Comptabilité.
   <details><summary>Solution</summary>

   Couloir Client : début, « Passer la commande ». Couloir Site : « Vérifier le stock », décision `[manquant]` vers « Prévenir le client » puis fin, `[en stock]` vers « Payer » dans le couloir Client. Couloir Site : « Vérifier le paiement », décision `[échec]` qui remonte vers « Payer », `[ok]` vers une fourche. Couloir Entrepôt : « Préparer le colis ». Couloir Comptabilité : « Envoyer la facture ». Une jonction après les deux, puis « Expédier le colis » dans le couloir Entrepôt, puis fin.

   </details>
