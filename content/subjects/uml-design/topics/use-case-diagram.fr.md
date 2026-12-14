---
id: use-case-diagram
title: Diagrammes de cas d'utilisation
lang: fr
---

## Learn

Le **diagramme de cas d'utilisation** est la première étape de l'analyse UML. Il modélise ce dont les utilisateurs ont besoin du système. C'est une vue très abstraite et fonctionnelle du système, une vue utilisateur et non technique.

### Les trois éléments

- **Les acteurs** : des utilisateurs extérieurs au système. Un acteur peut être une personne, un matériel (capteur, distributeur) ou un autre système.
- **Le système** : un cadre (la frontière). Les acteurs sont hors du cadre, les cas d'utilisation à l'intérieur.
- **Les cas d'utilisation** : des fonctions du système visibles de l'extérieur. On les écrit dans une ellipse avec un verbe à l'infinitif, comme « Retirer de l'argent ».

### Les acteurs

- Un acteur est toujours **extérieur** au système. Définir les acteurs, c'est aussi définir la frontière du système.
- Pense en **rôles**, pas en personnes. Ahmed, le pompiste qui fait le plein de sa propre voiture, joue le rôle « client ».
- L'acteur **principal** déclenche le cas d'utilisation. L'acteur **secondaire** est sollicité par le système (un réseau bancaire, une imprimante).
- Une personne peut jouer plusieurs rôles, et un rôle peut être joué par plusieurs personnes.

### Les relations

| Relation | Sens | Notation |
| --- | --- | --- |
| Association | un acteur peut déclencher un cas d'utilisation | un trait simple (un `*` signifie plusieurs fois) |
| Inclusion | X a toujours besoin de Y. C'est obligatoire | flèche pointillée de X vers Y, `<<include>>` |
| Extension | Y peut ajouter un comportement à X. C'est facultatif, souvent sous condition | flèche pointillée du cas qui étend vers le cas étendu, `<<extend>>` |
| Généralisation | X est un cas particulier de Y et hérite de ses liens | flèche pleine à tête triangulaire |

### Exemple

<figure class="fig">
<svg viewBox="0 0 340 326" role="img" aria-label="Cas d'utilisation d'un distributeur">
<rect class="f-box" x="74" y="2" width="198" height="320" rx="6"/>
<text class="f-s f-b f-l" x="84" y="24.9">Distributeur</text>
<ellipse class="f-a" cx="173" cy="60" rx="88" ry="23"/>
<text class="f-m" x="173" y="64.9">Imprimer un ticket</text>
<ellipse class="f-a" cx="173" cy="136" rx="88" ry="23"/>
<text class="f-m" x="173" y="140.9">Retirer de l'argent</text>
<ellipse class="f-a" cx="173" cy="212" rx="88" ry="23"/>
<text class="f-m" x="173" y="216.9">S'authentifier</text>
<ellipse class="f-a" cx="173" cy="288" rx="88" ry="23"/>
<text class="f-m" x="173" y="292.9">Consulter le solde</text>
<path class="f-line f-dash" d="M173,84 L173.0,104.0"/>
<polygon class="f-head" points="173.0,112.0 167.0,101.0 179.0,101.0"/>
<text class="f-xs f-l" x="181" y="102.5">«extend»</text>
<path class="f-line f-dash" d="M173,160 L173.0,180.0"/>
<polygon class="f-head" points="173.0,188.0 167.0,177.0 179.0,177.0"/>
<text class="f-xs f-l" x="181" y="178.6">«include»</text>
<path class="f-line f-dash" d="M173,264 L173.0,244.0"/>
<polygon class="f-head" points="173.0,236.0 179.0,247.0 167.0,247.0"/>
<text class="f-xs f-l" x="181" y="254.6">«include»</text>
<circle class="f-ring" cx="39" cy="193" r="7"/>
<path class="f-rule" d="M39,200 V218 M27,207 H51 M29,232 L39,218 L49,232"/>
<text class="f-s" x="39" y="250.9">Client</text>
<path class="f-line" d="M51,204 L89,146 M51,212 L89,280"/>
<circle class="f-ring" cx="306" cy="103" r="7"/>
<path class="f-rule" d="M306,110 V128 M294,117 H318 M296,142 L306,128 L316,142"/>
<text class="f-s" x="306" y="160.9">Réseau</text>
<text class="f-s" x="306" y="177.9">bancaire</text>
<path class="f-line" d="M294,118 L259,138"/>
</svg>
</figure>

<p class="caption">Mermaid n'a pas de vraie forme UML de cas d'utilisation, donc les ellipses sont dessinées en boîtes arrondies. L'authentification est incluse par les deux cas. L'impression d'un ticket est une extension facultative.</p>

### Multiplicités et sens (chapitre 2)

- Une multiplicité **du côté du cas d'utilisation** (par exemple `1..n` près de « Transférer des fonds ») signifie qu'un acteur participe à plusieurs de ces cas : en parallèle, un à la fois, ou à des moments différents.
- Une multiplicité **du côté de l'acteur** (par exemple `2..n` près de Joueur pour « Jouer aux cartes ») signifie que plusieurs acteurs de ce type sont nécessaires pour un cas d'utilisation.
- Une flèche sur le trait acteur–cas indique qui déclenche l'interaction. Sans flèche, c'est dans les deux sens.
- Ne jamais relier deux cas d'utilisation par un trait simple, ni dessiner un ordre temporel entre eux. Les traits simples servent uniquement aux interactions acteur–cas.

### Description textuelle

Le diagramme est volontairement court. Les détails vont dans une description textuelle de chaque cas d'utilisation :

- titre et résumé ;
- acteurs ;
- préconditions (vérifiées avant le début) ;
- scénario nominal, en étapes numérotées ;
- scénarios alternatifs (« a. Si … alors … ») ;
- postconditions (vraies après la fin).

### Conseils

- Pas plus de 6 à 8 cas d'utilisation par diagramme.
- N'utiliser les relations que si nécessaire.
- Ce n'est pas un inventaire de toutes les fonctions. Garder les principales.

### Erreurs fréquentes

- Faire d'une partie du système (un bouton, un pistolet) un acteur.
- Inverser le sens des flèches d'inclusion et d'extension.

## Learn (beginner)

### Une image de « qui fait quoi »

Imagine que tu expliques un distributeur de billets à un ami qui n'en a jamais vu. Tu dirais qui l'utilise et ce qu'on peut y faire. C'est ça, le diagramme de cas d'utilisation. Pas de code, pas d'écrans.

### L'acteur : celui qui est dehors

Dessine un cadre autour du système. Toute personne ou toute chose hors du cadre qui lui parle est un acteur. Le client est dehors. Le réseau bancaire est dehors. Les boutons de la machine sont dedans, donc ce ne sont pas des acteurs.

Demande « quel rôle ? » plutôt que « quelle personne ? ». Si Ahmed travaille dans une station-service et achète aussi de l'essence pour sa voiture, il est client à ce moment-là. C'est la même personne mais un rôle différent.

### Le cas d'utilisation : quelque chose d'utile

Un cas d'utilisation est un but que l'acteur peut atteindre, comme « Retirer de l'argent ». On le nomme avec un verbe. Si ce n'est pas un but complet et utile, c'est probablement juste une étape.

### Inclusion et extension en une image

- **L'inclusion**, c'est comme « on ne peut pas entrer au cinéma sans ticket ». Chaque fois qu'on fait X, on fait aussi Y.
- **L'extension**, c'est comme « tu peux ajouter du pop-corn ». Un bonus qui n'arrive que parfois.

Pour retenir les flèches : pour l'inclusion, la flèche va **vers** ce qui est nécessaire. Pour l'extension, elle va **vers** le cas étendu.

### Écrire un scénario

Numérote les étapes du chemin normal.

1. Le client insère la carte.
2. Le système demande le code.
3. Le client tape le code.
4. Le système affiche le menu.

Puis liste les exceptions, comme « code faux trois fois : la carte est avalée ».

### Erreurs des étudiants

- Dessiner trop de cas d'utilisation, ce qui rend le diagramme illisible.
- Mettre des étapes techniques comme « enregistrer en base » en cas d'utilisation.

### Vérifie-toi

Qu'est-ce qu'un cas d'utilisation ?

<details><summary>Réponse</summary>

Une fonction du système visible de l'extérieur, nommée par un verbe.

</details>

### En une phrase

Un diagramme de cas d'utilisation montre qui utilise le système et les principaux buts qu'il peut atteindre, sans dire comment.

## Key points

- Diagramme de cas d'utilisation : acteurs, frontière du système, cas d'utilisation.
- Un acteur est extérieur au système et se définit par un rôle.
- L'acteur principal déclenche le cas. L'acteur secondaire est sollicité par lui.
- L'inclusion est obligatoire. L'extension est facultative. La généralisation signifie « est un cas particulier de ».
- Les détails vont dans une description textuelle avec un scénario nominal et des variantes.
- Garder les diagrammes petits : 6 à 8 cas d'utilisation.

## Cards

Q: Qu'est-ce qu'un acteur ?
A: Un utilisateur extérieur au système : une personne, un appareil ou un autre système, défini par un rôle.

Q: Qu'est-ce qu'un cas d'utilisation ?
A: Une fonction du système visible de l'extérieur, nommée par un verbe.

Q: Acteur principal ou secondaire ?
A: L'acteur principal déclenche le cas d'utilisation. L'acteur secondaire est sollicité par le système.

Q: Relation d'inclusion ?
A: X a toujours besoin de Y. C'est obligatoire et s'écrit `<<include>>`.

Q: Relation d'extension ?
A: Y ajoute facultativement un comportement à X, souvent sous condition. S'écrit `<<extend>>`.

Q: Généralisation entre cas d'utilisation ?
A: Un cas particulier qui hérite du comportement et des liens du cas général.

Q: Quelles parties contient une description textuelle de cas d'utilisation ?
A: Titre, résumé, acteurs, préconditions, postconditions, scénario nominal, variantes et erreurs.

Q: Pourquoi penser en rôles pour trouver les acteurs ?
A: Une personne peut jouer plusieurs rôles, et un rôle peut être joué par plusieurs personnes.

## Quiz

### Dans une station-service, le pistolet est-il un acteur ?
- [ ] Oui
- [x] Non
- [ ] Seulement la gâchette
> Le client est l'acteur. Le pistolet fait partie du système.

### Quelle relation est facultative ?
- [ ] L'inclusion
- [x] L'extension
- [ ] L'association
> L'extension ajoute un comportement seulement dans certains cas.

### Chaque opération par carte demande une authentification. Quelle relation ?
- [x] Inclusion
- [ ] Extension
- [ ] Généralisation
> C'est obligatoire à chaque fois, donc `<<include>>`.

### Qu'écrit-on dans le nom d'un cas d'utilisation ?
- [ ] Un nom
- [x] Un verbe à l'infinitif et son complément
- [ ] Le nom de l'acteur
> Par exemple « Retirer de l'argent ».

## Practice

1. Trouve les acteurs et trois cas d'utilisation pour un système de bibliothèque.
   <details><summary>Solution</summary>

   Acteurs : Adhérent, Bibliothécaire. Cas d'utilisation : Emprunter un livre, Rendre un livre, Rechercher dans le catalogue. « Payer une amende » pourrait étendre « Rendre un livre » quand le livre est en retard.

   </details>

2. Un cas « Payer en ligne » doit toujours vérifier la carte. Quelle relation les relie ?
   <details><summary>Solution</summary>

   `<<include>>` de « Payer en ligne » vers « Vérifier la carte », car la vérification est obligatoire.

   </details>
