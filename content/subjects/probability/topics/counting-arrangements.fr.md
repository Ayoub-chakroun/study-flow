---
id: counting-arrangements
title: Dénombrement et arrangements
lang: fr
---

## Learn

Beaucoup de questions de probabilité sont des questions de dénombrement déguisées. Quand toutes les issues sont équiprobables, une probabilité est simplement une fraction :

$$
P(A) = \frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}
$$

Il faut donc compter de grands ensembles sans les énumérer. Ce chapitre te donne les outils.

### Le principe multiplicatif

Si un choix se fait en plusieurs étapes, on multiplie le nombre d'options de chaque étape.

Tu choisis une chemise (3 options) puis un pantalon (4 options). Tu obtiens $3 \times 4 = 12$ tenues.

### Arrangement avec répétition

On remplit $p$ places ordonnées. Chaque place peut prendre n'importe laquelle des $n$ valeurs, même une déjà utilisée. Le nombre est :

$$
n^p
$$

**Exemple complet.** Une ligne téléphonique à Monastir a 6 chiffres libres après l'indicatif. Chaque chiffre prend une des 10 valeurs, et les chiffres peuvent se répéter. Il y a donc $10^6 = 1\,000\,000$ lignes possibles.

### Arrangement sans répétition

Maintenant, chaque valeur ne peut servir qu'une fois. La première place a $n$ options, la suivante $n-1$, et ainsi de suite, pour $p$ places. Ton cours l'écrit $A_n^p$ :

$$
A_n^p = n(n-1)\cdots(n-p+1) = \frac{n!}{(n-p)!}
$$

**Exemple complet.** 10 coureurs font une course. Combien de podiums possibles (or, argent, bronze) ?

1. Or : 10 options.
2. Argent : il reste 9 options.
3. Bronze : il reste 8 options.
4. Total : $A_{10}^3 = 10 \times 9 \times 8 = 720$.

### Les permutations

Une permutation utilise les $n$ éléments, donc $p = n$. Le nombre est $n! = n \times (n-1) \times \cdots \times 1$. Par convention, $0! = 1$.

**Exemple.** 5 livres sur une étagère peuvent être rangés de $5! = 120$ façons.

### Quelle formule utiliser ?

<figure class="fig">
<svg viewBox="0 0 340 362" role="img" aria-label="Choisir la bonne formule de dénombrement">
<rect class="f-p" x="6" y="4" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="25.4">L'ordre compte-t-il</text>
<text class="f-s f-ink" x="92" y="42.4">?</text>
<rect class="f-g" x="212" y="4" width="124" height="67" rx="6"/>
<text class="f-s f-ink" x="274" y="25.4">Combinaisons,</text>
<text class="f-s f-ink" x="274" y="42.4">chapitre</text>
<text class="f-s f-ink" x="274" y="59.4">suivant</text>
<path class="f-line" d="M178.0,29.0 L203.0,29.0"/>
<polygon class="f-head" points="212.0,29.0 201.0,35.0 201.0,23.0"/>
<text class="f-xs f-halo" x="195" y="22.0">non</text>
<path class="f-line" d="M92.0,54.0 L92.0,102.0"/>
<polygon class="f-head" points="92.0,111.0 86.0,100.0 98.0,100.0"/>
<text class="f-xs f-halo" x="100" y="87.5">oui</text>
<rect class="f-p" x="6" y="111" width="172" height="67" rx="6"/>
<text class="f-s f-ink" x="92" y="132.4">Une valeur</text>
<text class="f-s f-ink" x="92" y="149.4">peut-elle se</text>
<text class="f-s f-ink" x="92" y="166.4">répéter ?</text>
<rect class="f-g" x="212" y="111" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="132.4">n puissance p</text>
<path class="f-line" d="M178.0,127.5 L203.0,127.5"/>
<polygon class="f-head" points="212.0,127.5 201.0,133.5 201.0,121.5"/>
<text class="f-xs f-halo" x="195" y="120.5">oui</text>
<path class="f-line" d="M92.0,178.0 L92.0,209.0"/>
<polygon class="f-head" points="92.0,218.0 86.0,207.0 98.0,207.0"/>
<text class="f-xs f-halo" x="100" y="203.0">non</text>
<rect class="f-p" x="6" y="218" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="239.4">Utilise-t-on les n</text>
<text class="f-s f-ink" x="92" y="256.4">éléments ?</text>
<rect class="f-g" x="212" y="218" width="124" height="50" rx="6"/>
<text class="f-s f-ink" x="274" y="239.4">n!</text>
<text class="f-s f-ink" x="274" y="256.4">(permutation)</text>
<path class="f-line" d="M178.0,243.0 L203.0,243.0"/>
<polygon class="f-head" points="212.0,243.0 201.0,249.0 201.0,237.0"/>
<text class="f-xs f-halo" x="195" y="236.0">oui</text>
<path class="f-line" d="M92.0,268.0 L92.0,299.0"/>
<polygon class="f-head" points="92.0,308.0 86.0,297.0 98.0,297.0"/>
<text class="f-xs f-halo" x="100" y="293.0">non</text>
<rect class="f-g" x="6" y="308" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="329.4">A(n,p) = n! /</text>
<text class="f-s f-ink" x="92" y="346.4">(n-p)!</text>
</svg>
</figure>

<details><summary>Vérifie-toi : un code PIN à 4 chiffres où les chiffres peuvent se répéter ?</summary>

L'ordre compte et les chiffres peuvent se répéter, donc $10^4 = 10\,000$ codes.

</details>

<details><summary>Vérifie-toi : un code PIN à 4 chiffres tous différents ?</summary>

Pas de répétition, donc $A_{10}^4 = 10 \times 9 \times 8 \times 7 = 5040$.

</details>

### Erreurs fréquentes

- Utiliser $n^p$ quand les éléments ne peuvent pas se répéter. Demande-toi d'abord : « la même chose peut-elle apparaître deux fois ? »
- Oublier que $A_n^p$ demande $p \le n$. On ne peut pas asseoir 6 personnes sur 4 chaises une par une.
- Écrire $0! = 0$. On a $0! = 1$.

## Learn (beginner)

### Pourquoi on compte

Imagine un sac avec 3 boules rouges et 7 boules bleues. Tu en tires une sans regarder. La chance d'avoir une rouge est de 3 sur 10, donc $\frac{3}{10}$.

C'était facile parce qu'on peut compter 10 boules. Les vraies questions d'examen ont des millions d'issues. Il faut un moyen rapide de les compter, sans les écrire une par une.

### Première étape : le principe multiplicatif

Pense à un snack. Tu choisis une boisson et un sandwich.

- Boissons : eau, jus, thé. Cela fait 3 options.
- Sandwichs : thon, fromage, œuf, poulet. Cela fait 4 options.

Pour chaque boisson, tu as 4 sandwichs. Tu as donc $3 \times 4 = 12$ menus.

La règle : **quand un choix se fait en étapes, multiplie les options de chaque étape.** Tout ce chapitre vient de cette seule règle.

### Cas 1 : un cadenas à code (les valeurs peuvent se répéter)

Un cadenas de vélo a 3 molettes. Chaque molette affiche un chiffre de 0 à 9. Le code 7-7-2 est permis, donc les chiffres peuvent se répéter.

1. Molette 1 : 10 options.
2. Molette 2 : toujours 10 options, car répéter est permis.
3. Molette 3 : toujours 10 options.

Total : $10 \times 10 \times 10 = 10^3 = 1000$ codes.

En général, $p$ places avec $n$ options chacune donnent $n^p$. Ton cours appelle cela un *arrangement avec répétition*.

### Cas 2 : un podium (pas de répétition)

Maintenant, 5 amis font une course : A, B, C, D, E. On donne une médaille d'or, une d'argent et une de bronze. Personne ne peut gagner deux médailles.

1. Or : 5 amis peuvent la gagner.
2. Argent : le gagnant de l'or est sorti, donc 4 options.
3. Bronze : il reste 3 options.

Total : $5 \times 4 \times 3 = 60$ podiums.

Les nombres baissent de un à chaque fois, parce que chaque choix retire une personne.

<visual name="podium-team"></visual>

Joue avec les curseurs. Regarde seulement la partie **Podium** pour l'instant. La partie équipe est pour le chapitre suivant.

### L'écriture courte

Écrire $5 \times 4 \times 3$ va bien pour de petits nombres. Pour les grands, on utilise la factorielle : $n!$ veut dire multiplier tous les entiers de $n$ jusqu'à 1.

Par exemple, $5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$.

Notre podium, c'est $5!$ sans la dernière partie $2 \times 1$. Donc :

$$
5 \times 4 \times 3 = \frac{5!}{2!} = \frac{120}{2} = 60
$$

En général, choisir $p$ places ordonnées parmi $n$ personnes donne $A_n^p = \frac{n!}{(n-p)!}$. Ton cours appelle cela un *arrangement sans répétition*.

### Cas 3 : tout le monde a une place

Si les 5 amis s'alignent pour une photo, chaque place est remplie. Cela fait $5! = 120$ ordres. C'est une *permutation*.

Une règle étrange : $0! = 1$. Elle garde les formules justes quand $p = n$.

<details><summary>Vérifie-toi : 4 amis s'assoient sur 4 chaises. Combien de façons ?</summary>

Tout le monde a une place, donc $4! = 4 \times 3 \times 2 \times 1 = 24$.

</details>

### La seule question à poser d'abord

Avant toute formule, demande-toi : **la même chose peut-elle être choisie deux fois ?**

- Oui, comme les chiffres d'un cadenas : utilise $n^p$.
- Non, comme les personnes d'un podium : utilise $A_n^p$, ou $n!$ si tout le monde a une place.

### Erreurs des étudiants

- Utiliser $10^3$ pour un podium. Alors une personne pourrait gagner l'or et l'argent.
- Croire que $0! = 0$. Ça vaut 1.

### En une phrase

Compte par étapes et multiplie, et baisse les options de un à chaque étape quand rien ne peut se répéter.

<details><summary>Vérifie-toi : 6 coureurs, combien de paires or-argent ?</summary>

L'or a 6 options, l'argent 5. Donc $6 \times 5 = 30$, c'est-à-dire $A_6^2$.

</details>

## Key points

- Issues équiprobables : $P(A)$ = cas favorables ÷ cas possibles.
- Les étapes se multiplient.
- Avec répétition : $n^p$.
- Sans répétition : $A_n^p = \frac{n!}{(n-p)!}$.
- Tous les éléments dans un ordre : $n!$, et $0! = 1$.

## Cards

Q: Liste ordonnée de p valeurs parmi n, répétitions permises ?
A: $n^p$

Q: Liste ordonnée de p valeurs différentes parmi n ?
A: $A_n^p = \frac{n!}{(n-p)!}$

Q: Combien de façons d'ordonner n éléments ?
A: $n!$

Q: Que vaut $0!$ ?
A: 1

arrangement :: un choix ordonné, où l'ordre compte

## Quiz

### Combien de mots de 3 lettres (n'importe quelles lettres de A à Z) peut-on former ?
- [ ] $A_{26}^3$
- [x] $26^3$
- [ ] $3^{26}$
> Les lettres peuvent se répéter et l'ordre compte, donc $26 \times 26 \times 26$.

### 8 personnes, un président et un vice-président. Combien de choix ?
- [x] 56
- [ ] 28
- [ ] 64
> Les rôles sont différents, donc l'ordre compte : $8 \times 7 = 56$.

### Que vaut $\frac{6!}{4!}$ ?
- [ ] 2
- [x] 30
- [ ] 720
> $\frac{6!}{4!} = 6 \times 5 = 30$.

## Practice

1. Une plaque d'immatriculation a 2 lettres puis 3 chiffres. Combien de plaques ?
   <details><summary>Solution</summary>

   $26^2 \times 10^3 = 676\,000$ plaques.

   </details>
2. De combien de façons 7 étudiants peuvent-ils s'asseoir sur une rangée de 7 chaises ?
   <details><summary>Solution</summary>

   $7! = 5040$.

   </details>
