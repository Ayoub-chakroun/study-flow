---
id: text-indexing
title: Indexation de texte et index inversé
lang: fr
---

## Learn

### Pourquoi on indexe

Sans index, un moteur de recherche devrait visiter chaque document pour chaque requête, le lire, le juger et construire la réponse. C'est impossible à l'échelle du Web, donc un **index** est indispensable.

Un index contient une interprétation de chaque document au lieu du document entier : les **termes** représentatifs et leurs **poids** (importance) dans chaque document.

### Types d'indexation

- **Manuelle :** faite par des indexeurs avec un vocabulaire contrôlé (thésaurus, ontologie). Utilisée dans les bibliothèques. Elle permet la recherche par concept et donne une terminologie standard, mais elle est coûteuse, difficile à maintenir, subjective, et les utilisateurs ne connaissent pas toujours le vocabulaire.
- **Automatique :** faite par ordinateur, à partir de statistiques (distribution des mots) et/ou du traitement automatique de la langue. Elle repose sur deux hypothèses simples : un mot qui se répète est important, et des mots qui apparaissent ensemble marquent le sujet.
- **Semi-automatique :** un mélange des deux.

Un langage libre prend les termes directement dans les documents. Un langage contrôlé utilise un lexique ou un thésaurus.

### Le processus d'indexation automatique

**Étape 1, extraction des mots (segmentation).** Un terme est une suite de caractères coupée aux espaces, à la ponctuation et aux caractères spéciaux. Cela dépend de la langue.

**Étape 2, normalisation.** Les étapes habituelles :

1. **Suppression des mots vides :** enlever les articles, prépositions et conjonctions qui ne portent pas de sujet. On utilise une liste toute prête, ou on enlève les mots dont la fréquence dans la collection dépasse un seuil. Cela réduit l'index et accélère les réponses.
2. **Racinisation** (stemming) : réduire les variantes à une seule racine. Par exemple économie, économiquement, économiste deviennent tous « économ », et retrieve, retrieving, retrieval, retrieved, retrieves deviennent tous « retriev ». Méthodes : table de correspondance, suppression des affixes (algorithme de Porter), troncature, n-grammes. L'inconvénient est qu'elle peut détruire le sens du terme d'origine.
3. **Lemmatisation.**
4. Extraction des mots composés.
5. Extraction des entités nommées.

### L'ordre des modules

Pour un indexeur avec un filtre de format, un détecteur de langue, un module de suppression des mots vides et un raciniseur, l'ordre du TD4 est :

1. le filtre de format (extraire le texte brut d'un PDF, d'un Word, ...) ;
2. le détecteur de langue (les mots vides et la racinisation dépendent de la langue) ;
3. la suppression des mots vides ;
4. le raciniseur.

### L'index inversé

Après l'indexation, chaque document est un **sac de mots**. Ces termes sont stockés dans un **fichier inverse**, qui relie chaque terme distinct à la liste des documents qui le contiennent. Il transforme « quels mots sont dans cette page ? » en « dans quelles pages se trouve ce mot ? ».

Il a deux parties :

1. le **vocabulaire** V, tous les termes distincts ;
2. pour chaque terme, une **liste de postings** (liste d'occurrences).

Un **posting** est un enregistrement (terme, document). Il contient en général l'identifiant du document, la fréquence du terme dans le document et éventuellement les positions. Le terme stocke aussi en général sa fréquence de document dans la collection. L'index ne dépend pas du modèle de recherche.

**Le construire :** extraire les termes de chaque document, trier par terme puis par document, puis regrouper par terme pour obtenir la liste des documents et le nombre de documents.

Exemple. D1 = "information retrieval systems", D2 = "retrieval of images", D3 = "images and information". Après suppression de « of » et « and » :

| Terme | Fréquence de document | Liste de postings |
| --- | --- | --- |
| images | 2 | 2, 3 |
| information | 2 | 1, 3 |
| retrieval | 2 | 1, 2 |
| systems | 1 | 1 |

La requête « information AND retrieval » fait l'intersection de {1, 3} et {1, 2}, ce qui donne {1}.

On préfère les listes chaînées aux tableaux car l'espace est alloué dynamiquement et l'insertion est facile, même si les pointeurs ajoutent un surcoût.

### Intersection de deux listes de postings

Les listes triées sont fusionnées en comparant les éléments courants. Exemple du TD4 : on fait l'intersection de la liste [4, 6, 10, 12, 14, 16, 18, 20, 22, 32, 47, 81, 120, 122, 157, 180] avec [47]. 47 est comparé à 4, 6, 10, 12, 14, 16, 18, 20, 22, 32 et enfin 47, soit **11 comparaisons**.

### L'indexation distribuée

Pour de très grandes collections, un serveur maître découpe le travail en tâches parallèles et confie chacune à une machine libre. Google a proposé le Google File System avec **MapReduce**, et l'implémentation libre est **Hadoop**. Dans MapReduce, une fonction **map** traite les données et une fonction **reduce** fusionne les résultats intermédiaires. Les tâches map tournent sur les machines qui stockent les données.

### La compression

Le dictionnaire et les postings peuvent être compressés.

- **Dictionnaire :** stocker chaque terme sur 28 octets fixes gaspille de la place (400 000 termes font environ 11,2 Mo), car le mot anglais moyen a environ 8 caractères. On stocke le dictionnaire comme une seule longue chaîne avec des pointeurs, et on garde un pointeur seulement pour un terme sur k.
- **Postings :** un docID demande environ log2(1 000 000), à peu près 20 bits pour un million de documents. Un mot fréquent comme « the » coûterait 20 millions de bits. On stocke plutôt les **écarts** entre des docID croissants. Pour computer : 33, 47, 154, 159, 202 devient 33, 14, 107, 5, 43.

**Code à octets variables (VB).** Chaque octet a 7 bits de données et un bit de continuation. Dans le cours, le dernier octet d'un nombre commence par 1 et les autres octets commencent par 0.

- 5 donne `10000101`.
- 824 donne `00000110 10111000`.
- 214577 donne `00001101 00001100 10110001`.

Les octets sont collés sans séparateur. Le décodeur s'arrête quand il voit un octet qui commence par 1.

**Code gamma.** Pour un entier G supérieur ou égal à 1 : écrire G en binaire. Le **décalage** (offset) est ce binaire sans le 1 de tête. La **longueur** est la longueur du décalage écrite en unaire (autant de 1, puis un 0). Le code est la longueur suivie du décalage.

| Nombre | Binaire | Longueur | Décalage | Code gamma |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | aucun | 0 |
| 2 | 10 | 10 | 0 | 10,0 |
| 3 | 11 | 10 | 1 | 10,1 |
| 4 | 100 | 110 | 00 | 110,00 |
| 9 | 1001 | 1110 | 001 | 1110,001 |
| 13 | 1101 | 1110 | 101 | 1110,101 |
| 24 | 11000 | 11110 | 1000 | 11110,1000 |

Gamma est très bon pour les petits nombres et auto-délimitant. Zéro ne peut pas être codé. Il est moins efficace que VB pour les très grands nombres.

## Learn (beginner)

### L'index d'un livre

À la fin d'un manuel, il y a un index : « récursivité : pages 12, 45, 78 ». Tu ne lis pas tout le livre pour trouver la récursivité. Un moteur de recherche construit la même chose pour des millions de pages. C'est l'**index inversé** : pour chaque mot, la liste des pages où il apparaît.

### Nettoyer les mots

Avant de ranger les mots, on les nettoie :

- couper le texte en mots (tokens) ;
- jeter les petits mots inutiles comme « le », « de », « et » (mots vides) ;
- ramener les mots à leur racine, pour que « retrieving » et « retrieved » aillent sur la même étagère (racinisation).

### Raccourcir les listes

La liste d'un mot très courant est longue. Au lieu d'écrire les numéros de page 33, 47, 154, 159, 202, on écrit les sauts entre eux : 33, 14, 107, 5, 43. Les petits nombres demandent moins de bits, et des codes comme VB et gamma sont faits pour les petits nombres.

### Vérifie-toi

Cite deux inconvénients de l'indexation manuelle.

<details><summary>Réponse</summary>

Elle est coûteuse et subjective (aussi difficile à maintenir, et les utilisateurs ne connaissent pas forcément le vocabulaire).

</details>

### En une phrase

L'indexation nettoie les mots de chaque document. Elle les range dans un index inversé qui associe chaque terme à ses documents, pour qu'une recherche soit une consultation rapide.

## Key points

- Index : termes représentatifs et poids, jamais le document entier.
- Processus : segmentation, mots vides, racinisation ou lemmatisation, puis index inversé.
- Index inversé = vocabulaire + listes de postings.
- Ordre dans l'indexeur : filtre de format, détecteur de langue, mots vides, raciniseur.
- Indexation distribuée : MapReduce, Hadoop.
- Compression : stocker les écarts, puis code VB ou gamma.

## Cards

Q: Que contient un index ?
A: Les termes représentatifs de chaque document et leurs poids, au lieu du document entier.

Q: Cite deux inconvénients de l'indexation manuelle.
A: Elle est coûteuse et subjective (aussi difficile à maintenir, et les utilisateurs ne connaissent pas forcément le vocabulaire).

Q: Quelles sont les deux hypothèses de l'indexation automatique ?
A: Un mot qui se répète est important, et des mots qui apparaissent ensemble marquent le sujet.

Q: Qu'est-ce qu'un mot vide ?
A: Un mot non significatif (article, préposition, conjonction) qui ne décrit pas le sujet. Les enlever réduit l'index.

Q: Qu'est-ce que la racinisation ?
A: Ramener les variantes d'un mot à une seule racine, par exemple retrieving et retrieved à retriev.

Q: Inconvénient de la racinisation ?
A: Elle peut faire perdre le sens des termes d'origine.

Q: Qu'est-ce qu'un index inversé ?
A: Une structure qui relie chaque terme distinct à la liste des documents qui le contiennent.

Q: Quelles sont les deux parties d'un index inversé ?
A: Le vocabulaire des termes distincts et une liste de postings pour chaque terme.

Q: Que contient en général un posting ?
A: L'identifiant du document, la fréquence du terme dans ce document et éventuellement les positions.

Q: Dans quel ordre l'indexeur lance-t-il le filtre de format, le détecteur de langue, la suppression des mots vides et le raciniseur ?
A: Filtre de format, détecteur de langue, suppression des mots vides, raciniseur.

Q: Qu'est-ce que MapReduce ?
A: Un modèle où une fonction map traite les données en parallèle et une fonction reduce fusionne les résultats intermédiaires. Hadoop en est l'implémentation libre.

Q: Pourquoi stocker les écarts plutôt que les docID ?
A: Les écarts sont des nombres bien plus petits, donc ils tiennent sur moins de bits.

Q: Comment le code à octets variables marque-t-il la fin d'un nombre ?
A: Le dernier octet commence par le bit 1, les octets de continuation commencent par 0.

Q: Quel est le code gamma de 13 ?
A: 1110,101.

## Quiz

### Quel est le bon ordre dans l'indexeur ?
- [ ] Raciniseur, mots vides, langue, format
- [x] Format, langue, mots vides, raciniseur
- [ ] Langue, format, raciniseur, mots vides
> Il faut d'abord le texte, puis la langue pour choisir les mots vides et la racinisation.

### Code gamma de 4 ?
- [ ] 10,0
- [x] 110,00
- [ ] 1110,001
> 4 s'écrit 100. Le décalage est 00 et la longueur est 110.

### La liste de postings de « computer » est 33, 47, 154. Ses écarts sont...
- [ ] 33, 47, 154
- [x] 33, 14, 107
- [ ] 14, 107, 154
> Chaque écart est la différence avec le docID précédent.

## Practice

1. Indexe D1 = "the cat sat", D2 = "the dog sat", D3 = "a cat ran" avec les mots vides {the, a}. Donne l'index inversé et le résultat de « cat AND sat ».
   <details><summary>Solution</summary>

   Après suppression des mots vides : D1 = cat, sat. D2 = dog, sat. D3 = cat, ran.

   Index : cat : 1, 3. dog : 2. ran : 3. sat : 1, 2. Requête : {1, 3} intersection {1, 2} = {1}.

   </details>

2. Code le nombre 13 avec le code gamma et le nombre 5 avec VB.
   <details><summary>Solution</summary>

   13 s'écrit 1101 en binaire. Le décalage est 101 et la longueur est 1110 (trois 1 pour les trois bits du décalage, puis un 0). Code gamma : 1110,101. Le VB de 5 est un seul octet avec le bit de fin à 1 : 10000101.

   </details>

3. Calcule les écarts de la liste de postings 824, 829, 215406.
   <details><summary>Solution</summary>

   Le premier écart est 824, puis 829 - 824 = 5, puis 215406 - 829 = 214577. Les grands nombres demandent plusieurs octets VB, mais le petit écart 5 tient dans un seul.

   </details>
