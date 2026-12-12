---
id: data-exploration-pandas
title: Explorer et nettoyer des données avec pandas
lang: fr
---

## Learn

### Pourquoi explorer d'abord

Les données d'un entrepôt ne sont utiles que si elles sont **comprises et fiables**. L'exploration montre la structure et la qualité des données, trouve les valeurs manquantes ou anormales, et révèle les tendances et les corrélations, avant toute modélisation.

Types de variables : **numériques** (discrètes ou continues, comme le chiffre d'affaires), **catégorielles** (nominales ou ordinales, comme la région), et **temporelles** (dates).

### Premier coup d'œil avec pandas

```python
import pandas as pd
data = pd.read_csv("ventes.csv")

data.head()                  # premières lignes
data.info()                  # lignes, colonnes, types, nombre de non-nuls
data.describe()              # effectif, moyenne, écart-type, min, quartiles, max
data.isnull().sum()          # valeurs manquantes par colonne
data.isnull().mean() * 100   # pourcentage de valeurs manquantes
```

### Le nettoyage

Le nettoyage ne comprend **pas** l'analyse de sentiments. Il traite :

| Problème | Commandes |
| --- | --- |
| Doublons | `df.duplicated().sum()`, `df.drop_duplicates()` |
| Valeurs manquantes, supprimer | `df.dropna()` (toutes les lignes avec une valeur manquante) |
| Valeurs manquantes, remplir | `df.fillna(0)`, `df['x'].fillna(df['x'].median())`, `df['x'].ffill()` |
| Valeurs aberrantes | détecter avec une boîte à moustaches ou la règle de l'IQR, puis garder, corriger ou supprimer |
| Types | `df['date'] = pd.to_datetime(df['date'])` |

`ffill` remplit une valeur manquante avec la **dernière valeur connue** au-dessus. Dans les anciennes versions de pandas, on écrivait `df.fillna(method='ffill')`, comme à l'examen. Les versions récentes ont supprimé cette forme, donc utilise `df.ffill()`.

### Les valeurs aberrantes

Une **valeur aberrante** est une valeur éloignée de la plupart des données. Elle peut fausser les moyennes et les modèles, mais elle peut aussi être un cas réel et important (fraude, gros client). Il ne faut pas la supprimer automatiquement.

**Règle de l'IQR.** Soient Q1 et Q3 les quartiles à 25 % et 75 % et IQR = Q3 - Q1 (écart interquartile). Une valeur est suspecte si elle est au-dessus de **Q3 + 1,5 × IQR** ou en dessous de **Q1 - 1,5 × IQR**. C'est ce que montrent les moustaches d'une boîte à moustaches.

### Un petit exemple détaillé

Table des ventes avec 7 lignes (dont un doublon) :

| Region | Montant | Quantite |
| --- | --- | --- |
| Nord | 120 | 3 |
| Sud | 80 | 2 |
| Nord | (manquant) | 2 |
| Est | 95 | (manquant) |
| Sud | 80 | 2 |
| Nord | 5000 | 1 |
| Sud | 80 | 2 |

- `isnull().sum()` donne 1 manquant dans Montant et 1 dans Quantite. Chacun représente 14,3 % des lignes.
- `duplicated().sum()` vaut 2 (les lignes « Sud 80 2 » apparaissent 3 fois), donc `drop_duplicates()` laisse 5 lignes.
- `dropna()` sur les 7 lignes supprime 2 lignes et en garde 5.
- Les 6 valeurs connues de Montant sont 120, 80, 95, 80, 5000, 80. Q1 = 80 et Q3 = 113,75, donc IQR = 33,75 et la limite haute est 113,75 + 50,6 = **164,4**. La valeur **5000 est aberrante**. La moyenne vaut 909,2, ce qui résume mal les données, alors que la médiane 87,5 est robuste.
- `groupby('Region')['Montant'].sum()` donne Est 95, Nord 5120, Sud 240.

### La visualisation

```python
import matplotlib.pyplot as plt
import seaborn as sns

plt.hist(data['MontantVente'], bins=10)            # distribution
data['Region'].value_counts().plot(kind='bar')     # comparer des catégories
plt.boxplot(data['MontantVente'])                  # valeurs aberrantes
sns.scatterplot(x='MontantVente', y='Quantite', data=data)   # relation
sns.heatmap(data.corr(numeric_only=True), annot=True)         # corrélations
plt.show()
```

| Graphique | Usage |
| --- | --- |
| Histogramme | Distribution d'une variable numérique |
| Diagramme en barres | Comparer des catégories |
| Diagramme circulaire | Parts d'un tout |
| Boîte à moustaches | Valeurs aberrantes et dispersion |
| Nuage de points | Relation entre deux variables numériques |
| Carte de chaleur | Corrélations entre beaucoup de variables |

L'analyse peut être **univariée** (une variable), **bivariée** (deux) ou **multivariée** (plusieurs). Bonnes pratiques : choisir le bon graphique, ajouter des titres et des étiquettes, éviter la surcharge, mettre en valeur l'essentiel.

## Learn (beginner)

### Ranger un bureau en désordre

Avant de réviser, tu ranges ton bureau. Tu jettes les copies de la même feuille (doublons). Tu complètes les trous que tu peux deviner (valeurs manquantes). Tu regardes les choses bizarres (valeurs aberrantes). Seulement après, tu peux travailler.

### Le milieu robuste

Six amis ont comme argent de poche 80, 80, 80, 95, 120 et 5000 dinars. La **moyenne** a l'air riche (909) à cause d'un seul ami. La **médiane** (87,5) dit ce qu'a un ami typique. Les valeurs aberrantes trompent la moyenne, pas la médiane.

### Quel graphique ?

- Comment les valeurs sont-elles réparties ? Histogramme.
- Quel groupe est le plus grand ? Diagramme en barres.
- Y a-t-il des valeurs étranges ? Boîte à moustaches.
- Deux choses varient-elles ensemble ? Nuage de points.

### Vérifie-toi

Que fait `df.dropna()` ?

<details><summary>Réponse</summary>

Elle supprime toutes les lignes qui contiennent des valeurs manquantes.

</details>

### En une phrase

Regarde les données, compte ce qui manque, supprime les doublons, vérifie les valeurs étranges, et choisis un graphique adapté à la question.

## Key points

- Explorer avec `head`, `info`, `describe`, `isnull().sum()`.
- Nettoyer les doublons (`drop_duplicates`), les valeurs manquantes (`dropna`, `fillna`, `ffill`) et les valeurs aberrantes.
- Règle des valeurs aberrantes : au-delà de Q3 + 1,5 IQR ou en dessous de Q1 - 1,5 IQR.
- La moyenne est sensible aux valeurs aberrantes, la médiane non.
- Graphiques : histogramme (distribution), barres (catégories), boîte à moustaches (valeurs aberrantes), nuage de points (relation), carte de chaleur (corrélation).

## Cards

Q: Que fait `df.drop_duplicates()` ?
A: Elle renvoie le DataFrame sans les lignes en double.

Q: Que fait `df.dropna()` ?
A: Elle supprime toutes les lignes qui contiennent des valeurs manquantes.

Q: Que fait `ffill` ?
A: Elle remplit les valeurs manquantes avec la dernière valeur connue au-dessus.

Q: Comment voir le pourcentage de valeurs manquantes par colonne ?
A: `df.isnull().mean() * 100`.

Q: Quelle commande donne l'effectif, la moyenne, l'écart-type, le min, les quartiles et le max ?
A: `df.describe()`.

Q: Quel graphique montre les valeurs aberrantes ?
A: La boîte à moustaches (boxplot).

Q: Quelle commande trace l'histogramme de la colonne revenu ?
A: `plt.hist(data['revenu'])`.

Q: Quelle est la règle de l'IQR pour les valeurs aberrantes ?
A: Une valeur est aberrante si elle est au-dessus de Q3 + 1,5 × IQR ou en dessous de Q1 - 1,5 × IQR, avec IQR = Q3 - Q1.

Q: Pourquoi la médiane est-elle meilleure que la moyenne en présence de valeurs aberrantes ?
A: Une valeur extrême déplace beaucoup la moyenne mais à peine la médiane.

Q: Que montre une carte de chaleur de `df.corr()` ?
A: La corrélation entre chaque paire de variables numériques.

## Quiz

### Quelle commande supprime les doublons d'un DataFrame ?
- [ ] df.remove_duplicates()
- [ ] df.drop_double()
- [x] df.drop_duplicates()
- [ ] df.clean()
> C'est le nom dans pandas.

### Quelle commande supprime toutes les lignes avec des valeurs manquantes ?
- [ ] df.remove_null()
- [ ] df.drop_missing()
- [x] df.dropna()
- [ ] df.clear()
> dropna.

### Que fait la méthode de remplissage ffill ?
- [ ] Elle remplit avec des zéros
- [x] Elle remplit avec la dernière valeur connue
- [ ] Elle supprime les lignes
> Remplissage vers l'avant (forward fill).

### Lequel ne fait pas partie du nettoyage des données ?
- [x] L'analyse de sentiments
- [ ] Le traitement des valeurs manquantes
- [ ] La suppression des doublons
- [ ] Le traitement des valeurs aberrantes
> L'analyse de sentiments est une analyse, pas du nettoyage.

### Quel graphique pour la distribution d'une variable numérique ?
- [ ] Diagramme circulaire
- [x] Histogramme
- [ ] Carte de chaleur
> Un histogramme montre comment les valeurs sont réparties.

## Practice

1. Écris le code pandas pour charger `ventes.csv`, supprimer les doublons, remplir les montants manquants avec la médiane, et afficher le montant total par région en diagramme en barres.
   <details><summary>Solution</summary>

   ```python
   import pandas as pd
   import matplotlib.pyplot as plt
   data = pd.read_csv("ventes.csv").drop_duplicates()
   data['Montant'] = data['Montant'].fillna(data['Montant'].median())
   data.groupby('Region')['Montant'].sum().plot(kind='bar')
   plt.title("Total par région")
   plt.show()
   ```

   </details>

2. Les valeurs sont 10, 12, 11, 13, 12, 60. 60 est-il une valeur aberrante selon la règle de l'IQR ?
   <details><summary>Solution</summary>

   Triées : 10, 11, 12, 12, 13, 60. Q1 = 11,25 et Q3 = 12,75 (pandas, interpolation linéaire), donc IQR = 1,5 et la limite haute est 12,75 + 2,25 = 15. 60 est au-dessus de 15, donc c'est une valeur aberrante.

   </details>
