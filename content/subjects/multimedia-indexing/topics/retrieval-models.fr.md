---
id: retrieval-models
title: Requêtes et modèles de recherche
lang: fr
---

## Learn

### Types de requêtes

- **Requête par mots-clés :** une liste de termes, lue comme un ET souple. Un document renvoyé n'a pas besoin de contenir tous les termes. Dans certains systèmes, l'ordre des mots compte.
- **Requête booléenne :** des termes reliés par AND, OR, NOT. Un document est renvoyé seulement si la requête est logiquement vraie pour lui (correspondance exacte). Les utilisateurs en écrivent rarement de complexes, donc les moteurs acceptent une forme restreinte.
- **Requête d'expression (phrase) :** une suite de mots entre guillemets, par exemple "Web mining techniques and applications". Le document doit contenir l'expression exacte.
- **Requête de proximité :** une requête d'expression assouplie. Les documents où les termes de la requête sont proches les uns des autres sont mieux classés.

### Le modèle booléen

Un document est un ensemble de termes. Une requête est une expression booléenne. Le document correspond ou ne correspond pas, donc il n'y a pas de classement.

Exemple avec les documents D1 (click), D2 (click), D3 (metal), D4 (metal, click) : la requête `metal OR click` renvoie les quatre, `metal AND click` renvoie seulement D4.

Faiblesse : pas d'ordre et pas de notion d'importance des termes.

### Le modèle vectoriel

Chaque document est un vecteur de poids, un par terme de la collection. Les **axes de l'espace sont les termes** du vocabulaire. La requête est aussi un vecteur, et on compare les vecteurs.

La **fréquence du terme (TF)** dit combien de fois un terme apparaît dans un document. La **fréquence inverse de document (IDF)** dit à quel point un terme est rare dans la collection :

$$IDF(t) = \log\frac{N}{N_t}$$

N est le nombre de documents et N_t le nombre de documents qui contiennent t. Un terme trouvé dans **un seul document** est très **discriminant**, car il identifie ce document. Un terme présent dans tous les documents a un IDF de 0 et ne dit rien. Le poids est TF fois IDF.

Le DS utilisait un TF normalisé qui dépend de la longueur du document :

$$TF = \frac{freq(t,d)}{1{,}5 \cdot \frac{|d|}{avg|d|} + freq(t,d) + 0{,}5}$$

### La similarité cosinus

La similarité de deux documents A et B est le cosinus de l'angle entre leurs vecteurs de poids :

$$\cos(A,B)=\frac{\sum_j w_{jA}\,w_{jB}}{\sqrt{\sum_j w_{jA}^2}\,\sqrt{\sum_j w_{jB}^2}}$$

Les deux tableaux de poids ont la **même taille** : le nombre de termes de la collection. Le TD1 demande une fonction `COR_COS(WEIGHT_A, WEIGHT_B, size)` :

```c
float COR_COS(float A[], float B[], int size) {
    float dot = 0, sa = 0, sb = 0;
    for (int i = 0; i < size; i++) {
        sa  += A[i] * A[i];
        sb  += B[i] * B[i];
        dot += A[i] * B[i];
    }
    return dot / (sqrt(sa) * sqrt(sb));
}
```

(La correction imprimée a une coquille, `-=` pour le produit scalaire. Il faut `+=`.)

**Exemple du TD4.** On utilise seulement les fréquences des termes et on ignore les mots vides « is » et « are ». Le document a = "precision is very very high" donne precision 1, very 2, high 1. Le document b = "high precision is very very very important" donne high 1, precision 1, very 3, important 1.

Produit scalaire = 1 x 1 + 2 x 3 + 1 x 1 = 8. Norme de a = sqrt(1 + 4 + 1) = sqrt(6). Norme de b = sqrt(1 + 1 + 9 + 1) = sqrt(12). Cosinus = 8 / sqrt(72) = **0,943**. Les documents sont très similaires.

### Le calcul du DS

D1 = {efficacité, recherche, mesurée, précision, moyenne} et D2 = {modèles, recherche, efficaces, langage, vectoriel}. Chaque document a 5 termes et la longueur moyenne est 5.

- Table des fréquences : chaque terme a la fréquence 1 dans son propre document et 0 dans l'autre. « recherche » est dans les deux. Attention, « efficacité » et « efficaces » sont des termes différents sauf si on applique la racinisation.
- TF pour un terme de fréquence 1 : 1 / (1,5 x 1 + 1 + 0,5) = 1/3.
- IDF : N = 2. « recherche » est dans 2 documents donc IDF = log(2/2) = 0. Chaque autre terme est dans 1 document donc IDF = log 2 = 0,693 (logarithme népérien) ou 0,301 (logarithme en base 10).
- TF x IDF : « recherche » = 0. Chaque autre terme = 0,693 / 3 = **0,231** (logarithme népérien), ou 0,100 en base 10.

Donc le terme commun aux deux documents est inutile pour les distinguer, et les termes propres à un document sont discriminants.

### Le modèle booléen étendu

Il mélange le modèle booléen et le modèle vectoriel. Les documents sont des listes de termes pondérés et la requête est booléenne. Des distances algébriques mesurent la pertinence, donc les documents peuvent être classés. Pour une requête ET à deux termes dans le tableau du cours : deux termes forts donnent la similarité 1, un terme fort donne environ 0,29, aucun donne 0. Les valeurs correspondent à la formule

$$sim_{AND} = 1-\sqrt{\frac{(1-w_1)^2+(1-w_2)^2}{2}}$$

et la requête OU utilise $\sqrt{(w_1^2+w_2^2)/2}$ (ma lecture, à vérifier avec ton cours). Le modèle de la logique floue est l'autre extension.

### Le modèle probabiliste

Il suppose que pour une requête il existe une classe de documents pertinents et une classe de documents non pertinents. Il demande des jugements de pertinence des utilisateurs. Il estime P(pertinent | D) et P(non pertinent | D).

On utilise seulement la présence (1) ou l'absence (0) d'un terme. Si on suppose les termes indépendants, le modèle est un classifieur **bayésien naïf** binaire. Par la règle de Bayes, un document est pertinent si

$$P(D\mid REL)\,P(REL) > P(D\mid NREL)\,P(NREL)$$

Les documents sont ensuite classés selon leur probabilité de pertinence. Modéliser les dépendances entre termes demanderait un nombre exponentiel de combinaisons, donc en pratique on n'utilise que quelques paires.

## Learn (beginner)

### Les mots rares sont les indices

Dans un roman policier, tout le monde a « un manteau », mais une seule personne a « une écharpe rouge ». L'écharpe rouge, c'est l'indice. TF-IDF fonctionne comme ça : un mot est important dans un document s'il y apparaît **souvent** (TF) et **rarement ailleurs** (IDF).

Essaie ci-dessous. Choisis un mot et regarde son score changer.

<visual name="tf-idf"></visual>

### Les documents comme des flèches

Dessine chaque document comme une flèche partant de l'origine. Plus deux flèches pointent dans la même direction, plus les documents se ressemblent. Le **cosinus** mesure cet angle : 1 veut dire la même direction (très similaires), 0 veut dire à angle droit (rien en commun).

### Oui ou non contre combien

- **Booléen :** un document correspond ou non, comme un videur à la porte.
- **Vectoriel :** chaque document reçoit un score, donc on peut les trier du meilleur au pire.
- **Probabiliste :** chaque document reçoit une probabilité d'être pertinent.

### Le mini-exemple corrigé

Deux documents de 5 termes, un mot en commun. Chaque mot propre reçoit un score de 0,231 et le mot commun reçoit 0, car un mot présent partout ne peut pas distinguer les documents.

### Vérifie-toi

Qu'est-ce qu'une requête d'expression ?

<details><summary>Réponse</summary>

Une requête pour une suite exacte de mots, écrite entre guillemets.

</details>

### En une phrase

Les modèles de recherche donnent un score aux documents par rapport à une requête : le booléen dit oui ou non, le modèle vectoriel utilise TF-IDF et le cosinus, et le modèle probabiliste estime la chance de pertinence.

## Key points

- Types de requêtes : mots-clés, booléenne, expression, proximité.
- Booléen : correspondance exacte, pas de classement.
- Modèle vectoriel : les axes sont les termes. Poids = TF x IDF. Similarité = cosinus.
- IDF = log(N / N_t). Un terme présent dans un seul document est discriminant.
- Le booléen étendu mélange requêtes booléennes et vecteurs pondérés.
- Modèle probabiliste : classes pertinente et non pertinente, règle de Bayes, présence binaire des termes.

## Cards

Q: Que renvoie un modèle booléen ?
A: Les documents pour lesquels l'expression booléenne est vraie. Il n'y a pas de classement.

Q: Qu'est-ce qu'une requête d'expression ?
A: Une requête pour une suite exacte de mots, écrite entre guillemets.

Q: Qu'est-ce qu'une requête de proximité ?
A: Une requête d'expression assouplie : les documents où les termes sont proches sont mieux classés.

Q: À quoi correspondent les axes de l'espace vectoriel ?
A: Aux termes (le vocabulaire) de la collection.

Q: Formule de l'IDF ?
A: IDF(t) = log(N / N_t), N documents au total et N_t documents qui contiennent t.

Q: Un terme qui apparaît dans un seul document du corpus est-il discriminant ?
A: Oui. Il identifie ce document, et il a l'IDF le plus élevé.

Q: Qu'est-ce que la similarité cosinus de deux documents ?
A: Le produit scalaire de leurs vecteurs de poids divisé par le produit de leurs normes.

Q: Quelle est la taille des tableaux de poids WEIGHT_A et WEIGHT_B ?
A: Le nombre de termes de la collection, le même pour les deux documents.

Q: Que veut dire le poids TF-IDF ?
A: La fréquence du terme dans le document fois sa rareté dans la collection.

Q: Que combine le modèle booléen étendu ?
A: Le modèle booléen et le modèle vectoriel : des requêtes booléennes sur des termes pondérés, notées avec des distances algébriques.

Q: Que suppose le modèle probabiliste ?
A: Une classe de documents pertinents et une classe de documents non pertinents pour chaque requête.

Q: Quel modèle est le modèle probabiliste avec des termes indépendants ?
A: Un classifieur bayésien naïf binaire.

## Quiz

### Un terme qui apparaît dans un seul document d'un corpus est-il discriminant ?
- [x] Oui, il identifie ce document
- [ ] Non, il est trop rare
- [ ] Seulement pour le modèle booléen
> Les termes rares ont un IDF élevé.

### Dans le modèle vectoriel, les axes sont...
- [ ] Les documents
- [x] Les termes
- [ ] Les utilisateurs
> Chaque document est un vecteur de poids des termes.

### Quel est l'IDF d'un terme présent dans tous les documents ?
- [ ] 1
- [x] 0
- [ ] L'infini
> log(N/N) = log 1 = 0.

### Quelle requête est un ET souple de termes ?
- [x] La requête par mots-clés
- [ ] La requête booléenne
- [ ] La requête d'expression
> Les documents n'ont pas besoin de contenir tous les termes.

## Practice

1. Calcule le cosinus de a = "precision is very very high" et b = "high precision is very very very important" avec seulement les fréquences des termes et les mots vides « is » et « are ».
   <details><summary>Solution</summary>

   Vecteurs sur (precision, very, high, important) : a = (1, 2, 1, 0) et b = (1, 3, 1, 1). Produit scalaire 1 + 6 + 1 + 0 = 8. Norme de a = sqrt(6), norme de b = sqrt(12). Cosinus = 8 / sqrt(72) = 0,943.

   </details>

2. Un corpus a N = 100 documents. Le terme « web » est dans 50 d'entre eux et « arachnocentric » dans 1. Compare leurs IDF (logarithme en base 10).
   <details><summary>Solution</summary>

   IDF(web) = log(100/50) = log 2 = 0,30. IDF(arachnocentric) = log(100/1) = 2. Le terme rare est bien plus discriminant.

   </details>

3. Explique pourquoi le modèle booléen ne peut pas classer les résultats et ce qu'apporte le modèle vectoriel.
   <details><summary>Solution</summary>

   Dans le modèle booléen, un document satisfait l'expression ou non, donc tous les documents renvoyés sont à égalité. Le modèle vectoriel donne à chaque document un poids numérique et un score de similarité avec la requête, donc les documents peuvent être triés par pertinence.

   </details>
