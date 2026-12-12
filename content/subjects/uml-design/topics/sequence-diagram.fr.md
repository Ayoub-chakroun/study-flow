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

### Niveau analyse : acteur et système

Au niveau analyse, le système est une **boîte noire**. Le diagramme contient l'acteur et une seule ligne de vie pour le système :

- les messages portent des noms liés au cas d'utilisation, ce ne sont pas de vraies méthodes ;
- les arguments sont des données simples (texte, nombres) saisies par l'utilisateur ;
- les valeurs de retour sont ce qui est affiché.

### Exemple : retirer de l'argent

```mermaid
sequenceDiagram
  actor C as Client
  participant S as Système
  C->>S: insererCarte(carte)
  S-->>C: demanderCode
  C->>S: saisirCode(code)
  alt code correct
    S-->>C: afficherMenu
    C->>S: retirer(montant)
    S-->>C: donnerBillets
  else code faux
    S-->>C: afficherErreur
  end
```

<p class="caption">Un bloc alt a deux parties. Une seule des deux est exécutée.</p>

### Niveau conception

Plus tard, les messages à l'intérieur du système deviennent des **opérations du diagramme de classes**. Un message de `objA : ClasseA` vers `objB : ClasseB` doit être une opération de `ClasseB`.

### Erreurs fréquentes

- Mettre des noms de méthodes internes dans un diagramme d'analyse.
- Dessiner des flèches vers le haut. Le temps descend toujours.

## Learn (beginner)

### Une conversation dessinée en échelle

Imagine une discussion téléphonique entre deux personnes. Chaque personne a une ligne verticale. Chaque message est une flèche d'une ligne à l'autre. Le premier message est en haut. Le dernier est en bas. C'est un diagramme de séquence.

### Ligne de vie et activation

La ligne pointillée dit « ce participant est vivant ». La petite boîte dessus dit « en ce moment, ce participant est occupé à répondre ».

### Attendre ou pas

- **Synchrone** : tu poses une question et tu attends la réponse, comme un appel téléphonique.
- **Asynchrone** : tu envoies un SMS et tu continues ta journée.
- La flèche pointillée de **retour** est la réponse qui revient.

### Décisions et répétitions

- `alt`, c'est « si le code est correct, fais ceci, sinon fais cela ». Deux parties dans un cadre.
- `opt` est un « si » sans « sinon ».
- `loop` répète un bloc, comme « demander le code jusqu'à trois fois ».
- `ref` cache une longue séquence dans une boîte nommée, pour garder l'image petite.

### Analyse ou conception

D'abord tu dessines une image simple avec l'acteur et le système en une seule boîte. Tu utilises des mots simples comme `saisirCode(code)`. Plus tard tu ouvres la boîte et tu montres les vrais objets à l'intérieur, avec de vraies opérations.

### Règle à retenir

Si une flèche va de l'objet A vers l'objet B, la méthode écrite sur la flèche appartient à la classe de B. C'est B qui fait le travail.

### Erreurs des étudiants

- Mélanger les niveaux analyse et conception dans un même diagramme.
- Oublier la condition dans un `alt` ou un `opt`.

### Vérifie-toi

Qu'est-ce qu'une ligne de vie ?

<details><summary>Réponse</summary>

La ligne verticale pointillée qui représente un participant au fil du temps.

</details>

### En une phrase

Un diagramme de séquence est une frise de messages entre l'acteur et le système, avec des cadres pour les décisions et les boucles.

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
