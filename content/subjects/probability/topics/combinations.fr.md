---
id: combinations
title: Combinaisons et formule du binôme
lang: fr
---

## Learn

Une combinaison est un choix où l'ordre ne compte pas. Un podium est un arrangement, mais une équipe est une combinaison. La plupart des questions de cartes, de loto et de comités utilisent les combinaisons.

### La formule

Choisir $p$ éléments parmi $n$, sans ordre, donne :

$$
C_n^p = \binom{n}{p} = \frac{n!}{p!\,(n-p)!}
$$

D'où vient-elle ? Compte les choix ordonnés, $A_n^p$. Chaque groupe de $p$ éléments apparaît $p!$ fois dans ce compte, une fois par ordre. On divise donc par $p!$ :

$$
C_n^p = \frac{A_n^p}{p!}
$$

<visual name="podium-team"></visual>

**Exemple complet.** Une classe de 30 étudiants élit un comité de 3 membres égaux.

1. Choix ordonnés : $A_{30}^3 = 30 \times 29 \times 28 = 24\,360$.
2. Chaque comité est compté $3! = 6$ fois.
3. Comités : $C_{30}^3 = 24\,360 \div 6 = 4060$.

### Propriétés utiles

- Symétrie : $C_n^p = C_n^{n-p}$. Choisir qui est dedans revient à choisir qui est dehors.
- Bords : $C_n^0 = C_n^n = 1$ et $C_n^1 = n$.
- Relation de Pascal : $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$.

La relation de Pascal a une raison simple. Choisis une personne, disons Ali. Soit Ali est dans le groupe, et on choisit $p-1$ autres parmi $n-1$. Soit Ali est dehors, et on choisit les $p$ parmi les $n-1$ autres.

### La formule du binôme

$$
(a+b)^n = \sum_{k=0}^{n} C_n^k \, a^k \, b^{n-k}
$$

Chaque terme prend $a$ dans $k$ des $n$ parenthèses et $b$ dans les autres. Il y a $C_n^k$ façons de choisir ces parenthèses.

Avec $a = b = 1$, on obtient $\sum_k C_n^k = 2^n$. Un ensemble à $n$ éléments a donc $2^n$ parties.

### Partager en plusieurs groupes

Pour partager $n$ éléments en groupes de tailles $n_1, n_2, \dots, n_k$ (avec $n_1 + \cdots + n_k = n$), on utilise :

$$
\frac{n!}{n_1!\, n_2! \cdots n_k!}
$$

**Exemple complet.** On distribue 32 cartes à 4 joueurs, 8 cartes chacun. Le nombre de distributions est $\frac{32!}{8!\,8!\,8!\,8!} = \frac{32!}{(8!)^4}$.

<details><summary>Vérifie-toi : combien de mains de 5 cartes dans un jeu de 32 cartes ?</summary>

Une main n'a pas d'ordre, donc $C_{32}^5 = \frac{32!}{5!\,27!} = 201\,376$.

</details>

<details><summary>Vérifie-toi : combien de façons de choisir 18 personnes parmi 20 ?</summary>

Par symétrie, $C_{20}^{18} = C_{20}^{2} = \frac{20 \times 19}{2} = 190$.

</details>

### Erreurs fréquentes

- Utiliser $C_n^p$ quand les rôles diffèrent (président, trésorier). Des rôles différents veulent dire que l'ordre compte.
- Oublier de diviser par $p!$ quand on part d'un compte ordonné.
- Dans la formule multinomiale, diviser aussi par $k!$ alors que les groupes ont des noms (comme des joueurs). Ne le fais que si les groupes sont identiques.

## Learn (beginner)

### Podium ou équipe ?

Au chapitre précédent, 5 amis A, B, C, D, E ont fait une course. On a compté les podiums : $5 \times 4 \times 3 = 60$.

Maintenant, on veut seulement choisir **une équipe de 3** pour jouer un match. Personne n'est premier ni deuxième. L'équipe {A, B, C} est la même que {C, A, B}.

Il y a donc moins d'équipes que de podiums. Combien de moins ?

### Chaque équipe cache plusieurs podiums

Prends l'équipe A, B, C. Mets-la sur le podium dans tous les ordres possibles :

ABC, ACB, BAC, BCA, CAB, CBA.

Cela fait 6 podiums, et $6 = 3!$. Chaque équipe donne exactement $3!$ podiums.

Les 60 podiums sont donc les équipes, chacune comptée 6 fois. Cela veut dire :

$$
\text{équipes} = \frac{60}{6} = 10
$$

<visual name="podium-team"></visual>

Change les curseurs et appuie sur le bouton pour choisir une autre équipe. L'équipe apparaît toujours le même nombre de fois dans le compte des podiums. Ce nombre est $p!$.

### La formule, construite pas à pas

1. Compter avec l'ordre : $A_n^p = \frac{n!}{(n-p)!}$.
2. Enlever l'ordre : diviser par $p!$.

$$
C_n^p = \frac{n!}{p!\,(n-p)!}
$$

Tu la verras aussi écrite $\binom{n}{p}$, qui se lit « p parmi n ». C'est le même nombre. Ton cours utilise $C_n^p$ et l'appelle une *combinaison*.

### Un test rapide avant de l'utiliser

Demande-toi : **si j'échange deux personnes choisies, est-ce que j'obtiens autre chose ?**

- Président et secrétaire : échanger change le résultat. L'ordre compte, donc utilise $A_n^p$.
- Deux membres d'un comité : échanger ne change rien. L'ordre ne compte pas, donc utilise $C_n^p$.

### Un raccourci : dedans ou dehors

Choisir 18 personnes parmi 20 semble difficile. Mais c'est pareil que choisir les 2 qui restent dehors.

Donc $C_{20}^{18} = C_{20}^{2} = \frac{20 \times 19}{2} = 190$. En général, $C_n^p = C_n^{n-p}$.

### Le triangle de Pascal

Écris les nombres $C_n^p$ en lignes. Chaque nombre est la somme des deux nombres au-dessus de lui.

```text
n = 0:          1
n = 1:        1   1
n = 2:      1   2   1
n = 3:    1   3   3   1
n = 4:  1   4   6   4   1
```

La ligne 4 dit $C_4^2 = 6$. Vérifie : avec A, B, C, D, les paires sont AB, AC, AD, BC, BD, CD. Cela fait 6.

Pourquoi l'addition marche-t-elle ? Regarde une personne, Ali. Un groupe contient Ali ou ne le contient pas. Ces deux cas sont les deux nombres du dessus.

### La formule du binôme

Les lignes du triangle sont aussi les nombres de $(a+b)^n$. Par exemple :

$$
(a+b)^2 = 1a^2 + 2ab + 1b^2
$$

Le 1, 2, 1 est la ligne 2. En général :

$$
(a+b)^n = \sum_{k=0}^{n} C_n^k \, a^k \, b^{n-k}
$$

Un joli résultat : additionne toute une ligne et tu obtiens $2^n$. La ligne 4 donne $1+4+6+4+1 = 16 = 2^4$. C'est le nombre de parties d'un ensemble à 4 éléments.

### Partager des cartes entre joueurs

Parfois, on partage tout en groupes nommés. On distribue 32 cartes à 4 joueurs, 8 chacun.

1. Le joueur 1 reçoit 8 des 32 cartes : $C_{32}^8$.
2. Le joueur 2 reçoit 8 des 24 qui restent : $C_{24}^8$.
3. Le joueur 3 reçoit 8 des 16 qui restent : $C_{16}^8$.
4. Le joueur 4 reçoit les 8 dernières : $C_8^8 = 1$.

Multiplie et simplifie. Tu obtiens $\frac{32!}{8!\,8!\,8!\,8!}$.

### Erreurs des étudiants

- Utiliser $C_n^p$ pour des rôles comme capitaine et vice-capitaine. Ils sont ordonnés.
- Partir d'un compte de podiums et oublier de diviser par $p!$.

### En une phrase

Une combinaison est un compte ordonné divisé par $p!$, parce que chaque groupe apparaît $p!$ fois.

<details><summary>Vérifie-toi : combien de binômes peuvent former 6 étudiants ?</summary>

Un binôme n'a pas d'ordre, donc $C_6^2 = \frac{6 \times 5}{2} = 15$.

</details>

## Key points

- Sans ordre : $C_n^p = \frac{n!}{p!\,(n-p)!} = \frac{A_n^p}{p!}$.
- $C_n^p = C_n^{n-p}$, et Pascal : $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$.
- $(a+b)^n = \sum_k C_n^k a^k b^{n-k}$.
- Un ensemble à $n$ éléments a $2^n$ parties.
- Partage en groupes de $n_1, \dots, n_k$ : $\frac{n!}{n_1! \cdots n_k!}$.

## Cards

Q: Choisir p parmi n, l'ordre ne compte pas ?
A: $C_n^p = \frac{n!}{p!(n-p)!}$

Q: Lien entre $C_n^p$ et $A_n^p$ ?
A: $C_n^p = A_n^p / p!$

Q: Relation de Pascal ?
A: $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$

Q: Nombre de parties d'un ensemble à n éléments ?
A: $2^n$

Q: Distribuer 32 cartes à 4 joueurs, 8 chacun ?
A: $\frac{32!}{(8!)^4}$

combinaison :: un choix où l'ordre ne compte pas

## Quiz

### Un loto tire 6 numéros parmi 49, sans ordre. Combien de grilles ?
- [ ] $A_{49}^6$
- [x] $C_{49}^6$
- [ ] $49^6$
> L'ordre des numéros tirés ne compte pas et les numéros ne peuvent pas se répéter.

### Que vaut $C_{10}^{8}$ ?
- [x] 45
- [ ] 90
- [ ] 80
> $C_{10}^{8} = C_{10}^{2} = \frac{10 \times 9}{2} = 45$.

### Combien de parties a $\{1, 2, 3, 4, 5\}$ ?
- [ ] 10
- [ ] 25
- [x] 32
> $2^5 = 32$, en comptant l'ensemble vide et l'ensemble entier.

## Practice

1. Un comité de 4 est choisi parmi 6 femmes et 5 hommes. Combien de comités ont exactement 2 femmes ?
   <details><summary>Solution</summary>

   On choisit les femmes, puis les hommes : $C_6^2 \times C_5^2 = 15 \times 10 = 150$.

   </details>
2. Développe $(x+2)^3$.
   <details><summary>Solution</summary>

   La ligne 3 est 1, 3, 3, 1. Donc $x^3 + 3 \cdot 2x^2 + 3 \cdot 4x + 8 = x^3 + 6x^2 + 12x + 8$.

   </details>
