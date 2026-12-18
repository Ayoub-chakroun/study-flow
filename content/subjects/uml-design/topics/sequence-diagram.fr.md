---
id: sequence-diagram
title: Diagrammes de séquence
lang: fr
---

## Learn

Un **diagramme de séquence** montre **comment** les acteurs et les parties du système échangent des messages au fil du temps. Il a deux usages principaux :

1. Documenter un cas d'utilisation (vue fonctionnelle).
2. Décrire des interactions précises entre objets (vue dynamique).

### Disposition

- Chaque participant a une **ligne de vie**, une ligne verticale pointillée qui descend. Le temps s'écoule vers le bas.
- Les messages sont des flèches horizontales entre les lignes de vie.
- Un rectangle fin sur une ligne de vie est une **activation** : la période où l'objet travaille.

### Types de message

| Type | Flèche | Signification |
| --- | --- | --- |
| Synchrone | trait plein, tête pleine | l'émetteur attend la réponse (un appel de méthode) |
| Asynchrone | trait plein, tête ouverte | l'émetteur continue tout de suite |
| Retour | trait pointillé | la réponse à un message synchrone (facultatif) |
| Réflexif | flèche qui revient sur la même ligne de vie | un objet appelle sa propre méthode, ou une récursion |
| Trouvé / perdu | depuis ou vers un point noir | origine inconnue / jamais reçu |

### Fragments combinés

Un fragment est un bloc encadré avec un mot-clé :

- `opt` : s'exécute seulement si une condition est vraie.
- `alt` : si / sinon, avec plusieurs parties.
- `loop` : se répète tant qu'une condition est vraie.
- `break` : s'exécute, puis quitte le fragment englobant.
- `ref` : renvoie à un autre diagramme de séquence, comme un appel de fonction.

Les diapos du cours ajoutent trois règles. Un `opt` équivaut à un `alt` à une seule branche et sans `else`. Une partie d'un `alt` sans garde compte comme vraie, et `else` est vrai quand aucune autre garde ne l'est. Un seul message répété peut s'écrire sans cadre : `*[condition] message()`, l'étoile veut dire « répéter ».

Un objet qui disparaît se termine par une **croix** en bas de sa ligne de vie : c'est une destruction.

### Niveau analyse : acteur et système

Au niveau analyse, le système est une **boîte noire**. Le diagramme contient l'acteur et une seule ligne de vie pour le système :

- les messages portent des noms liés au cas d'utilisation, ce ne sont pas de vraies méthodes ;
- les arguments sont des données simples (texte, nombres) saisies par l'utilisateur ;
- les valeurs de retour sont ce qui est affiché.

### Exemple : retirer de l'argent

<figure class="fig">
<svg viewBox="0 0 340 442" role="img" aria-label="Retrait d'argent : les messages dans le temps">
<circle class="f-ring" cx="52" cy="9" r="7"/>
<path class="f-rule" d="M52,16 V34 M40,23 H64 M42,48 L52,34 L62,48"/>
<text class="f-s" x="52" y="66.9">Client</text>
<rect class="f-a" x="210" y="14" width="124" height="40" rx="4"/>
<text class="f-b" x="272" y="39.6">Système</text>
<path class="f-conn f-dash" d="M52,82 V412 M272,56 V412"/>
<path class="f-line" d="M52,96 L262.0,96.0"/>
<polygon class="f-head" points="270.0,96.0 259.0,102.0 259.0,90.0"/>
<text class="f-c" x="162" y="90.2">insererCarte(carte)</text>
<path class="f-line f-dash" d="M272,136 L62.0,136.0"/>
<polygon class="f-head" points="54.0,136.0 65.0,130.0 65.0,142.0"/>
<text class="f-c" x="162" y="130.2">demanderCode</text>
<path class="f-line" d="M52,176 L262.0,176.0"/>
<polygon class="f-head" points="270.0,176.0 259.0,182.0 259.0,170.0"/>
<text class="f-c" x="162" y="170.2">saisirCode(code)</text>
<path class="f-line" d="M14,196 H330 V402 H14 Z"/>
<path class="f-hol" d="M14,196 H56 V210 L50,218 H14 Z"/>
<text class="f-c f-b" x="35" y="212.2">alt</text>
<text class="f-c f-acc f-l" x="64" y="213.2">[code correct]</text>
<path class="f-line f-dash" d="M272,240 L62.0,240.0"/>
<polygon class="f-head" points="54.0,240.0 65.0,234.0 65.0,246.0"/>
<text class="f-c" x="162" y="234.2">afficherMenu</text>
<path class="f-line" d="M52,280 L262.0,280.0"/>
<polygon class="f-head" points="270.0,280.0 259.0,286.0 259.0,274.0"/>
<text class="f-c" x="162" y="274.2">retirer(montant)</text>
<path class="f-line f-dash" d="M272,320 L62.0,320.0"/>
<polygon class="f-head" points="54.0,320.0 65.0,314.0 65.0,326.0"/>
<text class="f-c" x="162" y="314.2">donnerBillets</text>
<path class="f-line f-dash" d="M14,340 H330"/>
<text class="f-c f-acc f-l" x="22" y="358.2">[code faux]</text>
<path class="f-line f-dash" d="M272,384 L62.0,384.0"/>
<polygon class="f-head" points="54.0,384.0 65.0,378.0 65.0,390.0"/>
<text class="f-c" x="162" y="378.2">afficherErreur</text>
<text class="f-xs" x="170" y="434.6">le temps descend</text>
</svg>
</figure>

<p class="caption">Un bloc alt a deux parties. Une seule des deux est exécutée.</p>

### Niveau conception

Plus tard, les messages à l'intérieur du système deviennent des **opérations du diagramme de classes**. Un message de `objA : ClasseA` vers `objB : ClasseB` doit être une opération de `ClasseB`.

### D'une description numérotée à un diagramme

L'examen donne souvent les étapes d'un cas d'utilisation, numérotées, et demande le diagramme de séquence. Chaque étape devient un message, parfois deux. Garde l'ordre du texte : l'étape 1 en haut, la dernière en bas.

Pour chaque étape, pose trois questions. Qui envoie ? Qui reçoit ? Comment s'appelle le message ? Une étape comme « le système interroge le système central pour vérifier le solde » est un message du système vers le système central, puis un retour.

### Acteurs secondaires et autres systèmes

L'**acteur** principal lance le cas d'utilisation. Un **acteur secondaire** est une autre personne ou un autre système que le système appelle pendant le cas, comme une banque ou un serveur central. Il a sa propre ligne de vie, à droite.

L'acteur ne parle jamais directement à l'acteur secondaire. Le système est au milieu et transmet les demandes.

```mermaid
sequenceDiagram
  actor G as Guichetier
  participant S as Systeme guichet
  participant C as Systeme central
  G->>S: saisirCompte(numero)
  S->>C: validerCompte(numero)
  C-->>S: compteValide
  S-->>G: compteAccepte
```

<p class="caption">Le guichetier parle au système guichet ; seul le système parle au système central.</p>

### Les gardes des fragments

Une **garde** est la condition entre crochets qui décide si une partie d'un fragment s'exécute. Chaque partie d'un `alt` a sa garde : `[stock ok]` et `[rupture de stock]`. Une seule partie s'exécute.

Un `loop` peut porter un nombre ou une condition : `loop [5 fois]`, `loop [pour chaque prêt]`, `loop [tant que code faux, au plus 3]`. Les fragments peuvent s'imbriquer : un `opt` dans un `loop` teste quelque chose à chaque tour.

| Mots du texte | Fragment |
| --- | --- |
| « si ... » sans « sinon » | `opt [condition]` |
| « si ... sinon ... », « soit ... soit ... » | `alt` avec une garde par partie |
| « pour chaque », « exactement 5 fois », « un à la fois » | `loop` |
| « utilise le cas X », « voir X » | `ref X` |

<details><summary>Vérifie-toi : « tu mets exactement 5 olives, une olive à la fois ». Quel fragment, avec quelle garde ?</summary>

Un `loop [5 fois]` autour des deux messages qui prennent une olive et la posent sur le pain. « Une à la fois » te dit que chaque tour de boucle traite une olive.

</details>

### Les objets au niveau conception

Au niveau conception, chaque ligne de vie est un objet écrit `nom : Classe`, comme `p : Pret`. Chaque message est une opération de la classe du receveur, avec des parenthèses : `estEnRetard()`.

Un objet peut appeler sa propre opération : la flèche revient sur sa ligne de vie. Un message de **création** fabrique un nouvel objet ; sa ligne de vie commence à cette flèche, pas en haut.

```mermaid
sequenceDiagram
  participant S as Systeme
  participant A as a : Adherent
  S->>A: peutEmprunter()
  A->>A: compterPrets()
  A-->>S: oui
  create participant P as p : Pret
  S->>P: new(date, dateRetour)
```

<p class="caption">L'objet Pret n'apparaît qu'au moment où il est créé, plus bas.</p>

<details><summary>Vérifie-toi : la flèche `verifierStock()` va du système vers `p : Produit`. Quelle classe doit avoir `verifierStock()` ?</summary>

`Produit`. C'est le receveur qui fait le travail, donc l'opération appartient à la classe du receveur.

</details>

### Interface, gestionnaire et données : la disposition du prof

Toutes les corrections de CSI et de DS de ce cours dessinent une séquence de conception avec les mêmes quatre sortes de lignes de vie, de gauche à droite :

1. **L'acteur**, qui saisit et clique.
2. **Une interface** (`: Interface d'ajout`), l'écran que voit l'acteur. L'acteur ne parle qu'à l'interface.
3. **Un gestionnaire** (`: Gestionnaire d'ajout`), le contrôleur qui vérifie et décide. L'interface lui transmet la demande.
4. **Les données** (`: Médecin`, `: BDUsers`), les objets stockés. Seul le gestionnaire les lit ou les écrit.

```mermaid
sequenceDiagram
  actor A as : Administrateur
  participant I as : Interface d'ajout
  participant G as : Gestionnaire d'ajout
  participant E as : Médecin
  A->>I: 1 : saisir les informations()
  A->>I: 2 : valider()
  I->>G: 3 : demander ajout()
  G->>E: 4 : select()
  E-->>G: 5 : réponse
  alt Non (médecin existe déjà ?)
    G->>E: 6 : insert()
    G->>I: 7 : afficher succès()
  else oui
    G->>I: 8 : afficher message d'erreur()
  end
```

<p class="caption">L'acteur parle à l'interface, l'interface au gestionnaire, le gestionnaire aux données.</p>

- Un nouvel écran qui s'ouvre (la page d'accueil après la connexion) est **créé** : sa boîte commence à la flèche qui le crée, plus bas.
- La correction de CSI 2023 dessine ces trois objets avec leurs symboles UML : un cercle avec une barre à gauche pour l'interface (*boundary*), un cercle avec une flèche en haut pour le gestionnaire (*control*), un cercle posé sur un trait pour les données (*entity*). Les diapos du cours n'enseignent pas ces symboles, donc une boîte avec le nom suffit, sauf si l'énoncé les demande.
- Les corrections de 2024 et 2025 renvoient la réponse par le gestionnaire et l'interface. Celle de 2023 laisse une fois la base répondre directement à l'acteur. Repasser par le gestionnaire est le choix le plus sûr.

### Exemple résolu : réserver des places de cinéma

**Énoncé.** Un client réserve des places pour une séance. 1. Le client choisit une séance. 2. Le système affiche les places libres. 3. Le client choisit des places. 4. Pour chaque place, le système vérifie qu'elle est encore libre. 5. Si toutes sont libres, le système demande à la banque de prendre le paiement. 6. Si la banque accepte, le système crée la réservation et la confirme ; sinon il affiche « paiement refusé ». 7. Si une place a été prise entre-temps, le système affiche « place prise ». Dessine le diagramme de séquence de conception avec les objets `s : Seance` et `r : Reservation`.

**Étape 1 : les lignes de vie.** L'acteur `Client`, puis `Systeme`, puis l'objet `s : Seance`, la `Banque` externe et `r : Reservation`, créé tard.

**Étape 2 : les messages simples.** Les étapes 1 à 3 sont des messages entre le client et le système, avec leurs retours.

**Étape 3 : la boucle.** « Pour chaque place » donne `loop [pour chaque place choisie]` autour de `estLibre(place)` envoyé à `s`.

**Étape 4 : les décisions.** Les étapes 5 et 7 forment un seul choix : toutes libres, ou une place prise. C'est un `alt` externe. Dans la partie « toutes libres », l'étape 6 est un second choix : un `alt` interne pour la réponse de la banque.

```mermaid
sequenceDiagram
  actor C as Client
  participant Sys as Systeme
  participant S as s : Seance
  participant Bq as Banque
  C->>Sys: choisirSeance(id)
  Sys->>S: placesLibres()
  S-->>Sys: liste
  Sys-->>C: afficherPlaces(liste)
  C->>Sys: choisirPlaces(places)
  loop pour chaque place choisie
    Sys->>S: estLibre(place)
    S-->>Sys: oui ou non
  end
  alt toutes les places libres
    Sys->>Bq: prendrePaiement(montant)
    Bq-->>Sys: reponse
    alt paiement accepte
      create participant R as r : Reservation
      Sys->>R: new(seance, places)
      Sys->>S: reserver(places)
      Sys-->>C: confirmation
    else paiement refuse
      Sys-->>C: paiementRefuse
    end
  else une place est prise
    Sys-->>C: placePrise
  end
```

<p class="caption">Deux cadres alt imbriqués : l'externe pour les places, l'interne pour la banque.</p>

**Vérifie le résultat.** Chaque étape numérotée a sa flèche, dans l'ordre. Chaque flèche vers `s` est une opération de `Seance`. La réservation n'existe qu'après l'acceptation du paiement.

### Erreurs fréquentes

- **Laisser l'acteur parler à la banque ou au système central.** Le système est au milieu et appelle l'acteur secondaire.
- **Mettre des noms de méthodes internes dans un diagramme d'analyse.** Au niveau analyse, le système est une boîte noire, avec des messages nommés d'après le cas d'utilisation.
- **Oublier les gardes.** Chaque partie d'un `alt` et chaque `opt` a besoin de sa condition entre crochets.
- **Dessiner « exactement 5 fois » comme cinq copies des mêmes flèches.** Utilise un seul `loop [5 fois]`.
- **Dessiner des flèches vers le haut.** Le temps descend toujours.
- **Nommer une ligne de vie de conception avec la classe seule.** Écris `p : Pret`, l'objet et sa classe.

### En une phrase

Un diagramme de séquence transforme chaque étape d'un scénario en flèche entre lignes de vie, de haut en bas, avec des cadres `alt`, `opt`, `loop` et `ref`.

## Learn (beginner)

### Ce que tu sauras faire

- Dessiner un diagramme de séquence système à partir des étapes numérotées d'un cas d'utilisation.
- Ajouter un acteur secondaire comme une banque ou un système central.
- Transformer « si », « sinon », « pour chaque » et « exactement n fois » en fragments avec gardes.
- Dessiner un diagramme de conception où chaque message est une opération d'une classe.

### Étape 1 : lignes de vie et temps

Un diagramme de séquence est une conversation dessinée comme une échelle. Chaque **participant** (une personne ou une partie du système) a une ligne verticale en pointillés, sa **ligne de vie**. Le temps va de haut en bas.

```mermaid
sequenceDiagram
  actor U as Utilisateur
  participant S as Systeme
  U->>S: connecter(id, motDePasse)
  S-->>U: bienvenue
```

Ligne par ligne : deux participants, l'utilisateur et le système. D'abord l'utilisateur envoie `connecter`. Ensuite le système répond `bienvenue`. La deuxième flèche est plus bas parce qu'elle arrive plus tard.

<details><summary>Essaie : dans quel ordre lis-tu deux flèches si l'une est au-dessus de l'autre ?</summary>

La flèche du haut arrive en premier. Le temps descend, donc tu lis le diagramme de haut en bas.

</details>

### Étape 2 : un message et sa réponse

Un **message** est une flèche pleine de l'émetteur vers le receveur. Un message **synchrone** veut dire que l'émetteur attend la réponse, comme un appel téléphonique. La réponse est un **retour**, une flèche en pointillés qui revient.

Dans le diagramme de l'étape 1, `connecter` est synchrone et `bienvenue` est son retour. Un message **asynchrone** a une pointe ouverte : l'émetteur continue sans attendre, comme un SMS.

<details><summary>Essaie : le système demande à la banque de prendre un paiement et attend « accepté ». Quelles flèches ?</summary>

Une flèche pleine `prendrePaiement(montant)` du système vers la banque, puis un retour en pointillés `accepte` de la banque vers le système. Le système attend, donc l'appel est synchrone.

</details>

### Étape 3 : le système comme une boîte noire

Au **niveau analyse**, tu n'ouvres pas le système. Tu dessines l'acteur principal, une ligne de vie appelée `Systeme`, et chaque **acteur secondaire** que le système appelle, comme un serveur central. Les messages ont des noms simples tirés du cas : `saisirMontant(100)`.

Règle : l'acteur parle au système, et seul le système parle à l'acteur secondaire.

```mermaid
sequenceDiagram
  actor G as Guichetier
  participant S as Systeme
  participant Z as Systeme central
  G->>S: demanderRetrait(100)
  S->>Z: verifierSolde(compte, 100)
  Z-->>S: soldeOk
  S-->>G: delivrer(100)
```

Ligne par ligne : le guichetier demande 100. Le système vérifie le solde auprès du système central et reçoit « ok ». Puis il dit au guichetier de délivrer l'argent.

<details><summary>Essaie : où mets-tu la flèche « le système central débite le compte » ?</summary>

Du système vers le système central (`debiter(compte, 100)`), avec un retour. Elle vient après `soldeOk` et avant `delivrer`, comme dans le texte.

</details>

### Étape 4 : les choix avec opt et alt

Un **fragment** est un cadre autour de quelques flèches, avec un mot-clé dans son coin. Une **garde** est la condition entre crochets.

- `opt [condition]` : les flèches s'exécutent seulement si la condition est vraie. Un « si » sans « sinon ».
- `alt` : deux parties ou plus, chacune avec une garde. Exactement une partie s'exécute.

```mermaid
sequenceDiagram
  actor U as Utilisateur
  participant S as Systeme
  U->>S: saisirCode(code)
  alt code correct
    S-->>U: afficherMenu
  else code faux
    S-->>U: afficherErreur
  end
```

Ligne par ligne : l'utilisateur saisit un code. S'il est correct, le système affiche le menu. Sinon il affiche une erreur. Jamais les deux.

<details><summary>Essaie : « si l'adhérent est en retard, le système envoie un rappel ». opt ou alt ?</summary>

`opt [adherent en retard]`. Il n'y a rien à faire sinon, donc il n'y a qu'une partie.

</details>

### Étape 5 : les répétitions avec loop

`loop` répète les flèches qu'il contient. Sa garde dit combien de fois ou jusqu'à quand : `[5 fois]`, `[pour chaque prêt]`, `[au plus 3 essais]`.

```mermaid
sequenceDiagram
  participant A as a : Adherent
  participant P as p : Pret
  loop pour chaque pret de l adherent
    A->>P: estEnRetard()
    P-->>A: oui ou non
  end
```

Ligne par ligne : l'adhérent demande à chacun de ses prêts « es-tu en retard ? » et reçoit oui ou non. Le cadre dit que cela se fait une fois par prêt.

<details><summary>Essaie : « tu mets 1 ou 2 œufs, un œuf à la fois ». Quels fragments ?</summary>

Un `alt` à deux parties. La partie `[1 oeuf]` contient les flèches pour un œuf. La partie `[2 oeufs]` contient un `loop [2 fois]` autour des mêmes flèches.

</details>

### Étape 6 : ouvrir la boîte au niveau conception

Au **niveau conception**, le système est découpé en objets. Chaque ligne de vie est `nom : Classe`. Chaque message est une opération de la classe du receveur, donc elle doit exister dans le diagramme de classes.

Un objet peut s'envoyer un message à lui-même : la flèche revient sur sa ligne. Une flèche de **création** fabrique un nouvel objet ; sa ligne de vie commence à cette flèche.

```mermaid
sequenceDiagram
  participant S as Systeme
  participant L as l : Livre
  S->>L: estDisponible()
  L-->>S: vrai
  S->>L: setDisponible(faux)
```

Ligne par ligne : le système demande au livre s'il est disponible, reçoit vrai, puis le marque indisponible. Les deux opérations appartiennent à la classe `Livre`.

<details><summary>Essaie : « le nombre de livres empruntés par l'adhérent augmente de un ». Quelle flèche ?</summary>

Une flèche `incrementerEmprunts()` du système vers `a : Adherent`. C'est une opération de `Adherent`, parce que l'adhérent garde ce nombre.

</details>

### Étape 7 : réutiliser avec ref

Un cadre `ref` remplace un autre diagramme de séquence, comme l'appel d'une fonction. Quand le texte dit « le cas Emprunter utilise Vérifier retard », dessine un cadre `ref Verifier retard` dans Emprunter au lieu de le redessiner.

<details><summary>Essaie : pourquoi ne pas recopier les flèches de Vérifier retard dans Emprunter ?</summary>

Le diagramme devient long, et chaque changement doit alors se faire à deux endroits. `ref` pointe vers un seul dessin partagé.

</details>

### Méthode pour l'examen : diagramme de séquence système à partir d'étapes numérotées

1. Dessine l'acteur principal à gauche, `Systeme` au milieu, les acteurs secondaires à droite.
2. Prends les étapes dans l'ordre. Chaque étape donne une flèche : qui envoie, qui reçoit, un nom court avec les données entre parenthèses.
3. Après chaque demande qui attend une réponse, dessine le retour en pointillés.
4. « Si ... sinon ... » donne `alt` avec une garde par partie. « Si » seul donne `opt`.
5. Vérifie : l'acteur ne parle jamais directement à un acteur secondaire.

### Méthode pour l'examen : diagramme de conception

1. Liste les objets que le scénario touche, écrits `nom : Classe`.
2. Pour chaque étape, trouve l'objet qui garde la donnée. Le message va vers lui.
3. Nomme le message comme une opération avec parenthèses : `estEnRetard()`, `setStatut(suspendu)`.
4. « Pour chaque » donne `loop` ; un test à l'intérieur donne `opt` ; un nouvel enregistrement donne une flèche de création.
5. Un cas réutilisé donne `ref`.

### Méthode pour l'examen : les fragments à partir des mots

1. « si » seul : `opt [condition]`.
2. « si / sinon », « soit / soit », « 1 ou 2 » : `alt`, une garde par partie.
3. « pour chaque », « exactement n », « un à la fois » : `loop [n fois]` ou `loop [pour chaque x]`.
4. Des erreurs dans le texte (rupture de stock, paiement échoué) : un `alt` avec la partie normale et la partie erreur.

### Exercice type examen, résolu lentement

**Texte.** Dessine un diagramme de séquence pour préparer un thé à la menthe. Objets : bouilloire, théière, verre, sucre. Remplis la bouilloire et chauffe-la. Mets la menthe dans la théière, puis verse l'eau chaude. Tu sers exactement 3 verres, un verre à la fois. Pour chaque verre, l'invité choisit avec ou sans sucre.

**Décision 1 : les lignes de vie.** La personne qui prépare le thé est l'acteur, `Moi`. Les quatre objets ont chacun une ligne de vie : `Bouilloire`, `Theiere`, `Verre`, `Sucre`.

**Décision 2 : les messages simples.** `remplir()` et `chauffer()` vont vers la bouilloire. `ajouterMenthe()` va vers la théière. Verser l'eau, c'est `verserEau()` de moi vers la bouilloire, qui envoie `eau` à la théière.

**Décision 3 : la boucle.** « Exactement 3 verres, un verre à la fois » donne `loop [3 fois]` autour du service d'un verre.

**Décision 4 : le choix à l'intérieur.** « Avec ou sans sucre » n'a rien à faire dans le cas « sans ». C'est donc un `opt [avec sucre]` dans la boucle.

```mermaid
sequenceDiagram
  actor Moi
  participant B as Bouilloire
  participant T as Theiere
  participant V as Verre
  participant Su as Sucre
  Moi->>B: remplir()
  Moi->>B: chauffer()
  Moi->>T: ajouterMenthe()
  Moi->>B: verserEau()
  B-->>T: eau
  loop 3 fois
    Moi->>T: servir(verre)
    T-->>V: the
    opt avec sucre
      Moi->>Su: prendre()
      Moi->>V: ajouter(sucre)
    end
  end
```

<p class="caption">Le cadre opt est dans la boucle : la question du sucre se pose pour chaque verre.</p>

**Vérifie.** Chauffer vient avant verser, comme dans le texte. La boucle tourne exactement 3 fois. Le test du sucre est dans la boucle parce que chaque invité choisit.

### À retenir

- Le temps descend ; chaque étape du texte est une flèche, dans l'ordre.
- L'acteur parle au système ; le système parle aux acteurs secondaires.
- « si » donne `opt`, « si / sinon » donne `alt`, « pour chaque » ou « n fois » donne `loop`, « utilise » donne `ref`.
- Chaque partie de fragment a une garde entre crochets.
- Au niveau conception, un message vers `b : B` est une opération de la classe `B`.

## Key points

- Les participants ont des lignes de vie. Le temps descend.
- Les messages synchrones attendent un retour. Les asynchrones non.
- Les boîtes d'activation montrent quand un objet travaille.
- Fragments : `opt`, `alt`, `loop`, `break`, `ref`.
- Niveau analyse : seulement l'acteur et le système, messages informels nommés d'après le cas d'utilisation.
- Au niveau conception, un message vers ClasseB est une opération de ClasseB.

## Cards

Q: Que montre un diagramme de séquence ?
A: Les messages échangés entre participants, dans l'ordre chronologique.

Q: Qu'est-ce qu'une ligne de vie ?
A: La ligne verticale pointillée qui représente un participant au fil du temps.

Q: Message synchrone ou asynchrone ?
A: Un émetteur synchrone attend le retour. Un émetteur asynchrone continue tout de suite.

Q: Qu'est-ce que la flèche pointillée ?
A: Un message de retour.

Q: Quel fragment est un si/sinon ?
A: `alt`.

Q: Quel fragment répète un bloc ?
A: `loop`.

Q: Que fait `ref` ?
A: Il renvoie à un autre diagramme de séquence, comme un appel de fonction.

Q: À qui appartient l'opération d'un message ?
A: À la classe du destinataire.

Q: Qui parle à un acteur secondaire comme une banque ou un système central ?
A: Seulement le système. L'acteur principal parle au système, qui transmet la demande.

Q: Qu'est-ce qu'une garde dans un fragment ?
A: La condition entre crochets qui décide si cette partie du fragment s'exécute.

Q: « Exactement 5 olives, une à la fois » : quel fragment ?
A: `loop [5 fois]` autour des messages pour une olive.

Q: Comment s'écrit une ligne de vie au niveau conception ?
A: `nom : Classe`, par exemple `p : Pret`.

Q: Où commence la ligne de vie d'un objet créé pendant le scénario ?
A: Au message de création, pas en haut du diagramme.

Q: Niveau analyse ou niveau conception ?
A: Analyse : acteur, système en boîte noire et acteurs secondaires, messages simples. Conception : objets du diagramme de classes, les messages sont leurs opérations.

## Quiz

### Quel fragment s'exécute seulement si une condition est vraie, sans sinon ?
- [ ] `alt`
- [x] `opt`
- [ ] `loop`
> `opt` est un bloc facultatif.

### Un émetteur continue son travail sans attendre. Quel message ?
- [ ] Synchrone
- [x] Asynchrone
- [ ] Retour
> Un message asynchrone ne bloque pas l'émetteur.

### Dans quel sens va le temps ?
- [ ] De gauche à droite
- [x] De haut en bas
- [ ] De bas en haut
> Les lignes de vie sont verticales, et le temps s'écoule vers le bas.

### Un message va de `a : A` vers `b : B`. Quelle classe a l'opération ?
- [ ] `A`
- [x] `B`
- [ ] Les deux
> C'est le destinataire qui fait le travail.

## Practice

1. Dessine le scénario « le client saisit un code faux ».
   <details><summary>Solution</summary>

   Le client envoie `insererCarte`. Le système renvoie `demanderCode`. Le client envoie `saisirCode(code)`. Dans un bloc `alt`, la branche « faux » montre `afficherErreur`.

   </details>

2. Comment montrer « demander le code au plus 3 fois » ?
   <details><summary>Solution</summary>

   Entourer les messages `demanderCode` et `saisirCode` d'un fragment `loop` avec la condition « moins de 3 échecs ».

   </details>

3. Étapes du cas « retrait d'espèces au guichet » : 1. le guichetier saisit le numéro de compte ; 2. l'application valide le compte auprès du système central ; 3. le guichetier demande un retrait de 200 ; 4. l'application demande au système central si le solde suffit ; 5. le système central débite le compte ; 6. l'application dit au guichetier de délivrer 200. Dessine le diagramme de séquence système, puis ajoute le cas « solde insuffisant ».
   <details><summary>Solution</summary>

   Lignes de vie : `Guichetier`, `Systeme`, `Systeme central`. Flèches dans l'ordre : `saisirCompte(n)` ; `validerCompte(n)` vers le système central et son retour ; `demanderRetrait(200)` ; `verifierSolde(n, 200)` et son retour ; `debiter(n, 200)` et son retour ; `delivrer(200)` vers le guichetier. Pour le cas d'erreur, mets les étapes 5 et 6 dans une partie `alt [solde ok]`, et ajoute une partie `[solde insuffisant]` avec `afficherErreur` vers le guichetier.

   </details>

4. Niveau conception : quand un adhérent rend un livre, le système retrouve le prêt, enregistre la date de retour, rend le livre disponible et diminue le nombre de livres empruntés de l'adhérent. Si le retour est en retard, l'adhérent est suspendu. Objets : `p : Pret`, `l : Livre`, `a : Adherent`.
   <details><summary>Solution</summary>

   `Systeme -> p : Pret : setDateRetour(aujourdhui)` ; `Systeme -> l : Livre : setDisponible(vrai)` ; `Systeme -> a : Adherent : decrementerEmprunts()` ; puis `Systeme -> p : Pret : estEnRetard()` avec son retour, et `opt [en retard]` autour de `Systeme -> a : Adherent : setStatut(suspendu)`. Chaque opération appartient à la classe du receveur.

   </details>
