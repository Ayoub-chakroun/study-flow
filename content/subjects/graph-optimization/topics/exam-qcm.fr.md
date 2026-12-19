---
id: exam-qcm
title: QCM d'entraînement - simplexe, dualité et notions de graphes
lang: fr
---

## Learn

L'examen contient un QCM sur le simplexe, la dualité et les notions de graphes. Chaque question vérifie une règle des diapos, souvent avec un piège à côté de la bonne réponse. Cette page rassemble ces règles au même endroit, puis te donne 32 questions pour t'entraîner.

Toutes les questions viennent des diapos du cours : la partie 2 (simplexe), le cours complet de PL (grand M, cas particuliers, dualité) et le chapitre 1 sur les graphes. Le vrai QCM peut tourner les choses autrement, alors apprends la règle derrière chaque réponse, pas la réponse.

### Comment répondre à une question de QCM

1. Lis l'énoncé deux fois et souligne le mot clé : max ou min, $\le$ ou $\ge$, orienté ou non, « toujours » ou « peut ».
2. Avant de regarder les choix, dis la règle dans ta tête.
3. Barre les choix qui contredisent la règle. Méfie-toi du choix juste pour le cas inverse (min au lieu de max, chaîne au lieu de chemin).
4. Si on demande un nombre, calcule-le au brouillon. Ne devine jamais un rapport ou une somme de degrés.

<details><summary>Vérifie-toi : une question demande quelle variable entre dans une minimisation. Quel est le choix piège ?</summary>

« Le plus grand $C_j - Z_j$ positif ». C'est la règle de la maximisation. En minimisation, c'est le $C_j - Z_j$ le plus négatif qui entre.

</details>

### Simplexe : les règles que vérifie le QCM

| Question | Règle des diapos |
| --- | --- |
| Variable d'écart | La quantité disponible non utilisée d'une ressource. Elle coûte 0 dans $Z$. |
| Forme standard | Toutes les contraintes sont des égalités. |
| Variable entrante (max) | Le plus grand $C_j - Z_j$ positif. |
| Variable sortante | Le plus petit rapport $b_i / a_{ij}$, seulement là où $a_{ij} > 0$. |
| Règle du rectangle | $a' = a - \dfrac{b \times c}{\text{pivot}}$. |
| Arrêt (max) | Plus aucun $C_j - Z_j$ positif. |
| Arrêt (min) | Plus aucun $C_j - Z_j$ négatif. |
| Contrainte $\ge$ | On retranche une variable d'excédent et on ajoute une variable artificielle. |
| Grand M | L'artificielle reçoit $-M$ dans un max, $+M$ dans un min. |
| Non borné | Une colonne pourrait entrer mais n'a aucun coefficient positif. |
| Plusieurs optimums | À l'optimum, une variable hors base a $C_j - Z_j = 0$. |

### Dualité : les règles que vérifie le QCM

| Question | Règle des diapos |
| --- | --- |
| Taille | Variables duales = contraintes du primal, contraintes duales = variables du primal. |
| Sens | Le max devient un min, et les $c_j$ et les $b_i$ échangent leur place. |
| Signes (primal max) | Ligne $\le$ donne $y_i \ge 0$, ligne $=$ donne $y_i$ libre, ligne $\ge$ donne $y_i \le 0$. |
| Variables (primal max) | $x_j \ge 0$ donne une ligne $\ge$, $x_j$ libre donne une ligne $=$. |
| Dualité faible | Pour des points réalisables d'un primal max, $Z \le W$. |
| Dualité forte | À l'optimum, $Z^* = W^*$. |
| Écarts complémentaires | Une contrainte avec un écart $> 0$ a $y_i = 0$. Un $x_j > 0$ rend sa ligne duale égale. |
| Tableau final | $y_i$ est le $Z_j$ sous l'écart de la ligne $i$, donc $-(C_j - Z_j)$. |

### Notions de graphes : les règles que vérifie le QCM

| Question | Règle des diapos |
| --- | --- |
| Degrés | $\sum d(i) = 2m$ (non orienté), $\sum d^+ = \sum d^- = m$ (orienté). |
| Degrés impairs | Le nombre de sommets de degré impair est pair. |
| Graphe complet $K_n$ | $n(n-1)/2$ arêtes, le maximum pour un graphe simple. |
| Chaîne ou chemin | Une chaîne ignore le sens. Un chemin suit le sens de chaque arc. |
| Élémentaire ou simple | Élémentaire : sommets tous distincts. Simple : arcs tous distincts. |
| Piège du cycle | $1 - 2 - 1$ sur la même arête n'est pas un cycle. |
| Euler (graphe connexe) | Cycle eulérien ssi tous les degrés sont pairs. Chaîne eulérienne ssi 0 ou 2 degrés impairs. |
| Sous-graphes | Sous-graphe induit : on garde des sommets et tous les arcs entre eux. Graphe partiel : on garde tous les sommets et une partie des arcs. |
| Connexité | Fortement connexe implique connexe, pas l'inverse. Les composantes forment une partition. |
| Mémoire | Matrice $\Theta(n^2)$, listes de successeurs $\Theta(n + m)$. |
| Parcours | Le BFS utilise une file, le DFS une pile. Les deux coûtent $O(n + m)$ avec des listes. |

<details><summary>Vérifie-toi : un graphe de degrés 4, 4, 3, 2, 1 est-il possible ?</summary>

Non, même si la somme 14 est paire. Les deux sommets de degré 4 sont reliés aux quatre autres. Donc chaque sommet a un degré d'au moins 2, ce qui contredit le degré 1.

</details>

### Exemple résolu : trois questions de QCM, raisonnées

**Énoncé.** Réponds et justifie. (a) La colonne entrante est $(0, 2, 2)$ et $b = (4, 12, 18)$ : quelle ligne sort ? (b) Un primal max a une contrainte $x_1 + x_2 \ge 6$ : quel est le signe de sa variable duale ? (c) 7 personnes serrent chacune exactement 3 mains : possible ?

**Étape 1 (a).** Rapports seulement là où le coefficient est positif : $12/2 = 6$ et $18/2 = 9$. La ligne 1 a le coefficient 0 : pas de rapport. Le plus petit est 6, donc la ligne 2 sort.

**Étape 2 (b).** Dans un max, une ligne $\ge$ est le cas « pas naturel » : $y \le 0$. (Ou multiplie la ligne par $-1$ pour avoir une ligne $\le$ avec une variable $\ge 0$.)

**Étape 3 (c).** Les personnes sont des sommets, les poignées de main des arêtes. La somme des degrés vaudrait $7 \times 3 = 21$, qui est impair. Or elle doit valoir $2m$, un nombre pair : impossible.

**Vérifie le résultat.** Chaque réponse nomme la règle qu'elle utilise. C'est ce que teste le QCM.

### Erreurs fréquentes

- **Calculer un rapport avec un coefficient négatif ou nul.** Seuls les coefficients $> 0$ donnent un rapport.
- **Utiliser la règle du max dans un min.** Entre le $C_j - Z_j$ le plus négatif, et on s'arrête quand aucun n'est négatif.
- **Donner le signe $\ge 0$ à toutes les variables duales.** Dans un max, une ligne $\ge$ donne $y \le 0$, et une ligne $=$ donne un $y$ libre.
- **Appeler chemin une chaîne.** Un chemin doit suivre chaque arc dans son sens.
- **Oublier que la somme des degrés compte chaque arête deux fois.** $\sum d(i) = 2m$, pas $m$.
- **Répondre « connexe » pour « fortement connexe ».** Dans un graphe orienté, il faut un chemin dans les deux sens entre chaque paire.

### En une phrase

Chaque question de QCM vérifie une règle des diapos : dis d'abord la règle, puis choisis l'option qui la suit.

## Learn (beginner)

### Ce que tu sauras faire

- Répondre à une question de QCM sur le tableau du simplexe : qui entre, qui sort, quand s'arrêter.
- Répondre à une question de QCM sur la dualité : taille, signes et valeur du dual.
- Répondre à une question de QCM sur le vocabulaire des graphes : degrés, chaînes et chemins, connexité.
- Repérer le choix piège, juste pour le cas inverse.

### Étape 1 : une question, une règle

Une question de QCM est courte, et elle teste un seul fait. Si tu connais le fait, la réponse prend quelques secondes. Si tu devines, le choix piège est fait pour avoir l'air juste.

Alors avant de lire les choix, demande-toi : « de quelle règle s'agit-il ? ». Dis la règle, puis lis les choix.

<details><summary>Essaie : « Quelle variable sort de la base ? » De quelle règle s'agit-il ?</summary>

Le plus petit rapport $b_i / a_{ij}$, en utilisant seulement les coefficients positifs de la colonne entrante.

</details>

### Étape 2 : le simplexe en cinq règles

1. Max : le plus grand $C_j - Z_j$ positif entre.
2. Le plus petit rapport $b / \text{colonne}$, coefficients $> 0$ seulement, sort.
3. Règle du rectangle : $a' = a - b \times c / \text{pivot}$.
4. Max : arrêt quand aucun $C_j - Z_j$ n'est positif. Min : arrêt quand aucun n'est négatif.
5. Une colonne qui veut entrer mais n'a aucun coefficient positif veut dire « non borné ».

<details><summary>Essaie : a = 18, b = 2, c = 12, pivot = 2. Combien vaut a' ?</summary>

$a' = 18 - 2 \times 12 / 2 = 18 - 12 = 6$.

</details>

### Étape 3 : la dualité en cinq règles

1. Une variable duale par contrainte du primal.
2. Le max devient un min, et les seconds membres $b_i$ deviennent les coûts du dual.
3. Dans un max : $\le$ donne $y \ge 0$, $=$ donne $y$ libre, $\ge$ donne $y \le 0$.
4. À l'optimum, $Z = W$.
5. Une contrainte où il reste quelque chose a $y = 0$.

<details><summary>Essaie : le primal a 3 contraintes et 2 variables. Combien de variables a le dual ?</summary>

3, une par contrainte du primal. Et il a 2 contraintes, une par variable du primal.

</details>

### Étape 4 : les mots de graphes qui se ressemblent

- **Chaîne** : n'importe quel sens. **Chemin** : on suit les flèches.
- **Cycle** : une chaîne fermée. **Circuit** : un chemin fermé.
- **Connexe** : un seul morceau, sans regarder le sens. **Fortement connexe** : un chemin dans les deux sens entre chaque paire.
- **Élémentaire** : aucun sommet deux fois. **Simple** : aucun arc deux fois.

<details><summary>Essaie : dans un graphe orienté tu vas 4 → 1 → 2, puis 5 → 2 contre la flèche. Chaîne ou chemin ?</summary>

Une chaîne, pas un chemin : un arc est pris à contresens. La diapo utilise exactement cet exemple, $(4, 1, 2, 5)$.

</details>

### Méthode pour l'examen : répondre à une question de QCM

1. Souligne les mots clés : max ou min, $\le$ ou $\ge$, orienté ou non.
2. Dis la règle avant de lire les choix.
3. Barre le choix qui va avec le cas inverse.
4. Calcule tout nombre au brouillon.
5. Choisis, puis vérifie que ton choix suit la règle que tu as dite.

### Exercice type examen, résolu lentement

**Question.** « Un graphe non orienté connexe a pour degrés 2, 3, 3, 4, 4. Peut-on le dessiner sans lever le crayon ? » Choix : (A) non, il y a des degrés impairs ; (B) oui, en partant d'un sommet de degré 3 ; (C) oui, depuis n'importe quel sommet.

**Décision 1 : quelle règle ?** Dessiner sans lever le crayon, en passant une fois par chaque arête, c'est une chaîne eulérienne. Euler : un graphe connexe en a une ssi il a 0 ou 2 sommets de degré impair.

**Décision 2 : compter.** Les degrés impairs sont 3 et 3 : deux sommets. Donc une chaîne eulérienne existe.

**Décision 3 : barrer.** (A) est le piège : les degrés impairs sont permis quand il y en a exactement deux. (C) demanderait 0 degré impair, pour un cycle eulérien.

**Réponse.** (B). La chaîne doit partir d'un sommet de degré 3 et finir à l'autre. C'est l'exemple de la « maison » du cours.

### À retenir

- Dis la règle avant de lire les choix.
- Max : entre le plus grand $C_j - Z_j$ positif ; min : le plus négatif.
- Rapports seulement avec des coefficients $> 0$.
- Dans un primal max, une ligne $\ge$ donne $y \le 0$.
- $\sum d(i) = 2m$, donc le nombre de degrés impairs est pair.
- La chaîne ignore les flèches, le chemin les suit.

## Key points

- Le QCM vérifie une règle par question, tirée des diapos du cours.
- Simplexe : le plus grand $C_j - Z_j$ positif entre (max), le plus petit rapport avec un coefficient positif sort, arrêt quand aucun $C_j - Z_j$ n'est positif.
- Cas particuliers : aucun coefficient positif dans la colonne entrante veut dire non borné ; un $C_j - Z_j = 0$ hors base à l'optimum veut dire plusieurs optimums.
- Dualité : les tailles s'échangent, le max devient un min, les signes suivent le tableau du cours, et $Z^* = W^*$.
- Graphes : $\sum d(i) = 2m$, $K_n$ a $n(n-1)/2$ arêtes, Euler demande 0 ou 2 degrés impairs.
- Une chaîne ignore le sens, un chemin le suit ; fortement connexe implique connexe.

## Cards

Q: Dans un primal max, quel signe a la variable duale d'une contrainte $\ge$ ?
A: $y_i \le 0$. Une ligne $\le$ donne $y_i \ge 0$, et une ligne $=$ donne un $y_i$ libre.

Q: Quels coefficients de la colonne entrante donnent un rapport ?
A: Seulement ceux strictement positifs. Les coefficients nuls ou négatifs ne donnent pas de rapport.

Q: Que veut dire une variable hors base avec $C_j - Z_j = 0$ dans le tableau final ?
A: Il y a plusieurs solutions optimales. La faire entrer donne un autre optimum avec le même $Z$.

Q: Que dit le théorème d'Euler pour un graphe non orienté connexe ?
A: Un cycle eulérien existe ssi tous les degrés sont pairs. Une chaîne eulérienne existe ssi il y a 0 ou 2 sommets de degré impair.

Q: Sous-graphe induit ou graphe partiel : lequel garde tous les sommets ?
A: Le graphe partiel garde tous les sommets et une partie des arcs. Le sous-graphe induit garde certains sommets et tous les arcs entre eux.

Q: Pourquoi le nombre de sommets de degré impair est-il toujours pair ?
A: La somme des degrés vaut $2m$, un nombre pair, et les degrés pairs font une somme paire. Donc les degrés impairs doivent aussi faire une somme paire, ce qui demande un nombre pair d'entre eux.

## Quiz

### Dans le simplexe, que mesure une variable d'écart ?
- [x] La quantité non utilisée d'une ressource
- [ ] Le profit d'une unité de produit
- [ ] De combien une contrainte est violée
> Les diapos la définissent comme « la quantité disponible non utilisée ». Elle coûte 0 dans $Z$.

### Un programme linéaire est sous forme standard quand :
- [ ] Toutes les contraintes sont $\le$
- [x] Toutes les contraintes sont des égalités
- [ ] Toutes les variables sont libres
> La forme canonique a des inégalités ; la forme standard n'a que des égalités, grâce aux variables d'écart.

### En maximisation, le premier tableau a $C_j - Z_j = (300, 500, 0, 0, 0)$. Quelle variable entre ?
- [ ] $x_1$
- [x] $x_2$
- [ ] $x_3$
> Le plus grand $C_j - Z_j$ positif est 500, sous $x_2$.

### La colonne entrante est $(0, 2, 2)$ et $b = (4, 12, 18)$. Quelle ligne sort ?
- [ ] La ligne 1, car $4/0$ est le plus petit
- [x] La ligne 2, rapport $12/2 = 6$
- [ ] La ligne 3, rapport $18/2 = 9$
> Seuls les coefficients positifs donnent un rapport. Entre 6 et 9, le plus petit est 6.

### Règle du rectangle avec $a = 18$, $b = 2$, $c = 12$ et pivot $= 2$. Combien vaut $a'$ ?
- [ ] 15
- [x] 6
- [ ] 30
> $a' = a - b \times c / \text{pivot} = 18 - 24/2 = 6$.

### Quand une maximisation s'arrête-t-elle ?
- [ ] Quand tous les $C_j - Z_j$ sont positifs
- [x] Quand aucun $C_j - Z_j$ n'est positif
- [ ] Quand $Z_j = 0$ partout
> Un $C_j - Z_j$ positif ferait encore augmenter $Z$.

### En minimisation, quelle variable entre dans la base ?
- [ ] Celle qui a le plus grand $C_j - Z_j$ positif
- [x] Celle qui a le $C_j - Z_j$ le plus négatif
- [ ] Celle qui a le plus petit rapport
> Pour un min les règles s'inversent : le $C_j - Z_j$ le plus négatif fait baisser $Z$ le plus vite.

### Comment préparer la contrainte $2x_1 + 2x_2 \ge 8$ pour le simplexe ?
- [ ] Ajouter une variable d'écart
- [x] Retrancher une variable d'excédent et ajouter une variable artificielle
- [ ] La multiplier par $-1$ et s'arrêter
> L'excédent donne une égalité, mais il ne peut pas démarrer la base (il vaudrait $-8$). La variable artificielle la démarre.

### Avec la méthode du grand M, quel coefficient reçoit une variable artificielle dans une maximisation ?
- [x] $-M$
- [ ] $+M$
- [ ] 0
> Une grosse pénalité pousse l'artificielle hors de la base. Dans un max c'est $-M$, dans un min $+M$.

### Une contrainte a un second membre négatif, $x_1 - x_2 \le -2$. Que fais-tu d'abord ?
- [ ] J'ajoute une variable d'écart comme d'habitude
- [x] Je multiplie par $-1$, ce qui donne $-x_1 + x_2 \ge 2$
- [ ] Je supprime la contrainte
> Le second membre doit être $\ge 0$. Multiplier par $-1$ inverse l'inégalité.

### Une colonne pourrait entrer, mais tous ses coefficients sont $\le 0$. Qu'est-ce que ça veut dire ?
- [ ] Il y a plusieurs solutions optimales
- [x] Le problème est non borné
- [ ] La solution actuelle est optimale
> Aucune ligne ne limite la variable entrante, donc $Z$ peut grandir sans fin.

### À l'optimum, une variable hors base a $C_j - Z_j = 0$. Qu'est-ce que ça veut dire ?
- [x] Il y a plusieurs solutions optimales
- [ ] Le problème n'a pas de solution
- [ ] Le problème est non borné
> La faire entrer change le point mais pas $Z$.

### Le primal est un max avec 3 contraintes et 2 variables. Le dual a :
- [ ] 2 variables et 3 contraintes
- [x] 3 variables et 2 contraintes
- [ ] 3 variables et 3 contraintes
> Une variable duale par contrainte du primal, une contrainte duale par variable du primal.

### Le dual d'une maximisation est :
- [ ] Une autre maximisation avec les mêmes coefficients
- [x] Une minimisation où les $b_i$ deviennent les coûts
- [ ] Une minimisation avec le même objectif
> Le max devient un min, et les seconds membres et les coûts échangent leur place.

### Dans un primal max, une contrainte est une égalité. Sa variable duale est :
- [ ] $\ge 0$
- [ ] $\le 0$
- [x] Libre (de signe quelconque)
> Tableau du cours : contrainte $=$ $\leftrightarrow$ variable libre.

### Dans un primal max, la variable $x_1$ est libre. La contrainte duale associée est :
- [ ] $\ge$
- [x] Une égalité
- [ ] $\le$
> Tableau du cours : variable libre $\leftrightarrow$ contrainte $=$.

### Dans un primal max, une contrainte est $\ge$. Sa variable duale est :
- [ ] $\ge 0$
- [x] $\le 0$
- [ ] Libre
> Le cas naturel d'un max est $\le$ ; une ligne $\ge$ inverse le signe.

### Dualité faible, pour un primal max et des points réalisables $x$ et $y$ :
- [x] $Z(x) \le W(y)$
- [ ] $Z(x) \ge W(y)$
- [ ] $Z(x) = W(y)$ toujours
> Toute valeur duale réalisable est une borne supérieure du primal. L'égalité n'a lieu qu'à l'optimum.

### À l'optimum, quel lien entre $Z^*$ et $W^*$ ?
- [ ] $Z^* < W^*$
- [x] $Z^* = W^*$
- [ ] $Z^* = -W^*$
> Dualité forte : les deux valeurs optimales sont égales.

### À l'optimum, une contrainte du primal a 2 unités d'écart. Sa variable duale vaut :
- [x] 0
- [ ] 2
- [ ] Un nombre positif
> Écarts complémentaires : une ressource qui n'est pas épuisée ne vaut rien.

### Dans l'exemple du cours, le tableau final montre $C_j - Z_j = -150$ sous l'écart $x_4$ de la ligne 2. Combien vaut $y_2$ ?
- [ ] $-150$
- [x] 150
- [ ] 0
> $y_i$ est le $Z_j$ sous l'écart, donc moins son $C_j - Z_j$.

### À l'optimum du primal, $x_1 = 2 > 0$. Que dit-on du dual ?
- [ ] $y_1 = 0$
- [x] La contrainte duale de $x_1$ est une égalité
- [ ] Le dual est non borné
> Écarts complémentaires : un $x_j$ positif rend sa ligne duale saturée.

### Que veut dire la variable duale $y_i$ pour une ressource ?
- [x] Combien $Z$ gagnerait avec une unité de plus de cette ressource
- [ ] Combien il reste de la ressource
- [ ] Le coût de production d'une unité
> C'est le prix fictif (prix caché) de la ressource.

### Un graphe simple non orienté a 5 sommets, tous de degré 3. Est-ce possible ?
- [ ] Oui, c'est $K_5$ moins une arête
- [x] Non, la somme des degrés 15 est impaire
- [ ] Oui, c'est un cycle
> $\sum d(i) = 2m$ doit être pair.

### Un graphe orienté a 6 arcs. Combien vaut $\sum d^+(i)$ ?
- [ ] 12
- [x] 6
- [ ] 3
> Chaque arc sort d'un seul sommet : $\sum d^+ = \sum d^- = m$.

### Combien d'arêtes a $K_5$ ?
- [ ] 5
- [x] 10
- [ ] 20
> $n(n-1)/2 = 5 \times 4 / 2 = 10$.

### Dans un graphe orienté tu vas $(4, 1, 2, 5)$, en prenant l'arc $(5, 2)$ à contresens. C'est :
- [x] Une chaîne mais pas un chemin
- [ ] Un chemin mais pas une chaîne
- [ ] Un circuit
> Un chemin doit suivre chaque arc dans son sens. Une chaîne ignore le sens.

### « Élémentaire » et « simple » veulent dire :
- [x] Élémentaire : sommets tous distincts. Simple : arcs tous distincts.
- [ ] Élémentaire : arcs tous distincts. Simple : sommets tous distincts.
- [ ] Les deux veulent dire « sans boucle »
> La diapo les définit exactement ainsi. Une chaîne élémentaire est toujours simple.

### Königsberg : degrés 3, 5, 3, 3. Peut-on traverser chaque pont une fois ?
- [ ] Oui, en partant du sommet de degré 5
- [x] Non, il y a 4 sommets de degré impair
- [ ] Oui, parce que le graphe est connexe
> Euler : une chaîne qui passe une fois par chaque arête demande 0 ou 2 sommets de degré impair.

### Tu gardes tous les sommets de $G$ et seulement une partie de ses arcs. Tu obtiens :
- [ ] Un sous-graphe induit
- [x] Un graphe partiel
- [ ] Une clique
> Un sous-graphe induit garde certains sommets et tous les arcs entre eux.

### Quelle phrase est vraie pour un graphe orienté ?
- [x] Fortement connexe implique connexe
- [ ] Connexe implique fortement connexe
- [ ] Les deux mots veulent dire la même chose
> La réciproque est fausse : l'exemple de la diapo est connexe mais n'a aucun chemin de $d$ vers $a$.

### Quelle représentation prend une mémoire $\Theta(n + m)$ ?
- [ ] La matrice d'adjacence
- [ ] La matrice d'incidence
- [x] Les listes de successeurs
> La matrice d'adjacence prend $\Theta(n^2)$ et la matrice d'incidence $\Theta(nm)$.

## Practice

1. Pourquoi une réponse de QCM « la ligne 1 sort, rapport $4/0$ » ne peut-elle jamais être juste ?
   <details><summary>Solution</summary>

   Un coefficient 0 veut dire que la variable entrante n'utilise pas du tout cette ressource. Elle peut grandir sans que cette ligne l'arrête, donc la ligne ne donne pas de rapport. Seuls les coefficients $> 0$ comptent.

   </details>

2. Écris le dual de $\max Z = 3x_1 + 2x_2$ avec $x_1 + x_2 \le 4$ (1), $x_1 - x_2 = 1$ (2), $x_1 \ge 0$ et $x_2$ libre. Donne le signe de chaque variable duale et le type de chaque contrainte duale.
   <details><summary>Solution</summary>

   $\min W = 4y_1 + y_2$. La ligne (1) est $\le$ dans un max, donc $y_1 \ge 0$. La ligne (2) est $=$, donc $y_2$ est libre. $x_1 \ge 0$ donne une ligne $\ge$ : $y_1 + y_2 \ge 3$. $x_2$ libre donne une égalité : $y_1 - y_2 = 2$.

   </details>

3. Sept personnes ont chacune serré la main d'exactement 3 autres. Est-ce possible ? Réponds comme tu justifierais un choix de QCM.
   <details><summary>Solution</summary>

   Non. Les personnes sont des sommets, les poignées de main des arêtes. La somme des degrés vaudrait $7 \times 3 = 21$, impaire. Or elle vaut $2m$, qui est pair. C'est l'exemple du cours lui-même.

   </details>
