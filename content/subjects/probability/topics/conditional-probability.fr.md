---
id: conditional-probability
title: Probabilité conditionnelle, Bayes et indépendance
lang: fr
---

## Learn

Une probabilité conditionnelle répond à une question : **comment une probabilité change-t-elle quand j'apprends quelque chose de plus ?**

Elle mène aux trois outils de ce chapitre : la formule des probabilités totales, la formule de Bayes et l'indépendance.

### Définition

Soit $H$ un événement avec $P(H) \neq 0$. La probabilité de $A$ sachant $H$ est :

$$
P(A \mid H) = \frac{P(A \cap H)}{P(H)}
$$

**Pourquoi cette formule.** Une fédération de tennis a $N$ membres, dont $N_H$ hommes. $N_{G \cap H}$ sont des hommes gauchers. On choisit un membre au hasard. Sachant que c'est un homme, la chance qu'il soit gaucher est :

$$
\frac{N_{G \cap H}}{N_H} = \frac{N \, P(G \cap H)}{N \, P(H)} = \frac{P(G \cap H)}{P(H)}
$$

Savoir $H$ réduit l'univers à $H$. On compte seulement à l'intérieur.

$P(\cdot \mid H)$ est elle-même une probabilité. Toutes les règles restent donc vraies, par exemple $P(\bar{A} \mid H) = 1 - P(A \mid H)$.

### La formule des probabilités composées

On retourne la définition :

$$
P(A \cap H) = P(A \mid H)\, P(H)
$$

**Exemple complet.** Une urne contient $r$ boules rouges et $v$ vertes. On en tire deux, l'une après l'autre, sans remettre la première. $R_i$ = « rouge au tirage $i$ ».

1. $P(R_1) = \frac{r}{r+v}$.
2. Après une rouge, une rouge a disparu : $P(R_2 \mid R_1) = \frac{r-1}{r+v-1}$.
3. Donc $P(R_1 \cap R_2) = \frac{r}{r+v} \cdot \frac{r-1}{r+v-1}$.

### La formule des probabilités totales

Un **système complet d'événements** est une famille $(H_i)$ d'événements non vides, deux à deux disjoints, qui recouvrent $\Omega$. Alors, pour tout événement $A$ :

$$
P(A) = \sum_i P(A \mid H_i)\, P(H_i)
$$

On découpe $A$ en morceaux $A \cap H_i$ et on les additionne. Un arbre le montre bien :

<figure class="fig">
<svg viewBox="0 0 340 277" role="img" aria-label="Arbre pour deux tirages sans remise">
<circle class="f-p" cx="170" cy="30" r="28"/>
<text class="f-s f-ink f-b" x="170" y="34.9">Départ</text>
<rect class="f-a" x="6" y="112" width="160" height="50" rx="6"/>
<text class="f-s f-ink" x="86" y="133.4">R1 : rouge</text>
<text class="f-s f-ink" x="86" y="150.4">d'abord</text>
<rect class="f-a" x="174" y="112" width="160" height="50" rx="6"/>
<text class="f-s f-ink" x="254" y="133.4">non R1 : verte</text>
<text class="f-s f-ink" x="254" y="150.4">d'abord</text>
<path class="f-line" d="M150.0,50.0 L105.6,105.0"/>
<polygon class="f-head" points="100.0,112.0 102.2,99.7 111.6,107.2"/>
<path class="f-line" d="M190.0,50.0 L234.4,105.0"/>
<polygon class="f-head" points="240.0,112.0 228.4,107.2 237.8,99.7"/>
<text class="f-c f-acc f-halo" x="112" y="86.0">r/(r+v)</text>
<text class="f-c f-acc f-halo" x="228" y="86.0">v/(r+v)</text>
<rect class="f-g" x="6" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="261.4">rouge ensuite</text>
<rect class="f-g" x="174" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="261.4">rouge ensuite</text>
<path class="f-line" d="M86.0,162.0 L86.0,231.0"/>
<polygon class="f-head" points="86.0,240.0 80.0,229.0 92.0,229.0"/>
<path class="f-line" d="M254.0,162.0 L254.0,231.0"/>
<polygon class="f-head" points="254.0,240.0 248.0,229.0 260.0,229.0"/>
<text class="f-c f-acc f-halo" x="86" y="206.0">(r-1)/(r+v-1)</text>
<text class="f-c f-acc f-halo" x="254" y="206.0">r/(r+v-1)</text>
</svg>
</figure>

On multiplie le long de chaque branche, puis on additionne les branches qui finissent par « rouge ensuite » :

$$
P(R_2) = \frac{r}{r+v} \cdot \frac{r-1}{r+v-1} + \frac{v}{r+v} \cdot \frac{r}{r+v-1} = \frac{r}{r+v}
$$

Le deuxième tirage a la même chance que le premier. Cela surprend beaucoup d'étudiants.

### La formule de Bayes

Bayes inverse une condition. On connaît $P(A \mid H_j)$ et on veut $P(H_j \mid A)$ :

$$
P(H_j \mid A) = \frac{P(A \mid H_j)\, P(H_j)}{\sum_i P(A \mid H_i)\, P(H_i)}
$$

Le dénominateur est simplement $P(A)$, donné par la formule des probabilités totales.

**Exemple complet (du cours).** Un QCM a $m$ réponses par question. Un étudiant connaît la réponse avec la probabilité $p$ ; sinon, il répond au hasard. Il a bien répondu. Quelle est la chance qu'il connaissait vraiment la réponse ?

- $B$ = « connaît la réponse » : $P(B) = p$.
- $A$ = « répond juste » : $P(A \mid B) = 1$ et $P(A \mid \bar{B}) = \frac{1}{m}$.
- Probabilités totales : $P(A) = p + \frac{1}{m}(1 - p)$.
- Bayes : $P(B \mid A) = \dfrac{p}{p + \frac{1}{m}(1-p)}$.

Avec $p = 0.6$ et $m = 4$ : $P(B \mid A) = \frac{0.6}{0.7} \approx 0.857$.

<visual name="guess-crowd"></visual>

### L'indépendance

$A$ et $B$ sont **indépendants** quand :

$$
P(A \cap B) = P(A)\, P(B)
$$

Quand $P(A) \neq 0$ et $P(B) \neq 0$, cela revient à $P(A \mid B) = P(A)$, et à $P(B \mid A) = P(B)$. Savoir l'un ne t'apprend rien sur l'autre.

**Exemple.** On lance deux dés. « Le premier est pair » et « le second est un 6 » sont indépendants : $\frac{1}{2} \cdot \frac{1}{6} = \frac{3}{36}$, ce qui est le compte direct.

<details><summary>Vérifie-toi : une urne contient 3 rouges et 2 vertes. On en tire 2 sans remise. Chance que les deux soient rouges ?</summary>

$\frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10}$.

</details>

### Erreurs fréquentes

- Confondre $P(A \mid B)$ et $P(B \mid A)$. Un test positif sachant la maladie n'est pas la maladie sachant un test positif.
- Dire que des événements disjoints sont indépendants. Si $A \cap B = \emptyset$ avec $P(A), P(B) > 0$, alors $P(A \cap B) = 0 \neq P(A)P(B)$. Ils sont fortement dépendants.
- Oublier une branche dans la formule des probabilités totales. Les $H_i$ doivent recouvrir tout $\Omega$.

## Learn (beginner)

### Une nouvelle information change les chances

Ton ami lance un dé et le cache. La chance qu'il montre 6 est $\frac{1}{6}$.

Maintenant il dit : « C'est un nombre pair. » Il ne reste que 2, 4, 6. La chance d'un 6 est maintenant $\frac{1}{3}$.

C'est une probabilité conditionnelle. Tu as appris quelque chose, donc le menu des résultats possibles a rétréci.

### La formule, c'est juste « compter dans le nouveau menu »

Note $H$ ce que tu as appris (« pair ») et $A$ ce que tu veux (« 6 »). Dans $H$, tu regardes la partie où $A$ arrive aussi :

$$
P(A \mid H) = \frac{P(A \cap H)}{P(H)} = \frac{1/6}{3/6} = \frac{1}{3}
$$

Lis $P(A \mid H)$ comme « la chance de $A$, **sachant** $H$ ».

### Des tirages l'un après l'autre

Un sac contient 3 boules rouges et 2 vertes. Tu en tires une, tu la gardes, puis tu en tires une autre. Quelle est la chance que les deux soient rouges ?

1. Première rouge : 3 rouges sur 5 boules, donc $\frac{3}{5}$.
2. Deuxième rouge, **sachant** que la première était rouge : il reste 2 rouges sur 4, donc $\frac{2}{4}$.
3. Les deux : on multiplie, $\frac{3}{5} \times \frac{2}{4} = \frac{6}{20} = \frac{3}{10}$.

C'est la formule des probabilités composées : $P(A \cap H) = P(A \mid H) \times P(H)$.

### Les arbres : dessiner chaque chemin

Quand la première étape peut partir de plusieurs façons, dessine un arbre.

<figure class="fig">
<svg viewBox="0 0 340 277" role="img" aria-label="Arbre avec 3 boules rouges et 2 vertes">
<circle class="f-p" cx="170" cy="30" r="28"/>
<text class="f-s f-ink f-b" x="170" y="34.9">Départ</text>
<rect class="f-a" x="6" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="133.4">Rouge d'abord</text>
<rect class="f-a" x="174" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="133.4">Verte d'abord</text>
<path class="f-line" d="M150.0,50.0 L105.6,105.0"/>
<polygon class="f-head" points="100.0,112.0 102.2,99.7 111.6,107.2"/>
<path class="f-line" d="M190.0,50.0 L234.4,105.0"/>
<polygon class="f-head" points="240.0,112.0 228.4,107.2 237.8,99.7"/>
<text class="f-c f-acc f-halo" x="112" y="86.0">3/5</text>
<text class="f-c f-acc f-halo" x="228" y="86.0">2/5</text>
<rect class="f-g" x="6" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="261.4">Rouge ensuite</text>
<rect class="f-g" x="174" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="261.4">Rouge ensuite</text>
<path class="f-line" d="M86.0,145.0 L86.0,231.0"/>
<polygon class="f-head" points="86.0,240.0 80.0,229.0 92.0,229.0"/>
<path class="f-line" d="M254.0,145.0 L254.0,231.0"/>
<polygon class="f-head" points="254.0,240.0 248.0,229.0 260.0,229.0"/>
<text class="f-c f-acc f-halo" x="86" y="197.5">2/4</text>
<text class="f-c f-acc f-halo" x="254" y="197.5">3/4</text>
</svg>
</figure>

Quelle est la chance que la **deuxième** boule soit rouge ? Deux chemins y mènent. Multiplie le long de chaque chemin, puis additionne les chemins :

$$
\frac{3}{5} \times \frac{2}{4} + \frac{2}{5} \times \frac{3}{4} = \frac{6}{20} + \frac{6}{20} = \frac{3}{5}
$$

C'est la formule des probabilités totales. Elle dit juste : « additionne tous les chemins qui mènent à ce que tu veux ».

### Bayes : revenir en arrière

Maintenant, la question célèbre. Un QCM a 4 réponses par question. Un étudiant connaît 60 % des réponses et devine le reste. Il a eu une question juste. La connaissait-il vraiment ?

Raisonne avec 100 étudiants au lieu des formules :

- 60 connaissent la réponse, et tous les 60 répondent juste.
- 40 devinent. Un sur 4 devine juste, donc 10 répondent juste.
- 70 ont donc répondu juste, et 60 d'entre eux savaient.

La réponse est $\frac{60}{70} \approx 86\,\%$. Joue avec ci-dessous.

<visual name="guess-crowd"></visual>

Baisse le nombre de ceux qui savent. Regarde comment ceux qui devinent par chance prennent une plus grande part des bonnes réponses.

La formule de Bayes fait exactement ce compte :

$$
P(\text{savait} \mid \text{juste}) = \frac{P(\text{juste} \mid \text{savait})\, P(\text{savait})}{P(\text{juste})} = \frac{1 \times 0.6}{0.7}
$$

### L'indépendance : quand savoir ne change rien

Parfois, l'information ne sert à rien. Lance deux dés. Savoir que le premier est pair ne change pas la chance que le second soit un 6.

Alors $P(A \mid B) = P(A)$, et la règle devient simple :

$$
P(A \cap B) = P(A) \times P(B)
$$

Cette égalité est le test d'indépendance. Si elle est vraie, les événements sont indépendants.

### Erreurs des étudiants

- Inverser la condition. « Juste, sachant qu'il savait » vaut 100 %. « Savait, sachant qu'il a répondu juste » vaut 86 %.
- Croire que « ne peuvent pas arriver ensemble » veut dire indépendants. C'est le contraire : si l'un arrive, l'autre n'est sûrement pas arrivé.

### En une phrase

Savoir $H$ réduit le menu à $H$, les arbres additionnent les chemins, et Bayes compte combien des cas « oui » viennent de chaque cause.

<details><summary>Vérifie-toi : même QCM, mais l'étudiant ne connaît que 20 % des réponses. Chance qu'il savait, sachant une bonne réponse ?</summary>

Sur 100 : 20 savent et répondent juste, 80 devinent et 20 ont de la chance. Donc $\frac{20}{40} = 50\,\%$.

</details>

## Key points

- $P(A \mid H) = \frac{P(A \cap H)}{P(H)}$, et $P(A \cap H) = P(A \mid H)\,P(H)$.
- Probabilités totales : $P(A) = \sum_i P(A \mid H_i)\,P(H_i)$ sur un système complet.
- Bayes : $P(H_j \mid A) = \frac{P(A \mid H_j)\,P(H_j)}{P(A)}$.
- Indépendants : $P(A \cap B) = P(A)\,P(B)$.
- Disjoints ne veut pas dire indépendants.

## Cards

Q: Définition de $P(A \mid H)$ ?
A: $\frac{P(A \cap H)}{P(H)}$, avec $P(H) \neq 0$

Q: Formule des probabilités totales ?
A: $P(A) = \sum_i P(A \mid H_i)\,P(H_i)$ pour un système complet $(H_i)$

Q: Formule de Bayes ?
A: $P(H_j \mid A) = \frac{P(A \mid H_j)\,P(H_j)}{\sum_i P(A \mid H_i)\,P(H_i)}$

Q: Quand A et B sont-ils indépendants ?
A: $P(A \cap B) = P(A)\,P(B)$

système complet d'événements :: partition de $\Omega$ : des événements non vides, deux à deux disjoints, qui recouvrent $\Omega$

## Quiz

### $P(A \cap B) = 0.2$ et $P(B) = 0.5$. Que vaut $P(A \mid B)$ ?
- [ ] 0.1
- [x] 0.4
- [ ] 0.7
> $0.2 / 0.5 = 0.4$.

### $A$ et $B$ sont indépendants, $P(A) = 0.3$, $P(B) = 0.5$. Que vaut $P(A \cap B)$ ?
- [x] 0.15
- [ ] 0.8
- [ ] 0.2
> Indépendants, donc on multiplie.

### Deux événements disjoints de probabilités positives sont...
- [ ] toujours indépendants
- [x] jamais indépendants
- [ ] indépendants seulement s'ils sont équiprobables
> $P(A \cap B) = 0$ mais $P(A)P(B) > 0$.

## Practice

1. 1 % des gens ont une maladie. Un test détecte 95 % des malades mais signale aussi 5 % des personnes saines. Quelqu'un est testé positif. Chance qu'il soit malade ?
   <details><summary>Solution</summary>

   $P(+) = 0.95 \times 0.01 + 0.05 \times 0.99 = 0.059$. Bayes : $P(\text{malade} \mid +) = \frac{0.0095}{0.059} \approx 0.16$. Seulement 16 %, parce que les personnes saines sont bien plus nombreuses.

   </details>
2. Montre que le deuxième tirage de l'exemple de l'urne a la probabilité $\frac{r}{r+v}$.
   <details><summary>Solution</summary>

   $P(R_2) = \frac{r(r-1) + vr}{(r+v)(r+v-1)} = \frac{r(r+v-1)}{(r+v)(r+v-1)} = \frac{r}{r+v}$.

   </details>
