---
id: relational-model
title: Le modèle relationnel et les contraintes d'intégrité
lang: fr
---

## Learn

Le modèle relationnel stocke les données dans des **relations**, c'est-à-dire des tables. Edgar Codd l'a proposé en 1970. Oracle, MySQL, PostgreSQL et SQL Server reposent tous sur lui.

| Terme | Signification | Exemple |
| --- | --- | --- |
| Relation | Une table | PRODUIT |
| Attribut | Une colonne | COULEUR |
| Tuple (n-uplet) | Une ligne, un enregistrement | (12, Chaise, Rouge) |
| Domaine | Les valeurs permises d'une colonne | {rouge, bleu, gris} |
| Degré | Le nombre de colonnes | 3 |

Un **schéma de relation** donne le nom de la relation et la liste de ses attributs, comme `PRODUIT(NumProd, DesProd, Couleur)`.

### Les clés

Une **clé primaire** est un attribut, ou plusieurs, dont les valeurs identifient chaque ligne de façon unique. Deux lignes n'ont jamais la même clé.

Une **clé étrangère** est un attribut qui contient la clé primaire d'une autre table. Elle relie les deux tables. On la marque avec `#`.

```
MAGASIN(NumMag, Adresse, Tel)
PRODUIT(NumProd, DesProd, Couleur, #NumMag)
```

Ici, `NumMag` dans PRODUIT est une clé étrangère. Chaque produit doit pointer vers un magasin qui existe vraiment.

```mermaid
flowchart LR
  P["PRODUIT<br/>NumProd, DesProd, #NumMag"] -- "NumMag pointe vers" --> S["MAGASIN<br/>NumMag, Adresse"]
```

<p class="caption">La flèche, c'est la clé étrangère. L'adresse est stockée une seule fois, dans MAGASIN.</p>

### Les contraintes d'intégrité

Une **contrainte d'intégrité** est une règle que le SGBD vérifie à chaque modification, pour que les données restent valides.

| Type | Ce qu'elle vérifie | Exemple |
| --- | --- | --- |
| Unicité de clé | Chaque ligne a sa propre clé | PRIMARY KEY |
| Individuelle | Une seule colonne | CHECK (salaire BETWEEN 200 AND 10000) |
| Intra-relationnelle | Plusieurs colonnes de la même table | stock au moins égal au seuil |
| Inter-relationnelle | Des colonnes de tables différentes | FOREIGN KEY |
| Dynamique | Un passage entre ancienne et nouvelle valeur | nouveau salaire au moins égal à l'ancien |

<details><summary>Vérifie-toi : quel est le degré de PRODUIT(NumProd, DesProd, Couleur, Poids) ?</summary>

4, car elle a quatre colonnes.

</details>

### Erreurs fréquentes

- Confondre le degré (nombre de colonnes) avec le nombre de lignes.
- Oublier qu'une clé étrangère doit correspondre à une valeur de clé primaire existante, ou être vide.

## Learn (beginner)

### Une table est une relation

Ouvre un tableur. Une table a des colonnes avec des noms et des lignes avec des données. Dans le vocabulaire des bases de données, la table entière est une **relation**.

| NumProd | DesProd | Couleur |
| --- | --- | --- |
| 1 | Chaise | Rouge |
| 2 | Table | Bleu |
| 3 | Lampe | Rouge |

Chaque colonne est un **attribut**. Chaque ligne est un **tuple**. Le nombre de colonnes est le **degré**. Cette table est de degré 3.

Un **domaine** est l'ensemble des valeurs qu'une colonne peut contenir. Pour Couleur, ce pourrait être {Rouge, Bleu, Gris}. Pour un nom, c'est n'importe quel texte court.

### Écrire un schéma

Pour décrire une table sans données, on écrit son nom et ses colonnes : `PRODUIT(NumProd, DesProd, Couleur)`. C'est le **schéma**. Dans les sujets d'examen, la clé primaire est généralement soulignée.

### La clé primaire

Comment distinguer deux étudiants qui s'appellent Ali ? On donne un numéro à chaque étudiant. Ce numéro est la **clé primaire**.

Une clé primaire a deux règles. Toutes les valeurs sont différentes, et aucune valeur n'est vide. Une clé peut utiliser deux colonnes ensemble. C'est alors le couple qui doit être unique.

### La clé étrangère

Ajoutons maintenant une deuxième table, MAGASIN. Chaque produit se trouve dans un magasin.

```
MAGASIN(NumMag, Adresse, Tel)
PRODUIT(NumProd, DesProd, Couleur, #NumMag)
```

Au lieu de recopier l'adresse du magasin dans chaque produit, on ne stocke que son numéro. Ce numéro est une **clé étrangère**. Il pointe vers la clé primaire de MAGASIN.

```mermaid
flowchart LR
  P["PRODUIT<br/>NumProd, DesProd, #NumMag"] -- "NumMag pointe vers" --> S["MAGASIN<br/>NumMag, Adresse"]
```

<p class="caption">La flèche montre le lien. L'adresse est stockée une seule fois, dans MAGASIN.</p>

Si tu écris un produit avec NumMag = 99 alors qu'aucun magasin 99 n'existe, le SGBD le refuse. C'est la clé étrangère qui te protège.

<details><summary>Vérifie-toi : dans le schéma ci-dessus, quelle colonne est la clé étrangère ?</summary>

NumMag dans PRODUIT, marquée avec #. Elle pointe vers NumMag, la clé primaire de MAGASIN.

</details>

### Les contraintes d'intégrité

Une **contrainte d'intégrité** est une règle écrite une seule fois. Le SGBD la vérifie ensuite à chaque insertion et à chaque mise à jour, pour que les mauvaises données ne puissent pas entrer.

Certaines règles portent sur une colonne, comme « salaire entre 200 et 10000 ». D'autres comparent des colonnes d'une même table. D'autres relient deux tables, comme une clé étrangère. Un dernier type compare l'ancienne et la nouvelle valeur pendant une modification.

### Erreurs des étudiants

- Confondre le degré (colonnes) et le nombre de lignes.
- Croire qu'une clé étrangère peut contenir n'importe quel nombre. Elle doit correspondre à une clé existante.
- Dire que deux lignes peuvent avoir la même clé primaire.

### En une phrase

Une table est une relation, ses lignes sont des tuples, une clé primaire identifie chaque ligne, et une clé étrangère pointe vers la clé primaire d'une autre table.

## Key points

- Une relation est une table, un attribut est une colonne et un tuple est une ligne.
- Le degré d'une relation est son nombre de colonnes.
- Une clé primaire identifie chaque ligne de façon unique.
- Une clé étrangère est un attribut qui fait référence à la clé primaire d'une autre table.
- Les contraintes d'intégrité sont des règles imposées par le SGBD : clé, individuelle, intra-relationnelle, inter-relationnelle et dynamique.

## Cards

Q: Relation, attribut et tuple ?
A: Une table, une colonne et une ligne.

Q: Degré d'une relation ?
A: Le nombre de colonnes.

Q: Clé primaire ?
A: Un ou plusieurs attributs dont les valeurs identifient chaque ligne de façon unique.

Q: Clé étrangère ?
A: Un attribut qui fait référence à la clé primaire d'une autre table.

Q: Contrainte d'intégrité ?
A: Une règle que le SGBD vérifie à chaque modification pour garder les données valides.

Q: Quel type de contrainte porte sur des colonnes de tables différentes ?
A: Inter-relationnelle, comme FOREIGN KEY.

Q: Quel type de contrainte compare l'ancienne et la nouvelle valeur ?
A: La contrainte dynamique, en général réalisée avec un trigger (déclencheur).

domaine :: l'ensemble des valeurs permises pour une colonne

## Quiz

### Quel est le degré de ETUDIANT(NumEt, Nom, DateNais, Adr) ?
- [ ] 1
- [x] 4
- [ ] Le nombre d'étudiants
> Le degré est le nombre de colonnes.

### Dans PRODUIT(NumProd, DesProd, #NumMag), qu'est-ce que #NumMag ?
- [ ] Une clé primaire
- [x] Une clé étrangère
- [ ] Un domaine
> Le # marque un attribut qui pointe vers la clé primaire d'une autre table.

### Laquelle est une contrainte inter-relationnelle ?
- [ ] salaire BETWEEN 200 AND 10000
- [x] une clé étrangère entre deux tables
- [ ] une clé primaire sur une colonne
> Inter-relationnelle signifie que la règle relie des tables différentes.

## Practice

1. Écris le schéma d'une table CLIENT (numéro, nom, ville) et d'une table COMMANDE (numéro, date) où chaque commande appartient à un client. Indique les clés.
   <details><summary>Solution</summary>

   ```
   CLIENT(NumClient, Nom, Ville)
   COMMANDE(NumCommande, DateCommande, #NumClient)
   ```

   NumClient et NumCommande sont les clés primaires. NumClient dans COMMANDE est la clé étrangère.

   </details>
