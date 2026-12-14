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

### Erreurs fréquentes

- Oublier que $S \to \varepsilon$ est une règle valide.
- Dire que $S \to aSb$ est régulière. La variable est au milieu, donc c'est du type 2.
- Conclure qu'un langage n'est pas régulier seulement parce que sa grammaire n'est pas de type 3. Une autre grammaire pourrait l'être.

## Learn (beginner)

### Des règles qui construisent des phrases

Pense à la construction d'une phrase en français. Une phrase est un sujet, un verbe et un complément. Un sujet est un article et un nom. Un article peut être « le ».

Une grammaire écrit cela sous forme de règles de réécriture :

```
Phrase  → Sujet Verbe Complément
Sujet   → Article Nom
Article → le
Nom     → chien | chat
Verbe   → voit
```

On part de `Phrase` et on remplace jusqu'à ce qu'il ne reste que de vrais mots : « le chien voit le chat ». Les règles engendrent le langage.

### Les quatre parties d'une grammaire

Une grammaire est $G = (N, T, P, S)$.

1. $N$, les **non-terminaux** : les noms des morceaux, comme `Phrase` ou `Nom`. Ils n'apparaissent jamais dans le mot final.
2. $T$, les **terminaux** : les vraies lettres de l'alphabet.
3. $P$, les **règles** : chacune dit « ceci peut être remplacé par cela ».
4. $S$, l'**axiome** : le symbole d'où l'on part.

### Dériver un mot

Prends $G$ avec les règles $S \to aSb$ et $S \to \varepsilon$.

On part de $S$ et on applique une règle à chaque étape :

$$
S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb
$$

1. Remplacer $S$ par $aSb$.
2. Remplacer le nouveau $S$ par $aSb$ encore.
3. Remplacer le dernier $S$ par $\varepsilon$ (rien).

Chaque utilisation de la première règle ajoute un $a$ à gauche et un $b$ à droite. Donc le langage est $\{a^n b^n \mid n \ge 0\}$ : autant de a que de b.

Le langage d'une grammaire, $L(G)$, est l'ensemble de tous les mots formés uniquement de terminaux qu'on peut atteindre depuis $S$.

### Un langage peut avoir plusieurs grammaires

Des règles différentes peuvent donner le même langage. Les grammaires sont alors **équivalentes**.

Voici deux grammaires. La première a $S \to aS \mid ABb$, $A \to Aa \mid a$ et $B \to b$. La seconde a $S \to aS \mid aA$, $A \to aA \mid bB$ et $B \to b$. Les deux engendrent $\{a^k b^2 \mid k \ge 1\}$.

### Quatre types de grammaire (Chomsky)

Noam Chomsky a classé les grammaires selon le degré de restriction de leurs règles. Plus de restriction, c'est un langage plus facile à reconnaître.

| Type | Nom | À quoi ressemblent les règles |
| --- | --- | --- |
| 3 | Régulière | Une variable à gauche. À droite : des lettres, puis au plus une variable tout à la fin (ou tout au début, pour la version à gauche) |
| 2 | Hors contexte | Une variable à gauche, n'importe quoi à droite |
| 1 | Contextuelle | Le membre gauche n'est jamais plus long que le membre droit |
| 0 | Sans restriction | N'importe quoi |

<figure class="fig">
<svg viewBox="0 0 340 295" role="img" aria-label="Types de grammaires du plus au moins général">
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
<rect class="f-a" x="50" y="256" width="240" height="35" rx="6"/>
<text class="" x="170" y="279.1">Type 3 : régulière</text>
</svg>
</figure>

Toute grammaire régulière est aussi hors contexte, et ainsi de suite en remontant la chaîne.

### Exemple corrigé : de quel type est S → bS | cc ?

1. La règle $S \to bS$ a une lettre, puis une variable à la fin. C'est la forme régulière à droite.
2. La règle $S \to cc$ n'a que des lettres. C'est permis aussi.
3. La grammaire est donc régulière, de type 3.
4. Dérivations : $S \Rightarrow cc$, $S \Rightarrow bS \Rightarrow bcc$, $S \Rightarrow bbS \Rightarrow bbcc$.
5. Donc $L(G) = \{b^n cc \mid n \ge 0\}$.

<details><summary>Vérifie-toi : S → aSb est-elle une règle régulière ?</summary>

Non. La variable $S$ est au milieu. Les règles régulières gardent la variable à une extrémité. Cette règle est hors contexte (type 2).

</details>

### Quelle machine pour quel type ?

Chaque type a une machine qui reconnaît exactement ses langages.

| Type | Machine |
| --- | --- |
| 3 | Automate fini (sans mémoire) |
| 2 | Automate à pile (une pile) |
| 1 | Automate linéairement borné |
| 0 | Machine de Turing (un ruban infini) |

Ce cours se concentre sur le type 3 et ses automates finis.

### Erreurs des étudiants

- Dire que $S \to aSb$ est régulière.
- Oublier que le type d'une grammaire est le plus petit type que ses règles respectent.
- Oublier que $\varepsilon$ peut être le membre droit d'une règle.

### En une phrase

Une grammaire réécrit à partir de son axiome pour engendrer un langage. La hiérarchie de Chomsky classe les grammaires selon le degré de restriction de leurs règles.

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
