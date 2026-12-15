---
id: grammars
title: Grammaires et hiérarchie de Chomsky
lang: fr
---

## Learn

Une **grammaire** est un ensemble de règles de réécriture qui engendre les mots d'un langage. On part d'un symbole spécial et on remplace des symboles jusqu'à ce qu'il ne reste que des lettres de l'alphabet.

### Définition formelle

Une grammaire est un quadruplet $G = (N, T, P, S)$ :

- $N$ : les symboles non terminaux (variables), un ensemble fini.
- $T$ : les symboles terminaux (l'alphabet), avec $N \cap T = \emptyset$.
- $P$ : les règles de production $\alpha \to \beta$ avec $\alpha \in (N \cup T)^+$ et $\beta \in (N \cup T)^*$.
- $S \in N$ : l'**axiome**, d'où part toute dérivation.

$w \Rightarrow w'$ (dérivation directe) signifie qu'une règle a été appliquée une fois. $w \Rightarrow^* w'$ signifie zéro fois ou plus. Le langage engendré est :

$$
L(G) = \{ w \in T^* \mid S \Rightarrow^* w \}
$$

**Exemple corrigé.** $G = (\{S\}, \{a,b\}, \{S \to aSb,\ S \to \varepsilon\}, S)$.

1. $S \Rightarrow \varepsilon$, donc $\varepsilon \in L(G)$.
2. $S \Rightarrow aSb \Rightarrow ab$.
3. $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$.

Donc $L(G) = \{a^n b^n \mid n \ge 0\}$. Une grammaire donne un langage, mais un langage peut avoir plusieurs grammaires. Deux grammaires sont **équivalentes** si elles engendrent le même langage.

### La hiérarchie de Chomsky

| Type | Nom | Forme des règles | Reconnu par |
| --- | --- | --- | --- |
| 0 | Sans restriction | $\alpha \to \beta$ | Machine de Turing |
| 1 | Contextuelle (monotone) | $\lvert\alpha\rvert \le \lvert\beta\rvert$ | Automate linéairement borné |
| 2 | Hors contexte (algébrique) | $A \to \beta$, $A \in N$ | Automate à pile |
| 3 | Régulière | $A \to wB$ ou $A \to w$ (à droite), ou $A \to Bw$ ou $A \to w$ (à gauche) | Automate fini |

Chaque type est inclus dans celui du dessous : le type 3 est dans le type 2, qui est dans le type 1, qui est dans le type 0.

<figure class="fig">
<svg viewBox="0 0 340 314" role="img" aria-label="Les quatre types de grammaires de la hiérarchie de Chomsky">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">Type 0 : n'importe quoi</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="54" rx="6"/>
<text class="" x="170" y="92.1">Type 1 : les règles ne</text>
<text class="" x="170" y="111.1">raccourcissent jamais</text>
<path class="f-line" d="M170.0,123.0 L170.0,144.0"/>
<polygon class="f-head" points="170.0,153.0 164.0,142.0 176.0,142.0"/>
<rect class="f-a" x="50" y="153" width="240" height="73" rx="6"/>
<text class="" x="170" y="176.1">Type 2 : le membre</text>
<text class="" x="170" y="195.1">gauche est une seule</text>
<text class="" x="170" y="214.1">variable</text>
<path class="f-line" d="M170.0,226.0 L170.0,247.0"/>
<polygon class="f-head" points="170.0,256.0 164.0,245.0 176.0,245.0"/>
<rect class="f-a" x="50" y="256" width="240" height="54" rx="6"/>
<text class="" x="170" y="279.1">Type 3 : régulière, une</text>
<text class="" x="170" y="298.1">variable à une extrémité</text>
</svg>
</figure>

<p class="caption">Chaque boîte ajoute une restriction. Le type 3 est le plus simple et le plus facile à reconnaître.</p>

**De quel type est une grammaire ?** On prend le plus petit type dont toutes les règles respectent la forme. Pour un **langage**, on cherche une grammaire de type 3. S'il n'en existe pas, on essaie le type 2, puis le type 1, puis le type 0.

Exemples :

- $S \to aSb \mid \varepsilon$ est de type 2 (pas de type 3, car la variable est au milieu).
- $S \to 0S0 \mid 1S1 \mid 0 \mid 1 \mid \varepsilon$ engendre les palindromes, type 2.
- $S \to bS \mid cc$ est une grammaire régulière à droite, type 3. Son langage est $\{b^n cc \mid n \ge 0\}$.

<details><summary>Vérifie-toi : donne une grammaire pour {a b^n a | n ≥ 0}</summary>

$S \to aBa$, $B \to bB \mid \varepsilon$. La variable $B$ construit $b^n$, et $S$ l'entoure de deux a.

</details>

### Un mot est-il dans L(G) ? Écris une dérivation

Pour montrer qu'un mot $w$ est dans $L(G)$, donne une **dérivation** : une chaîne de $S$ jusqu'à $w$, une règle par étape. La dérivation est la preuve, donc écris chaque étape.

Quand une ligne contient plusieurs non-terminaux, réécris d'abord celui le plus à gauche. C'est une **dérivation à gauche**, la plus facile à vérifier.

Exemple : $S \to AB$, $A \to aA \mid a$, $B \to bB \mid b$. Pour $aabb$ :

$$
S \Rightarrow AB \Rightarrow aAB \Rightarrow aaB \Rightarrow aabB \Rightarrow aabb
$$

Les règles utilisées sont $S \to AB$, $A \to aA$, $A \to a$, $B \to bB$ et $B \to b$. La dernière ligne n'a plus de non-terminal, donc le mot est atteint.

### Un mot est-il hors de L(G) ? Cherche ce que chaque règle conserve

Ne pas trouver de dérivation ne prouve rien : tu en as peut-être raté une. Pour prouver $w \notin L(G)$, trouve une propriété vraie pour $S$ et conservée par chaque règle. Alors tous les mots de $L(G)$ l'ont.

Les propriétés utiles sont un compte (« autant de $a$ que de $b$ »), une forme (« tous les $a$ avant tous les $b$ ») ou les extrémités (« la première lettre égale la dernière »). Si $w$ casse la propriété, aucune dérivation ne peut l'atteindre.

Exemple : dans $S \to aSb \mid ab$, chaque règle ajoute un $a$ et un $b$. Donc $aab$, avec deux $a$ et un $b$, n'est pas dans $L(G)$.

<details><summary>Vérifie-toi : avec S → aSbb | abb, aabbb est-il dans L(G) ?</summary>

Non. Chaque règle ajoute un $a$ et deux $b$, donc chaque mot a deux fois plus de $b$ que de $a$. Le mot $aabbb$ a 2 $a$ et 3 $b$.

</details>

### Décrire L(G)

L'examen demande souvent « décrire le langage engendré ». Suis quatre étapes :

1. Dérive les trois ou quatre plus petits mots.
2. Dis ce que chaque règle ajoute au mot.
3. Écris l'ensemble en notation ensembliste, avec ses conditions ($n \ge 0$ ou $n \ge 1$).
4. Vérifie la propriété dans les deux sens : chaque mot dérivé l'a, et chaque mot qui l'a peut être dérivé.

Exemple : $S \to aSbb \mid abb$ donne $abb$, $aabbbb$, $aaabbbbbb$. Chaque étape ajoute un $a$ et deux $b$, et le plus petit mot a déjà un $a$. Donc $L(G) = \{a^n b^{2n} \mid n \ge 1\}$.

### Type d'une grammaire, type d'un langage

Le **type d'une grammaire** est le plus petit type que toutes ses règles respectent. Vérifie chaque règle, car une seule règle suffit à faire monter la grammaire d'un type.

Le **type d'un langage** est le plus petit type parmi toutes les grammaires qui l'engendrent. Une grammaire de type 2 peut donc engendrer un langage régulier.

Exemple : $S \to aBa$, $B \to bB \mid \varepsilon$ est de type 2, car $B$ est au milieu. Mais son langage $ab^*a$ est régulier : $S \to aB$, $B \to bB \mid a$ est de type 3.

Pour dire qu'un langage est de type 2 et **pas** de type 3, il faut une raison pour laquelle il n'est pas régulier. Utilise le lemme de l'étoile, ou dis que le langage demande de compter sans limite.

### Construire une grammaire pour un langage

Deux modèles couvrent la plupart des questions d'examen :

- **Comptes égaux** ($a^n b^n$) : une seule règle ajoute les deux côtés à la fois, autour d'une variable au milieu.
- **Blocs indépendants** ($a^n b^m$) : une variable par bloc, enchaînées l'une après l'autre.

| Langage | Grammaire | Type |
| --- | --- | --- |
| $\{a^n b^n \mid n \ge 0\}$ | $S \to aSb \mid \varepsilon$ | 2 |
| $\{a^n b^{2n} \mid n \ge 0\}$ | $S \to aSbb \mid \varepsilon$ | 2 |
| $\{a^n b^m c^n \mid n, m \ge 0\}$ | $S \to aSc \mid B$, $B \to bB \mid \varepsilon$ | 2 |
| $\{a^n b^m \mid n, m \ge 1\}$ | $S \to aS \mid aA$, $A \to bA \mid b$ | 3 |
| Mots sur $\{a, b\}$ finissant par $b$ | $S \to aS \mid bS \mid b$ | 3 |

<details><summary>Vérifie-toi : donne une grammaire pour {0^n 1 0^n | n ≥ 0}.</summary>

$S \to 0S0 \mid 1$. Chaque étape ajoute un 0 de chaque côté, et la règle $S \to 1$ termine le mot. Elle est de type 2, car la variable est au milieu.

</details>

### Exemple résolu : une grammaire miroir

**Énoncé.** $G = (\{a, b, c\}, \{S\}, P, S)$ avec $P$ : $S \to aSa \mid bSb \mid c$.

1. Les mots $abcba$, $acb$, $bacab$ et $abcab$ sont-ils dans $L(G)$ ? Justifier.
2. Décrire $L(G)$.
3. Donner le type de $G$ et de $L(G)$.

**Étape 1 : $abcba$.** $S \Rightarrow aSa \Rightarrow abSba \Rightarrow abcba$. La dérivation atteint le mot, donc $abcba \in L(G)$.

**Étape 2 : $acb$.** Chaque règle met la même lettre aux deux bouts, ou bien c'est le seul $c$. Donc tout mot de plus d'une lettre commence et finit par la même lettre. Le mot $acb$ commence par $a$ et finit par $b$, donc $acb \notin L(G)$.

**Étape 3 : les deux autres.** $S \Rightarrow bSb \Rightarrow baSab \Rightarrow bacab$, donc $bacab \in L(G)$. Le mot $abcab$ commence par $a$ et finit par $b$, donc il est dehors, pour la même raison que $acb$.

**Étape 4 : décrire.** Les plus petits mots sont $c$, $aca$, $bcb$, $aacaa$, $abcba$. Il y a exactement un $c$, au milieu, et la moitié droite est la moitié gauche lue à l'envers. Avec $w^R$ le miroir de $w$ :

$$
L(G) = \{ w\,c\,w^R \mid w \in \{a, b\}^* \}
$$

**Étape 5 : les types.** Chaque règle a un seul non-terminal à gauche, donc $G$ est au moins de type 2. La règle $S \to aSa$ met $S$ au milieu, donc $G$ n'est pas de type 3. Le langage n'est pas régulier non plus : pompe $a^p c a^p$, et $y$ est dans le premier bloc de $a$. L'enlever casse le miroir, donc $L(G)$ est de type 2.

**Vérifie le résultat.** La liste de tous les mots que la grammaire produit, jusqu'à la longueur 7, donne exactement les mots $w c w^R$. Cela fait les 15 mots avec $|w| \le 3$, et rien d'autre.

### Erreurs fréquentes

- Oublier que $S \to \varepsilon$ est une règle valide.
- Dire que $S \to aSb$ est régulière. La variable est au milieu, donc c'est du type 2.
- Conclure qu'un langage n'est pas régulier seulement parce que sa grammaire n'est pas de type 3. Une autre grammaire pourrait l'être.
- **Dire qu'un mot n'est pas dans L(G) parce qu'un essai a échoué.** Donne une raison valable pour toute dérivation : un compte ou une forme que chaque règle conserve.
- **Confondre le type d'une grammaire et celui de son langage.** Une grammaire de type 2 peut engendrer un langage régulier.
- **Arrêter une dérivation trop tôt.** Un mot de $L(G)$ ne contient que des terminaux, donc la dernière ligne n'a plus de non-terminal.

### En une phrase

Une dérivation prouve qu'un mot est dans $L(G)$, et une propriété conservée par chaque règle prouve qu'il est dehors. Liste les plus petits mots pour décrire $L(G)$, et lis la forme des règles pour le type.

## Learn (beginner)

### Ce que tu sauras faire

- Montrer qu'un mot est dans $L(G)$ avec une dérivation.
- Montrer qu'un mot n'est pas dans $L(G)$, avec une raison.
- Décrire le langage engendré par une grammaire.
- Donner le type de Chomsky d'une grammaire et de son langage.
- Écrire une grammaire pour un langage comme $a^n b^n$.

### Étape 1 : des règles qui construisent des mots

Pense à la construction d'une phrase en français. Une phrase est un sujet, un verbe et un complément. Un sujet est un article et un nom. Une grammaire écrit cela sous forme de **règles** qui remplacent une chose par une autre.

```
Phrase     → Sujet Verbe Complément
Sujet      → Article Nom
Article    → le
Nom        → chien | chat
Verbe      → voit
```

Ligne par ligne : une phrase est faite de trois parties, un sujet de deux, et ainsi de suite. La barre $\mid$ veut dire « ou ». En partant de `Phrase` et en remplaçant encore et encore, on obtient « le chien voit le chat ».

En théorie des langages, les mots sont faits de lettres. Une grammaire a quatre parties, $G = (N, T, P, S)$ :

1. $N$, les **non-terminaux** : des noms de morceaux, écrits en majuscules. Ils ne restent jamais dans le mot final.
2. $T$, les **terminaux** : les vraies lettres, comme $a$ et $b$.
3. $P$, les **règles** : chacune dit « la partie gauche peut être remplacée par la partie droite ».
4. $S$, l'**axiome** : le symbole d'où part chaque mot.

<details><summary>Essaie : dans S → aSb | ε, que valent N et T ?</summary>

$N = \{S\}$, car $S$ est le seul nom en majuscule. $T = \{a, b\}$, les lettres qui restent dans les mots. $\varepsilon$ n'est pas une lettre : c'est le mot vide.

</details>

### Étape 2 : dériver un mot, une règle à la fois

Une **dérivation** applique une règle par étape. Le symbole $\Rightarrow$ veut dire « devient, par une règle ». Prends $S \to aSb \mid \varepsilon$ :

$$
S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb
$$

1. $S$ devient $aSb$, par la première règle.
2. Le nouveau $S$ devient encore $aSb$, donc la ligne est $aaSbb$.
3. Le dernier $S$ devient $\varepsilon$, il disparaît et il reste $aabb$.

Le mot n'a plus de majuscule, il est donc fini. Cette chaîne prouve que $aabb$ est dans $L(G)$. Quand une ligne a plusieurs majuscules, remplace d'abord celle le plus à gauche, pour que chaque étape soit facile à suivre.

<details><summary>Essaie : dérive aba avec S → aSa | b.</summary>

$S \Rightarrow aSa \Rightarrow aba$. D'abord $S \to aSa$, puis le $S$ du milieu devient $b$. Il ne reste plus de majuscule, donc le mot est atteint.

</details>

### Étape 3 : montrer qu'un mot n'est pas dans le langage

Essayer et échouer n'est pas une preuve. Cherche plutôt quelque chose que **chaque règle conserve**, comme un caissier qui ajoute toujours une pièce et un billet ensemble. Le nombre de pièces et de billets reste alors toujours égal.

Dans $S \to aSb \mid ab$, chaque règle ajoute un $a$ et un $b$. Donc chaque mot de $L(G)$ a autant de $a$ que de $b$. Le mot $aab$ a deux $a$ et un $b$, donc il n'est pas dans $L(G)$.

D'autres choses qu'une règle peut conserver : « tous les $a$ avant tous les $b$ », « la première et la dernière lettre sont égales », « le mot commence par $a$ ».

<details><summary>Essaie : avec S → aS | b, ba est-il dans L(G) ?</summary>

Non. Chaque règle ajoute un $a$ devant, ou termine avec un seul $b$. Donc chaque mot est des $a$ suivis d'exactement un $b$, à la fin. Le mot $ba$ finit par $a$.

</details>

### Étape 4 : décrire le langage

Pour trouver $L(G)$, liste les plus petits mots et cherche le modèle. Prends $S \to aSbb \mid abb$ :

1. $S \Rightarrow abb$.
2. $S \Rightarrow aSbb \Rightarrow aabbbb$.
3. Une étape de plus donne $aaabbbbbb$.

Chaque étape ajoute un $a$ et deux $b$, et il y a au moins un $a$. Donc $L(G) = \{a^n b^{2n} \mid n \ge 1\}$. Écris toujours la condition sur $n$ : ici $n \ge 1$, car $abb$ est le plus petit mot.

<details><summary>Essaie : décris le langage de S → bS | cc.</summary>

Les mots sont $cc$, $bcc$, $bbcc$, et ainsi de suite. Chaque $bS$ ajoute un $b$ devant, et $cc$ termine le mot. Donc $L(G) = \{b^n cc \mid n \ge 0\}$. Ici $n \ge 0$, car $cc$ seul est un mot.

</details>

### Étape 5 : les quatre types de Chomsky

Noam Chomsky a classé les grammaires selon la sévérité de leurs règles. Des règles plus strictes donnent des langages plus faciles à reconnaître.

| Type | Nom | À quoi ressemble chaque règle |
| --- | --- | --- |
| 3 | Régulière | Une majuscule à gauche. À droite : des lettres, puis au plus une majuscule tout à la fin |
| 2 | Hors contexte | Une majuscule à gauche, n'importe quoi à droite |
| 1 | Contextuelle | La partie gauche n'est jamais plus longue que la droite |
| 0 | Sans restriction | N'importe quoi |

```mermaid
flowchart TD
  A[Chaque règle a une seule majuscule à gauche ?] -- non --> B[Type 1 ou 0]
  A -- oui --> C[Chaque partie droite est des lettres puis au plus une majuscule à la fin ?]
  C -- oui --> D[Type 3, régulière]
  C -- non --> E[Type 2, hors contexte]
```

<p class="caption">Vérifie chaque règle. Une seule règle avec une majuscule au milieu suffit à rendre la grammaire de type 2.</p>

<details><summary>Essaie : de quel type est S → aSbb | ε ?</summary>

Type 2. La partie gauche est une seule majuscule, ce qui convient au type 2. Mais dans $aSbb$ la majuscule est au milieu, pas à la fin, donc ce n'est pas du type 3.

</details>

### Étape 6 : le type d'une grammaire et le type d'un langage

Une grammaire a le plus petit type que toutes ses règles respectent. Un langage peut avoir plusieurs grammaires. Son type est le plus petit parmi toutes.

Ainsi $S \to aBa$, $B \to bB \mid \varepsilon$ est une grammaire de type 2, car $B$ est au milieu. Son langage est $ab^*a$, et $S \to aB$, $B \to bB \mid a$ le produit aussi. Celle-ci est de type 3, donc le langage est régulier.

Quand un langage demande un compte qui peut grandir sans limite, comme « autant de $a$ que de $b$ », aucune grammaire de type 3 n'existe. Le langage est alors de type 2.

<details><summary>Essaie : {a^n b^n | n ≥ 0} est-il un langage régulier ?</summary>

Non. Il doit retenir combien de $a$ sont passés, sans limite. Le lemme de l'étoile le prouve. Sa grammaire $S \to aSb \mid \varepsilon$ est de type 2, donc le langage est de type 2.

</details>

### Étape 7 : écrire une grammaire pour un langage

Deux modèles couvrent la plupart des questions d'examen.

- **Deux comptes qui doivent être égaux**, comme $a^n b^n$ : une seule règle ajoute les deux à la fois, avec la majuscule au milieu. $S \to aSb \mid \varepsilon$.
- **Des blocs indépendants**, comme $a^n b^m$ : une majuscule par bloc, l'une après l'autre. $S \to aS \mid B$, $B \to bB \mid \varepsilon$.

Tu peux les mélanger. Pour $\{a^n b^m c^n\}$, les $a$ et les $c$ sont liés, et les $b$ sont libres au milieu : $S \to aSc \mid B$, $B \to bB \mid \varepsilon$.

<details><summary>Essaie : donne une grammaire pour {0^n 1 0^n | n ≥ 0}.</summary>

$S \to 0S0 \mid 1$. Les 0 de gauche et ceux de droite doivent être en même nombre, donc une seule règle ajoute les deux. Le seul 1 termine le mot au milieu.

</details>

### Méthode pour l'examen : le mot est-il dans L(G) ?

1. Compte les lettres du mot, et regarde sa première et sa dernière lettre.
2. Cherche ce que chaque règle conserve (un compte, un ordre, les extrémités).
3. Si le mot le casse : écris « pas dans $L(G)$ », et donne cette raison.
4. Sinon, dérive-le depuis $S$, une règle par ligne, la majuscule de gauche d'abord.
5. Arrête-toi quand il ne reste plus de majuscule, et vérifie que la ligne égale le mot.

### Méthode pour l'examen : décrire L(G)

1. Dérive les trois ou quatre plus petits mots.
2. Dis ce que chaque règle ajoute.
3. Écris l'ensemble, comme $\{a^n b^{2n} \mid n \ge 1\}$, ou dis-le en une phrase.
4. Vérifie que le plus petit mot respecte ta condition sur $n$.

### Méthode pour l'examen : donner le type

1. Grammaire : teste chaque règle contre le type 3, puis le type 2, puis le type 1.
2. Réponds avec le plus petit type que toutes les règles respectent, et cite la règle qui bloque un type plus petit.
3. Langage : si une autre grammaire de type 3 existe, le langage est régulier.
4. Si le langage demande de compter sans limite, dis qu'il n'est pas régulier, donc de type 2.

### Méthode pour l'examen : construire une grammaire

1. Repère les lettres dont les comptes doivent être égaux. La même règle les ajoute.
2. Repère les blocs libres. Chacun a sa propre majuscule avec une règle qui boucle.
3. Ajoute la règle d'arrêt : $\varepsilon$, ou le plus petit mot.
4. Dérive deux petits mots pour vérifier.

### Exercice type examen, résolu lentement

**Énoncé.** $G = (\{a, b\}, \{S, A\}, P, S)$ avec $P$ : $S \to aS \mid aA$ et $A \to bA \mid b$.

1. Les mots $aab$, $aba$, $ba$ et $abbb$ sont-ils dans $L(G)$ ? Justifier.
2. Décrire $L(G)$.
3. Donner le type de $G$ et de $L(G)$.

**Question 1, cherche d'abord ce que les règles conservent.** Les deux règles de $S$ commencent par $a$, donc chaque mot commence par $a$. Une fois que $A$ apparaît, les règles n'ajoutent que des $b$, et $S$ ne revient jamais. Donc après le premier $b$, aucun $a$ ne peut suivre.

**$aab$.** $S \Rightarrow aS \Rightarrow aaA \Rightarrow aab$. Les règles utilisées sont $S \to aS$, $S \to aA$ et $A \to b$. Donc $aab \in L(G)$.

**$aba$.** Un $a$ vient après un $b$. On vient de voir que c'est impossible, donc $aba \notin L(G)$.

**$ba$.** Il commence par $b$, mais chaque mot commence par $a$. Donc $ba \notin L(G)$.

**$abbb$.** $S \Rightarrow aA \Rightarrow abA \Rightarrow abbA \Rightarrow abbb$. Donc $abbb \in L(G)$.

**Question 2.** $S$ produit un ou plusieurs $a$, puis $A$ produit un ou plusieurs $b$. Donc :

$$
L(G) = \{ a^n b^m \mid n \ge 1,\ m \ge 1 \}
$$

En expression régulière, c'est $aa^*bb^*$.

**Question 3.** Chaque règle a une seule majuscule à gauche. À droite, il y a une lettre, puis au plus une majuscule à la fin. Donc $G$ est régulière à droite, de type 3, et $L(G)$ est un langage régulier.

### À retenir

- Dedans : écris une dérivation, une règle par ligne, jusqu'à ce qu'il ne reste plus de majuscule.
- Dehors : trouve un compte ou une forme que chaque règle conserve, et montre que le mot le casse.
- Décrire : liste les plus petits mots, puis écris l'ensemble avec sa condition sur $n$.
- Type 3 : une majuscule à gauche, et au plus une majuscule à la fin de la partie droite.
- Des comptes égaux comme $a^n b^n$ utilisent une règle qui ajoute les deux : $S \to aSb$.

## Key points

- Une grammaire est $(N, T, P, S)$ : non-terminaux, terminaux, règles, axiome.
- $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$.
- Types de Chomsky : 0 sans restriction, 1 monotone, 2 hors contexte ($A \to \beta$), 3 régulière ($A \to wB$ ou $A \to w$).
- Le type 3 est inclus dans le type 2, puis 1, puis 0.
- Machines : 3 automate fini, 2 automate à pile, 1 linéairement borné, 0 machine de Turing.
- Une grammaire a un seul langage, mais un langage peut avoir plusieurs grammaires.

## Cards

Q: Les quatre parties d'une grammaire ?
A: $(N, T, P, S)$ : non-terminaux, terminaux, règles de production, axiome.

Q: Langage engendré par une grammaire ?
A: $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$

Q: Langage de $S \to aSb \mid \varepsilon$ ?
A: $\{a^n b^n \mid n \ge 0\}$

Q: Forme des règles de type 2 (hors contexte) ?
A: $A \to \beta$ avec $A$ un seul non-terminal.

Q: Forme des règles de type 3 (régulière à droite) ?
A: $A \to wB$ ou $A \to w$, avec $w$ une suite de terminaux.

Q: Condition du type 1 ?
A: $\lvert\alpha\rvert \le \lvert\beta\rvert$ (les règles ne raccourcissent jamais la chaîne).

Q: Quelle machine reconnaît les langages de type 2 ?
A: Un automate à pile.

Q: Quelle machine reconnaît les langages de type 3 ?
A: Un automate fini.

Q: Deux grammaires de même langage sont-elles équivalentes ?
A: Oui, c'est la définition : $L(G) = L(G')$.

Q: Comment prouver qu'un mot est dans $L(G)$ ?
A: Donne une dérivation de $S$ jusqu'au mot, une règle par étape, jusqu'à ce qu'il ne reste plus de non-terminal.

Q: Comment prouver qu'un mot n'est pas dans $L(G)$ ?
A: Trouve une propriété vraie pour $S$ et conservée par chaque règle (un compte, un ordre, les lettres aux bouts), et montre que le mot la casse.

Q: Langage de $S \to aSa \mid bSb \mid c$ ?
A: $\{w\,c\,w^R \mid w \in \{a,b\}^*\}$ : un seul $c$ au milieu, et les deux moitiés sont des miroirs.

Q: Grammaire pour $\{a^n b^m c^n \mid n, m \ge 0\}$ ?
A: $S \to aSc \mid B$, $B \to bB \mid \varepsilon$.

Q: Type d'une grammaire et type de son langage ?
A: Grammaire : le plus petit type que toutes ses règles respectent. Langage : le plus petit type parmi toutes les grammaires qui l'engendrent.

Q: Qu'est-ce qu'une dérivation à gauche ?
A: Une dérivation qui réécrit toujours d'abord le non-terminal le plus à gauche.

## Quiz

### Quel est le langage de $S \to bS \mid cc$ ?
- [ ] $\{b^n c^n\}$
- [x] $\{b^n cc \mid n \ge 0\}$
- [ ] $\{cc\}$
> Chaque utilisation de $bS$ ajoute un b. La règle $cc$ termine le mot.

### $S \to aSb \mid \varepsilon$ est de quel type ?
- [ ] Type 3
- [x] Type 2
- [ ] Type 0 seulement
> Le membre gauche est une seule variable, mais la variable est au milieu du membre droit. Ce n'est donc pas régulier.

### Que signifie $\alpha \to \beta$ ?
- [x] $\alpha$ peut être remplacé par $\beta$
- [ ] $\beta$ peut être remplacé par $\alpha$
- [ ] $\alpha$ est égal à $\beta$
> Une règle de production réécrit le membre gauche en membre droit.

### Quelle machine reconnaît les langages réguliers ?
- [x] L'automate fini
- [ ] L'automate à pile
- [ ] La machine de Turing
> Les langages réguliers n'ont besoin d'aucune mémoire.

### Dans $S \to aSbb \mid abb$, $aabbb$ est-il dans $L(G)$ ?
- [ ] Oui
- [x] Non
> Chaque règle ajoute un $a$ et deux $b$, donc chaque mot a deux fois plus de $b$ que de $a$. Le mot $aabbb$ a 2 $a$ et 3 $b$.

### La grammaire $S \to aBa$, $B \to bB \mid \varepsilon$ est de type 2. Son langage est-il régulier ?
- [x] Oui, c'est $ab^*a$
- [ ] Non, car la grammaire n'est pas de type 3
> Un langage est régulier si une de ses grammaires est de type 3, comme $S \to aB$, $B \to bB \mid a$.

## Practice

1. Donne une grammaire pour $\{0^n 1^n \mid n \ge 0\}$ et donne son type.
   <details><summary>Solution</summary>

   $S \to 0S1 \mid \varepsilon$. Elle est de type 2 : le membre gauche est une seule variable, mais la variable est au milieu à droite.

   </details>
2. Donne une grammaire pour $\{a^n b^{2n} \mid n \ge 0\}$.
   <details><summary>Solution</summary>

   $S \to aSbb \mid \varepsilon$. Chaque $a$ est associé à deux b. Par exemple $S \Rightarrow aSbb \Rightarrow abb$.

   </details>
3. De quel type est la grammaire $S \to bS \mid cc$, et quel est son langage ?
   <details><summary>Solution</summary>

   Régulière à droite, donc type 3. Son langage est $\{b^n cc \mid n \ge 0\}$.

   </details>
4. Donne une grammaire pour $\{a^n b^m c^n \mid n, m \ge 0\}$, dérive $aabcc$, et donne le type.
   <details><summary>Solution</summary>

   $S \to aSc \mid B$, $B \to bB \mid \varepsilon$. Puis $S \Rightarrow aSc \Rightarrow aaScc \Rightarrow aaBcc \Rightarrow aabBcc \Rightarrow aabcc$. La grammaire est de type 2, car $S$ est au milieu de $aSc$. Le langage n'est pas régulier, car les $a$ et les $c$ doivent être en même nombre.

   </details>
5. Prends $S \to aS \mid bS \mid b$. Les mots $abab$ et $aba$ sont-ils dans $L(G)$ ? Décris $L(G)$ et donne son type.
   <details><summary>Solution</summary>

   $abab$ est dedans : $S \Rightarrow aS \Rightarrow abS \Rightarrow abaS \Rightarrow abab$. $aba$ n'y est pas : la seule règle qui termine un mot est $S \to b$, donc chaque mot finit par $b$. $L(G)$ est l'ensemble des mots sur $\{a, b\}$ qui finissent par $b$, soit $(a+b)^*b$. La grammaire est régulière à droite, de type 3.

   </details>
