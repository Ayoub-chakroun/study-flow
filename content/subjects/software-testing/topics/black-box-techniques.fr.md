---
id: black-box-techniques
title: Techniques boîte noire
lang: fr
---

## Learn

### Boîte noire, boîte blanche, expérience

Une technique de test aide à choisir les **conditions de test**, les **cas de test** et les **données de test**. Il y a trois familles.

- Les techniques **boîte noire** utilisent la spécification et regardent seulement les entrées et les sorties, pas le code.
- Les techniques **boîte blanche** utilisent la structure interne du code.
- Les techniques **basées sur l'expérience** utilisent les connaissances du testeur : estimation d'erreurs, test exploratoire, listes de contrôle.

Les testeurs combinent souvent plusieurs techniques.

### Partitionnement en classes d'équivalence (EP)

On découpe le domaine des entrées en **partitions** (classes) où le système doit se comporter de la même façon. Tester une valeur d'une partition vaut pour toutes les autres.

- Les partitions ne doivent pas être vides, ne doivent pas se chevaucher, et chaque valeur doit être dans une partition.
- Il y a des partitions **valides** et **invalides**. Les invalides doivent aussi être testées.
- Couverture = partitions testées par au moins une valeur, divisées par toutes les partitions.

**Exemple.** Une voiture est « neuve » si son âge est inférieur à 6, « d'occasion » jusqu'à 12, et « ancienne » au-delà. L'âge doit être un entier positif ou nul.

| Partition | Valide ? | Test exemple | Attendu |
| --- | --- | --- | --- |
| {..., -2, -1} | invalide | -5 | erreur |
| {0, ..., 5} | valide | 4 | neuve |
| {6, ..., 12} | valide | 8 | d'occasion |
| {13, ...} | valide | 13 | ancienne |

Pour un domaine non ordonné comme {enfant, jeune, adulte}, chaque valeur est sa propre partition : trois tests.

### Analyse des valeurs limites (BVA)

Les défauts adorent les bords, comme `<` à la place de `<=`. La BVA prolonge l'EP : pour chaque partition ordonnée, on teste les **limites**, la première et la dernière valeur. Elle ne marche que si les valeurs peuvent être ordonnées et si chaque partition n'a pas de trous.

- **BVA à 2 valeurs :** pour chaque limite, la valeur limite et sa plus proche voisine dans la partition **adjacente**.
- **BVA à 3 valeurs :** pour chaque limite, la valeur d'avant, la limite et la valeur d'après.

**Exemple.** Le domaine 1 à 16 découpé en {1..6}, {7..13}, {14..16}.

| Méthode | Valeurs de test |
| --- | --- |
| 2 valeurs | 0, 1, 6, 7, 13, 14, 16, 17 |
| 3 valeurs | 0, 1, 2, 5, 6, 7, 8, 12, 13, 14, 15, 16, 17 |

0 et 17 sont des valeurs limites **invalides**. Couverture = valeurs limites testées divisées par valeurs limites trouvées.

Essaie sur une note de passage. Dans l'outil ci-dessous, déplace la note et regarde quelles valeurs sont les limites.

<visual name="boundary-tester"></visual>

**Exemple des notes.** Les scores de 0 à 100 sont des entiers : F jusqu'à 49, D de 50 à 60, C de 61 à 75, B de 76 à 90, A de 91 à 100. La BVA à 2 valeurs donne 0, 49, 50, 60, 61, 75, 76, 90, 91, 100 (10 valeurs). On ne teste pas -1 ni 101 ici car la spécification dit que l'entrée est toujours entre 0 et 100.

### Test par table de décision

Quand le résultat dépend d'une **combinaison** de conditions, on liste toutes les combinaisons dans une table. Les conditions sont les lignes du haut, les actions les lignes du bas, et chaque colonne est une règle. V et F veulent dire vrai et faux, et « - » veut dire « peu importe ».

**Exemple.** Un candidat obtient son permis de conduire avec au moins 85 points à l'examen théorique et au plus 2 fautes à l'examen pratique. Échouer à une seule partie veut dire repasser cette partie. Échouer aux deux veut dire reprendre des leçons de conduite.

| Règle | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Points >= 85 ? | V | V | F | F |
| Fautes <= 2 ? | V | F | V | F |
| **Donner le permis** | X | | | |
| **Repasser la théorie** | | | X | X |
| **Repasser la pratique** | | X | | X |
| **Reprendre des leçons de conduite** | | | | X |

Un test par règle : (85, 0), (95, 4), (84, 1), (11, 3). Deux conditions donnent 2 x 2 = 4 règles, et n conditions booléennes donnent 2^n. Les colonnes impossibles ou sans intérêt peuvent être supprimées. Couverture = règles testées divisées par toutes les règles.

### Test des transitions d'état

On l'utilise quand la sortie dépend de l'**état courant** et de l'**historique** : menus, machines, logiciels embarqués, workflows.

- Un **état** est une situation dans laquelle se trouve le système.
- Un **événement** déclenche une **transition** vers un autre état, éventuellement avec une **condition de garde** et une **action**.

Critères de couverture, du plus faible au plus fort :

1. **Tous les états** : visiter chaque état une fois.
2. **Toutes les transitions** (0-switch) : exécuter chaque transition valide au moins une fois.
3. **N-switch** : des suites de n+1 transitions consécutives (1-switch = deux transitions à la suite).
4. **Transitions invalides** : essayer un événement non autorisé dans un état, une transition invalide par test.

<figure class="fig">
<svg viewBox="0 0 340 342" role="img" aria-label="Machine à états avec les états S0 à S3 et les événements E1 à E3">
<circle class="f-ink" cx="170" cy="12" r="8"/>
<path class="f-line" d="M170.0,20.0 L170.0,39.0"/>
<polygon class="f-head" points="170.0,48.0 164.0,37.0 176.0,37.0"/>
<path class="f-line" d="M186.0,84.0 L247.4,291.4"/>
<polygon class="f-head" points="250.0,300.0 241.1,291.2 252.6,287.7"/>
<path class="f-line" d="M204.0,84.0 L265.4,291.4"/>
<polygon class="f-head" points="268.0,300.0 259.1,291.2 270.6,287.7"/>
<text class="f-c f-acc f-halo" x="206" y="196.0">E1</text>
<text class="f-c f-acc f-halo" x="244" y="190.0">E2</text>
<path class="f-line" d="M150.0,84.0 L100.8,162.4"/>
<polygon class="f-head" points="96.0,170.0 96.8,157.5 106.9,163.9"/>
<text class="f-c f-acc f-halo" x="112" y="124.0">E3</text>
<path class="f-line" d="M40.0,178.0 C2.0,168.0 2.0,204.0 31.1,199.4"/>
<polygon class="f-head" points="40.0,198.0 30.1,205.6 28.2,193.8"/>
<text class="f-c f-acc f-halo" x="16" y="160.0">E1</text>
<path class="f-line" d="M66.0,206.0 L66.0,291.0"/>
<polygon class="f-head" points="66.0,300.0 60.0,289.0 72.0,289.0"/>
<text class="f-c f-acc f-halo" x="58" y="258.0">E2</text>
<path class="f-line" d="M96.0,300.0 L96.0,215.0"/>
<polygon class="f-head" points="96.0,206.0 102.0,217.0 90.0,217.0"/>
<text class="f-c f-acc f-halo" x="104" y="258.0">E1 [cond]</text>
<path class="f-line" d="M120.0,318.0 L221.0,318.0"/>
<polygon class="f-head" points="230.0,318.0 219.0,324.0 219.0,312.0"/>
<text class="f-c f-acc f-halo" x="175" y="310.0">E3</text>
<rect class="f-a" x="130" y="48" width="80" height="36" rx="14"/>
<text class="f-b" x="170" y="71.6">S0</text>
<rect class="f-a" x="40" y="170" width="80" height="36" rx="14"/>
<text class="f-b" x="80" y="193.6">S1</text>
<rect class="f-a" x="40" y="300" width="80" height="36" rx="14"/>
<text class="f-b" x="80" y="323.6">S2</text>
<rect class="f-a" x="230" y="300" width="80" height="36" rx="14"/>
<text class="f-b" x="270" y="323.6">S3</text>
</svg>
</figure>

Ce diagramme a 7 transitions valides, donc la couverture 0-switch demande les 7.

- Deux tests courts couvrent les deux premières : S0 -E1-> S3 et S0 -E2-> S3.
- Un long test couvre les cinq autres : S0 -E3-> S1 -E1-> S1 -E2-> S2 -E1[cond]-> S1 -E2-> S2 -E3-> S3.
- Les transitions invalides, comme E3 dans S1 ou n'importe quel événement dans S3, ont chacune un test.

### Test par cas d'utilisation

Un **cas d'utilisation** a un scénario principal (nominal), des scénarios alternatifs et des scénarios d'exception, avec des préconditions et des postconditions. Les alternatifs atteignent quand même le but par un chemin plus long (ressaisir un code PIN). Les exceptions terminent le cas d'utilisation de façon anormale (annulation, connexion perdue).

Couverture = scénarios testés divisés par tous les scénarios : un test pour le chemin principal plus un pour chaque alternatif et chaque exception. On le combine avec la BVA, par exemple en saisissant la quantité minimale et maximale dans une étape.

## Learn (beginner)

### Les classes d'équivalence : goûter la soupe

Tu n'as pas besoin de manger toute la marmite pour savoir que la soupe est trop salée. Une cuillère te renseigne sur toute la soupe. Le partitionnement en classes d'équivalence fait pareil : si 8 et 10 sont tous les deux des voitures « d'occasion », teste l'un des deux.

### Les limites : le bord de l'escalier

On trébuche au bord d'une marche, pas au milieu. Les programmeurs font aussi des erreurs « à un près » au bord : ils écrivent `age > 18` alors qu'ils voulaient `age >= 18`. Alors on teste 17, 18 et 19.

### Les tables de décision : la règle de la glace

« Glace gratuite si tu as moins de 12 ans et que tu as fini tes devoirs. » Il y a 2 questions, donc 4 situations. Écris les 4 dans une table et vérifie que tu as testé chacune. Personne n'oublie un cas.

### Les transitions d'état : le feu de circulation

Un feu est dans un état (rouge, vert, orange) et un événement (le minuteur) le change. Tester, c'est vérifier chaque changement, et aussi vérifier que quelque chose d'impossible, comme passer de rouge à orange, n'arrive jamais.

### Vérifie-toi

Pourquoi la BVA vient-elle après l'EP ?

<details><summary>Réponse</summary>

La BVA choisit les valeurs aux bords des partitions ordonnées que l'EP a trouvées, car les défauts se trouvent souvent aux limites.

</details>

### En une phrase

Choisis les valeurs de test avec astuce : une par groupe, en plus aux bords, une par règle, une par mouvement et une par scénario.

## Key points

- Boîte noire : à partir de la spécification. Boîte blanche : à partir du code.
- EP : une valeur par partition, y compris les invalides.
- BVA : tester les bords des partitions ordonnées. Versions à 2 et à 3 valeurs.
- Table de décision : n conditions donnent 2^n règles. Un test par règle.
- Transitions d'état : états, événements, transitions, gardes, actions. Couvrir tous les états, toutes les transitions, n-switch, transitions invalides.
- Test par cas d'utilisation : scénarios principal, alternatifs et d'exception.

## Cards

Q: Que fait le partitionnement en classes d'équivalence ?
A: Il découpe les entrées en groupes traités de la même façon, donc une valeur par groupe suffit, y compris pour les groupes invalides.

Q: Pourquoi la BVA vient-elle après l'EP ?
A: La BVA choisit les valeurs aux bords des partitions ordonnées que l'EP a trouvées, car les défauts se trouvent souvent aux limites.

Q: BVA à 2 valeurs pour la partition {7..13} ?
A: 6, 7, 13, 14 : chaque limite et sa voisine dans la partition adjacente.

Q: BVA à 3 valeurs pour la partition {7..13} ?
A: 6, 7, 8, 12, 13, 14.

Q: Peut-on appliquer la BVA à {Linux, Windows, iOS} ?
A: Non. Les valeurs ne sont pas ordonnées, donc il n'y a pas de limite.

Q: Combien de règles dans une table de décision complète avec 3 conditions booléennes ?
A: 2^3 = 8.

Q: Que veut dire « - » dans une table de décision ?
A: La valeur de la condition n'a pas d'importance pour cette règle.

Q: Qu'est-ce que la couverture 0-switch ?
A: Chaque transition simple valide est exécutée au moins une fois (couverture de toutes les transitions).

Q: Qu'est-ce que la couverture des transitions invalides ?
A: Essayer chaque événement non autorisé dans un état, chacun dans son propre test.

Q: Quels sont les chemins d'un cas d'utilisation ?
A: Un scénario principal, des scénarios alternatifs (atteignent quand même le but) et des exceptions (se terminent anormalement).

## Quiz

### Quelle technique prolonge le partitionnement en classes d'équivalence avec les valeurs des bords ?
- [ ] Les tables de décision
- [x] L'analyse des valeurs limites
- [ ] Le test des transitions d'état
> La BVA choisit les limites des partitions.

### Les scores valides vont de 0 à 100. Quelles sont les valeurs limites invalides ?
- [ ] 0 et 100
- [x] -1 et 101
- [ ] 1 et 99
> Elles sont juste en dehors de la partition valide.

### Une règle dépend de 4 conditions booléennes. Combien de colonnes dans la table de décision complète ?
- [ ] 8
- [x] 16
- [ ] 4
> 2^4 = 16.

### Quelle technique convient à un système dont la réaction dépend des événements passés ?
- [ ] Le partitionnement en classes d'équivalence
- [ ] L'analyse des valeurs limites
- [x] Le test des transitions d'état
> L'état garde la trace de l'historique.

### Lequel est un scénario alternatif d'un cas d'utilisation de retrait ?
- [x] Saisir le code PIN faux une fois, puis juste
- [ ] La machine n'a plus de billets
- [ ] L'utilisateur annule
> Un alternatif atteint quand même le but. Les deux autres terminent le cas d'utilisation anormalement.

## Practice

1. Un programme lit une note de 0 à 20 et affiche « admis » si la note est au moins 10. Donne les partitions, un ensemble BVA à 2 valeurs et un ensemble BVA à 3 valeurs.
   <details><summary>Solution</summary>

   Partitions : invalide en dessous de 0, « ajourné » {0..9}, « admis » {10..20}, invalide au-dessus de 20. BVA à 2 valeurs : -1, 0, 9, 10, 20, 21. BVA à 3 valeurs : -1, 0, 1, 8, 9, 10, 11, 19, 20, 21. Si la spécification garantit que l'entrée est toujours de 0 à 20, on peut enlever -1 et 21.

   </details>

2. Une remise est accordée si le client est membre et que le panier dépasse 100 D. Les membres avec un panier plus petit reçoivent un café offert. Construis la table de décision.
   <details><summary>Solution</summary>

   | Règle | 1 | 2 | 3 | 4 |
   | --- | --- | --- | --- | --- |
   | Membre ? | V | V | F | F |
   | Panier > 100 ? | V | F | V | F |
   | Remise | X | | | |
   | Café offert | | X | | |

   Les règles 3 et 4 ne donnent rien (la spécification ne le dit pas), donc un testeur doit demander si c'est voulu. Quatre tests, un par règle.

   </details>

3. Dans le diagramme d'états plus haut, donne les transitions invalides que demande une couverture de 100 % des transitions invalides.
   <details><summary>Solution</summary>

   Les événements sont E1, E2, E3. Dans S0, les trois sont valides. Dans S1 : E1 et E2 sont valides, donc E3 est invalide. Dans S2 : E1 et E3 sont valides, donc E2 est invalide. Dans S3 aucun événement n'est valide, donc E1, E2 et E3 sont tous invalides. Cela fait 1 + 1 + 3 = 5 transitions invalides, donc 5 tests.

   </details>
