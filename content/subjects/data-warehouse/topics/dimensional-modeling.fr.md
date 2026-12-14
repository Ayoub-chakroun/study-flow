---
id: dimensional-modeling
title: Modélisation multidimensionnelle
lang: fr
---

## Learn

### Pourquoi pas le modèle entité-association

Le modèle E/A convient à l'OLTP. Il supprime la redondance par la normalisation, mais il est complexe, demande beaucoup de jointures, n'a pas d'historique et ne convient pas à l'analyse. Le **modèle multidimensionnel** est conçu pour analyser une grande base avec peu de jointures. Il ne normalise **pas** au maximum. Il voit le sujet analysé comme un point dans un espace à plusieurs dimensions.

Trois niveaux d'abstraction : **conceptuel** (besoins des décideurs), **logique** (mode d'analyse et de stockage), **physique** (chargement et optimisation).

### Fait et table de faits

Un **fait** est ce que l'on veut analyser, le centre d'intérêt décisionnel. Exemple : pour analyser les agences d'une société de location de voitures, le fait est *Location*. Il regroupe des **mesures** numériques : des indicateurs numériques et cumulables, avec des fonctions d'agrégation.

Trois sortes de mesures :

| Sorte | Sens | Exemple |
| --- | --- | --- |
| **Additive** | sommable selon toutes les dimensions | quantité vendue, chiffre d'affaires, bénéfice = montant de vente - coût |
| **Semi-additive** | sommable selon certaines dimensions seulement | niveau de stock, solde bancaire (non sommable dans le temps), nombre de contacts |
| **Non additive** | sommable selon aucune dimension | prix unitaire |

La **table de faits** est la table principale. Sa clé primaire est une **clé composée** des clés des tables de dimensions. Elle contient les valeurs des mesures et les clés vers les dimensions, et exprime une relation (n, m) entre les dimensions. Elle a en général beaucoup de lignes et peu de colonnes.

### Dimension et table de dimension

Une **dimension** est un axe d'analyse selon lequel on observe les mesures. Une table de dimension a une clé primaire unique (un composant de la clé de la table de faits) et des attributs, en général peu de lignes et beaucoup de colonnes. Les **attributs faibles** sont des descripteurs qui ne servent pas au regroupement, comme le nom d'une agence à côté de son code.

### Hiérarchies et granularité

Une **hiérarchie** ordonne les paramètres d'une dimension de la granularité la plus fine à la plus générale. Exemples : temps `jour < mois < année`, géographie `rue < ville < état < pays`, produit `produit < catégorie < marque`. Le niveau le plus haut s'appelle souvent **All**.

Le **grain** (granularité) est le niveau auquel une dimension est sélectionnée : jour, mois, trimestre ou année pour le temps, ou ville, région et pays pour le territoire.

### Les trois schémas

**Schéma en étoile.** Une table de faits avec les mesures et plusieurs tables de dimensions sans liens entre elles. Les tables de dimensions sont dénormalisées.

- Avantages : peu de jointures, bonnes performances, navigation facile, agrégats faciles.
- Inconvénients : redondance dans les dimensions, et toutes les dimensions ne concernent pas toutes les mesures.

**Schéma en flocon.** Une étoile dont les dimensions sont décomposées en sous-hiérarchies (normalisées). Un seul niveau de hiérarchie par table de dimension, et le niveau le plus bas est relié à la table de faits. On l'utilise quand les dimensions sont énormes (des millions de lignes, des relations un à 1000).

- Avantages : formalise la hiérarchie, maintenance plus simple, moins de redondance.
- Inconvénients : plus complexe et plus difficile à lire, navigation coûteuse avec beaucoup de jointures, chargement très coûteux.

**Schéma en constellation.** Plusieurs étoiles (plusieurs tables de faits) qui **partagent des dimensions**, par exemple les achats et les ventes qui partagent Produit et Période. Il facilite les corrélations entre sujets et permet des dimensions partagées.

### Notation de Golfarelli

Un formalisme graphique. Le fait est une boîte avec ses mesures et les dimensions y sont rattachées. Chaque hiérarchie est un chemin de paramètres qui se termine par All, et les attributs faibles sont dessinés à part.

### Exercices corrigés du cours

**Consultations.** Tables PERSONNE(idPersonne, nom, tel, adresse, sexe), MEDECIN(idMed, tel, adresse, specialite), CONSULTATION(idMed, idPersonne, idDate, prix). La table de faits est CONSULTATION. Mesures : le prix et le nombre de consultations (nb_consult). Trois dimensions : Médecin, Personne, Date. La hiérarchie de Date est `date < jour de la semaine < mois < trimestre < année < All`.

**Ventes.** CLIENT(id-client, region, ville, pays, departement), PRODUIT(id-prod, categorie, cout-unitaire, fournisseur, prix-unitaire, nom), TEMPS(id-tps, jour, mois, trimestre, annee), VENTE(id-prod, id-tps, id-client, prix-vente, cout-livraison). Fait : VENTE. Dimensions : CLIENT, PRODUIT, TEMPS. Hiérarchie de Client : `id-client < ville < departement < region < pays`. Temps : `id-tps < mois < trimestre < annee`. L'attribut nom-mois est faible.

**Data mart de vaisselle jetable.** Fait : les ventes d'articles. Dimensions : Temps (mois, trimestre, année), Lieu de distribution (enseigne, type selon la surface, code postal, ville, département, région) et Type d'article. Mesures : la quantité et le chiffre d'affaires.

<figure class="fig">
<svg viewBox="0 0 340 315" role="img" aria-label="Schéma en étoile : le fait Ventes et ses trois dimensions">
<path class="f-line" d="M86,61 L120,121 M254,77 L220,121 M170,194 V238"/>
<rect class="f-a" x="6" y="4" width="160" height="57" rx="6"/>
<text class="f-b" x="86" y="28.0">Article</text>
<text class="f-xs f-ink" x="86" y="48.0">type_article</text>
<rect class="f-a" x="174" y="4" width="160" height="73" rx="6"/>
<text class="f-b" x="254" y="28.0">Temps</text>
<text class="f-xs f-ink" x="254" y="48.0">mois, trimestre,</text>
<text class="f-xs f-ink" x="254" y="64.0">annee</text>
<rect class="f-g" x="20" y="121" width="300" height="73" rx="6"/>
<text class="f-b" x="170" y="145.0">Fait Ventes</text>
<text class="f-xs f-ink" x="170" y="165.0">id_article, id_temps, id_lieu,</text>
<text class="f-xs f-ink" x="170" y="181.0">quantite, chiffre_affaire</text>
<rect class="f-a" x="20" y="238" width="300" height="73" rx="6"/>
<text class="f-b" x="170" y="262.0">Lieu</text>
<text class="f-xs f-ink" x="170" y="282.0">enseigne, type, code_postal, ville,</text>
<text class="f-xs f-ink" x="170" y="298.0">departement, region</text>
</svg>
</figure>

**Salaires.** Table de faits Employé, un seul fait : le salaire. Trois dimensions : Âge (par année ou par décennie), Formation (niveau atteint ou dernier diplôme) et Lieu (ville < département < région < pays). Le meilleur schéma est un flocon, car chaque dimension a des hiérarchies explicites.

**Restauration rapide.** Faits : la quantité et le bénéfice par jour, restaurant et aliment. Hiérarchie du temps jour < semaine < mois < année. Les restaurants se regroupent par ville puis par pays. Dans un flocon, les hiérarchies du temps et du lieu deviennent des tables séparées. Pour compter aussi le nombre de commandes par jour et par restaurant, on ajoute une deuxième table de faits, ce qui donne une constellation qui partage Temps et Restaurant.

**Magasin de chaussures (Chausseria).** Le nombre de paires vendues par MOIS, ANNÉE, MAGASIN et MODÈLE. Comme mois et année forment une hiérarchie, le modèle obtenu est un **flocon**. Ajouter Genre, Pointure et Couleur crée de nouvelles dimensions.

## Learn (beginner)

### Le cube des ventes

Imagine un Rubik's cube. Un côté est Produit, un autre Temps et un autre Magasin. Chaque petit carré contient un nombre : les ventes de ce produit, ce mois-là, dans ce magasin. Les nombres sont les **mesures** et les côtés sont les **dimensions**. Le cube, c'est la **table de faits**.

### Quels nombres peut-on additionner ?

- Quantité vendue : on additionne sur les jours, les magasins, les produits. Pas de problème. (additive)
- Solde bancaire : additionner sur les comptes, ça va, mais additionner lundi et mardi n'a aucun sens. (semi-additive)
- Prix unitaire : additionner des prix n'a aucun sens. (non additive)

### Étoile, flocon, constellation

- **Étoile :** un fait au milieu et chaque dimension comme une table plate autour.
- **Flocon :** la même chose, mais les dimensions se divisent encore, comme des branches. Plus propre mais plus de jointures.
- **Constellation :** plusieurs étoiles qui partagent certains bras.

### Hiérarchie

Les niveaux de zoom d'une carte : rue, ville, région, pays. Le roll-up dézoome et le drill-down zoome.

### Vérifie-toi

Qu'est-ce qu'une mesure ?

<details><summary>Réponse</summary>

Un indicateur d'analyse numérique et cumulable, avec des fonctions d'agrégation.

</details>

### En une phrase

La modélisation multidimensionnelle place les mesures numériques dans une table de faits et les décrit avec des tables de dimensions organisées en hiérarchies, en étoile, en flocon ou en constellation.

## Key points

- Table de faits : clé composée et mesures. Tables de dimensions : clé, attributs et hiérarchies.
- Mesures : additives, semi-additives, non additives.
- Étoile : dimensions dénormalisées, peu de jointures. Flocon : dimensions normalisées, plus de jointures. Constellation : dimensions partagées.
- Hiérarchie : de la plus fine à la plus générale, se termine par All.
- Les attributs faibles décrivent mais ne regroupent pas.

## Cards

Q: Qu'est-ce qu'un fait ?
A: Le sujet de l'analyse, le centre d'intérêt décisionnel, avec des mesures numériques.

Q: Qu'est-ce qu'une mesure ?
A: Un indicateur d'analyse numérique et cumulable, avec des fonctions d'agrégation.

Q: Mesures additives, semi-additives et non additives ?
A: Additive se somme selon toutes les dimensions, semi-additive selon certaines seulement (niveaux de stock), non additive selon aucune (prix unitaire).

Q: Quelle est la clé primaire d'une table de faits ?
A: Une clé composée des clés primaires des tables de dimensions.

Q: À quoi ressemble en général une table de dimension ?
A: Une clé unique et beaucoup d'attributs, avec peu de lignes.

Q: Qu'est-ce qu'un attribut faible ?
A: Un descripteur qui ne sert pas au regroupement, comme le nom d'une agence à côté de son code.

Q: Qu'est-ce qu'une hiérarchie dans une dimension ?
A: Un ordre des paramètres de la granularité la plus fine à la plus générale, par exemple jour < mois < année.

Q: Qu'est-ce que la granularité ?
A: Le niveau auquel une dimension est sélectionnée, comme le jour ou le mois.

Q: Avantages du schéma en étoile ?
A: Peu de jointures, bonnes performances, navigation facile, agrégats faciles.

Q: Inconvénients du schéma en étoile ?
A: La redondance dans les dimensions.

Q: Quand utilise-t-on un flocon ?
A: Quand les dimensions sont très grandes, pour les normaliser en sous-hiérarchies.

Q: Inconvénients du flocon ?
A: Plus de jointures, lecture plus difficile, chargement et navigation coûteux.

Q: Qu'est-ce qu'un schéma en constellation ?
A: Plusieurs tables de faits qui partagent des dimensions.

Q: Quelle est la différence entre la modélisation E/A et multidimensionnelle ?
A: L'E/A normalise pour les transactions et a beaucoup de jointures. Le modèle multidimensionnel dénormalise pour l'analyse et a peu de jointures.

## Quiz

### Le prix unitaire est...
- [ ] Additif
- [ ] Semi-additif
- [x] Non additif
> Additionner des prix selon n'importe quelle dimension donne un nombre sans sens.

### Quel schéma a des dimensions normalisées en sous-hiérarchies ?
- [ ] Étoile
- [x] Flocon
- [ ] Constellation
> Il échange plus de jointures contre moins de redondance.

### Le niveau de stock dans le temps est...
- [ ] Additif
- [x] Semi-additif
- [ ] Non additif
> On peut additionner les stocks sur les entrepôts mais pas sur les jours.

## Practice

1. Tables CLIENT(id-client, region, ville, pays, departement), PRODUIT(id-prod, categorie, cout-unitaire, fournisseur, prix-unitaire, nom), TEMPS(id-tps, jour, mois, trimestre, annee), VENTE(id-prod, id-tps, id-client, prix-vente, cout-livraison). Donne le fait, les dimensions, et la hiérarchie de Client et de Temps.
   <details><summary>Solution</summary>

   Fait : VENTE, avec les mesures prix-vente et cout-livraison. Dimensions : CLIENT, PRODUIT et TEMPS. Hiérarchie de Client : id-client < ville < departement < region < pays. Hiérarchie de Temps : jour < mois < trimestre < annee.

   </details>

2. Une chaîne de restauration rapide analyse la quantité et le bénéfice par jour, restaurant et aliment. Conçois un schéma en étoile et dis comment compter aussi les commandes par jour et par restaurant.
   <details><summary>Solution</summary>

   Table de faits VENTES(id_jour, id_restaurant, id_aliment, quantite, benefice). Dimensions : JOUR (jour, semaine, mois, annee), RESTAURANT (nom, ville, pays) et ALIMENT. Pour compter les commandes, on ajoute une deuxième table de faits COMMANDES(id_jour, id_restaurant, nb_commandes) qui partage JOUR et RESTAURANT. Le résultat est une constellation.

   </details>

3. Pourquoi le modèle du magasin de chaussures, avec « mois et année comme une hiérarchie », est-il un flocon ?
   <details><summary>Solution</summary>

   Parce que la dimension temps est découpée en tables liées (MOIS vers ANNEE) pour montrer la hiérarchie explicitement, au lieu d'une seule table de dimension plate. Découper une dimension en tables de hiérarchie, c'est ce qui fait un flocon.

   </details>
