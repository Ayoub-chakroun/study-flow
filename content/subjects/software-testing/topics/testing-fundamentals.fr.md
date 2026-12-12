---
id: testing-fundamentals
title: Fondamentaux du test et les 7 principes
lang: fr
---

## Learn

### Ce qu'est le test

Le test logiciel évalue la qualité d'un élément logiciel, appelé **objet de test**, et aide à trouver les défauts avant les utilisateurs. C'est plus qu'exécuter le programme.

- Le **test dynamique** exécute le logiciel et vérifie les résultats.
- Le **test statique** ne l'exécute pas. Il couvre les revues et l'analyse statique.
- La **vérification** demande : le système respecte-t-il sa spécification ?
- La **validation** demande : répond-il à ce dont les utilisateurs et les parties prenantes ont vraiment besoin ?

Le test demande aussi de la planification, de l'estimation, du suivi et du contrôle.

### Objectifs du test

- Évaluer les produits d'activités (exigences, user stories, code).
- Provoquer des défaillances et trouver des défauts, et atteindre la couverture demandée.
- Réduire le risque d'une qualité insuffisante et éclairer les décisions des parties prenantes.
- Donner confiance et vérifier la conformité contractuelle, légale et réglementaire.

Les objectifs changent avec le contexte : niveau de test, risque, cycle de vie et pression métier.

### Test, débogage et qualité

Le **test** montre des défaillances. Le **débogage** trouve la cause d'une défaillance, l'analyse et la supprime. Pour un test dynamique, les étapes du débogage sont : reproduire la défaillance, diagnostiquer la cause racine, corriger la cause. Pour un test statique, le testeur trouve directement le défaut, donc il n'y a rien à reproduire.

- L'**assurance qualité (AQ)** définit les processus et les normes qui doivent mener à des produits de qualité.
- Le **contrôle qualité (CQ)** applique ces processus pour rejeter les produits en dessous du niveau demandé.
- La **gestion de la qualité** est le concept plus large qui contient les deux.

Le test est une forme de contrôle qualité.

### Erreur, défaut, défaillance

1. Une personne commet une **erreur** (une méprise).
2. L'erreur introduit un **défaut** (faute, bogue) dans le code ou dans un autre produit d'activité.
3. Si le défaut est exécuté, il peut causer une **défaillance** : un comportement différent de celui attendu.

Tous les défauts ne causent pas une défaillance. Certains demandent des entrées très précises.

```python
average = total / count    # défaut : rien ne vérifie count == 0
```

Tant que count ne vaut jamais 0, il n'y a pas de défaillance. Avec count = 0 le programme plante : c'est la défaillance. Les défaillances peuvent aussi venir de l'environnement (radiations, champs magnétiques, poussière, logiciels malveillants).

Raisons fréquentes des erreurs : la pression du temps, la faillibilité humaine, le manque d'expérience, une mauvaise communication, des exigences ambiguës, un code ou une architecture complexes, des interfaces mal comprises et les nouvelles technologies.

### Cause racine et effet

La **cause racine** est la première action ou condition qui a mené au défaut. L'**effet** est ce que voient les utilisateurs, comme des réclamations. Analyser les causes racines aide à éviter des défauts similaires.

**Exemple.** Des intérêts erronés sont versés à cause d'une seule ligne fausse. La ligne a été écrite pour une user story ambiguë. Le Product Owner avait mal compris le calcul des intérêts.

| Élément | Dans l'exemple |
| --- | --- |
| Cause racine | Le Product Owner manquait de connaissances |
| Erreur | Écrire une user story ambiguë |
| Défaut | Le calcul faux dans le code |
| Défaillance | Des versements d'intérêts incorrects |
| Effet | Des réclamations de clients |

### Les 7 principes du test

1. **Le test montre la présence de défauts, pas leur absence.** Même si aucun défaut n'est trouvé, la correction n'est pas prouvée.
2. **Le test exhaustif est impossible.** On utilise l'analyse des risques, des techniques et des priorités. Un mot de passe de 3 caractères sur 256 symboles a déjà 256^3 = 16 777 216 combinaisons.
3. **Tester tôt fait gagner du temps et de l'argent.** Plus un défaut est trouvé tard, plus il coûte cher à corriger (courbe de Boehm).
4. **Les défauts se regroupent.** Environ 80 % des problèmes se trouvent dans environ 20 % des modules (Pareto). Il ne faut pas pour autant tester seulement ces modules.
5. **Les tests s'usent (le paradoxe du pesticide).** Les mêmes tests ne trouvent plus de nouveaux défauts, donc il faut modifier et ajouter des tests. Répéter des tests reste utile pour les tests de régression automatisés.
6. **Le test dépend du contexte.** Une boutique avec paiement par carte a besoin de tests de sécurité. Un site d'information n'a pas besoin des mêmes.
7. **L'illusion de l'absence de défauts.** Corriger beaucoup de défauts ne garantit pas un système réussi. Il doit aussi répondre aux besoins des utilisateurs.

### L'oracle

Un test a besoin d'un **oracle** : un moyen de décider si la sortie observée est correcte. Il compare le résultat observé au résultat attendu. Quand aucun résultat attendu n'est connu, une seconde implémentation de confiance peut servir d'oracle. Les deux tournent sur les mêmes données et on compare leurs sorties.

### Rôles et état d'esprit

- Le **responsable des tests** (test manager) porte le processus de test et l'équipe : planification, suivi, contrôle et clôture.
- Le **testeur** porte le côté technique : analyse, conception, implémentation et exécution des tests.

Les testeurs ont besoin de curiosité, d'attention aux détails, d'un « pessimisme professionnel », d'une bonne communication et de connaissances du domaine. Les développeurs souffrent du **biais de confirmation** : ils s'attendent à ce que leur code soit juste. Les défauts doivent donc être signalés de façon neutre, factuelle et constructive, en partant de l'objectif commun de qualité.

L'**indépendance du test** a des niveaux : l'auteur teste (aucune), un collègue de l'équipe, des testeurs d'une autre équipe, ou une organisation externe (très élevée). Plus d'indépendance trouve des défauts différents, mais peut isoler les testeurs et réduire le sentiment de responsabilité des développeurs envers la qualité.

## Learn (beginner)

### Une analogie avec une recette

Tu fais un gâteau à partir d'une recette.

- Tu lis « 1 cuillère à café » comme « 1 cuillère à soupe » : c'est l'**erreur**, une méprise humaine.
- La mauvaise quantité écrite dans tes notes est le **défaut**.
- Un gâteau salé sur la table est la **défaillance**.
- La cause racine pourrait être que tu étais pressé.

Si tu ne fais que des gâteaux avec du sucre, une erreur sur le sel ne se voit jamais. C'est pour ça qu'un défaut ne donne pas toujours une défaillance.

### Pourquoi on ne peut pas tout tester

Prends un cadenas à 3 chiffres. Il y a 1 000 codes, donc tous les essayer est possible. Pour un cadenas à 20 chiffres, il y a 10^20 codes, et tu ne finirais jamais. Un logiciel a bien plus d'entrées possibles que n'importe quel cadenas. Alors on choisit les tests avec soin.

### Les tests s'usent

Imagine un tamis qui retient les cailloux de plus de 1 cm. Après avoir passé le même sable dix fois, il ne retient plus rien de nouveau. Pour attraper des cailloux plus petits, il faut un tamis plus fin. De nouveaux défauts demandent de nouveaux tests.

### Ne blâme pas le messager

Si tu dis à un ami « ta rédaction est mauvaise », il se fâche. Si tu dis « j'ai trouvé deux phrases que je n'ai pas comprises, on peut les corriger ensemble ? », il écoute. Les rapports de défauts doivent ressembler à la deuxième phrase.

### Vérifie-toi

Qu'est-ce que le débogage ?

<details><summary>Réponse</summary>

Trouver, analyser et supprimer la cause d'une défaillance. Ce n'est pas du test.

</details>

### En une phrase

Le test trouve des défaillances qui viennent de défauts qui viennent d'erreurs humaines, et il ne peut jamais prouver que rien n'est faux.

## Key points

- Chaîne : erreur (humaine) mène au défaut (dans le produit) mène à la défaillance (comportement visible).
- Le test montre des défaillances. Le débogage trouve et supprime la cause.
- L'AQ concerne les processus, le CQ la vérification des produits, et le test est une forme de CQ.
- 7 principes : présence et non absence, l'exhaustif est impossible, tester tôt, les défauts se regroupent, paradoxe du pesticide, dépend du contexte, illusion de l'absence de défauts.
- Un oracle décide si un résultat est correct.
- L'indépendance trouve des défauts différents mais peut nuire à la collaboration.

## Cards

Q: Différence entre une erreur, un défaut et une défaillance ?
A: Une erreur est une méprise humaine. Elle peut introduire un défaut dans le produit. Exécuter le défaut peut causer une défaillance, un comportement différent de celui attendu.

Q: Qu'est-ce que le débogage ?
A: Trouver, analyser et supprimer la cause d'une défaillance. Ce n'est pas du test.

Q: Principe 1 du test ?
A: Le test montre la présence de défauts, pas leur absence.

Q: Pourquoi le test exhaustif est-il impossible ?
A: Le nombre de combinaisons d'entrées et d'états est bien trop grand, donc on utilise l'analyse des risques et des techniques de test.

Q: Qu'est-ce que le paradoxe du pesticide ?
A: Répéter les mêmes tests ne trouve plus de nouveaux défauts, donc les tests doivent être modifiés et étendus.

Q: Que dit le regroupement des défauts ?
A: Un petit nombre de modules contient la plupart des défauts (environ 80 % dans 20 %).

Q: Qu'est-ce qu'un oracle de test ?
A: Un mécanisme qui décide si la sortie observée est correcte, en la comparant à la sortie attendue.

Q: Vérification contre validation ?
A: La vérification contrôle le système par rapport à sa spécification. La validation contrôle qu'il répond aux vrais besoins des utilisateurs.

Q: Qu'est-ce que le biais de confirmation dans le test ?
A: Les développeurs s'attendent à ce que leur code soit juste, donc il leur est difficile d'accepter la preuve du contraire.

Q: AQ contre CQ ?
A: L'AQ définit les processus et les normes pour atteindre la qualité. Le CQ les applique pour rejeter les produits pas assez bons.

## Quiz

### Quelle affirmation est correcte ?
- [ ] Une défaillance cause un défaut qui vient d'une erreur
- [x] Une erreur mène à un défaut, qui peut être observé comme une défaillance
- [ ] Un défaut cause une erreur qui est observée comme une défaillance
> La chaîne commence toujours par une erreur humaine.

### Quelle activité supprime la cause d'un défaut ?
- [ ] Le test dynamique
- [x] Le débogage
- [ ] La rétro-ingénierie
> Le test révèle les défaillances. Le débogage supprime la cause.

### Pourquoi éviter le paradoxe du pesticide ?
- [ ] Les pesticides cachent les bogues dans les tests statiques
- [x] Relancer les mêmes tests réduit la chance de trouver de nouveaux défauts
- [ ] Les tests ne doivent pas dépendre du contexte
> Les tests doivent évoluer comme le produit.

### Un test ne trouve aucun défaut. Que peut-on dire ?
- [ ] Le logiciel est correct
- [x] Ce n'est pas une preuve que le logiciel est sans défaut
- [ ] Les tests sont inutiles
> Principe 1.

### Quelle est la meilleure façon de signaler un défaut à un développeur ?
- [ ] Remonter aux RH
- [ ] Dire qui a commis l'erreur
- [x] Un rapport neutre et factuel, qui part de l'objectif commun de qualité
> Le biais de confirmation rend le ton important.

## Practice

1. Une user story sur les intérêts est ambiguë. Une ligne de code est fausse et les clients se plaignent. Nomme la cause racine, l'erreur, le défaut, la défaillance et l'effet.
   <details><summary>Solution</summary>

   Cause racine : le Product Owner ne savait pas bien comment se calculent les intérêts. Erreur : écrire la user story ambiguë. Défaut : la ligne de calcul fausse dans le code. Défaillance : des versements d'intérêts incorrects. Effet : des réclamations de clients.

   </details>

2. Un mot de passe a jusqu'à 3 caractères pris dans un clavier de 256 symboles. Combien d'entrées demanderait un test exhaustif ? À 1 ms par test, combien de temps cela prend-il ?
   <details><summary>Solution</summary>

   En comptant seulement la longueur 3 : 256^3 = 16 777 216 entrées. À 0,001 s chacune, cela fait 16 777 s, environ 4,7 heures. Compter aussi les mots de passe plus courts en ajoute un peu. Les vrais systèmes ont bien plus d'entrées, donc le test exhaustif est en général impossible.

   </details>

3. La ligne `avg = sum / n` est dans un programme. Donne une entrée où c'est un défaut qui cause une défaillance et une où ce n'est pas le cas.
   <details><summary>Solution</summary>

   Avec n = 0 la division échoue : une défaillance. Avec n = 5 et sum = 20 elle renvoie 4 et rien ne va mal. Le défaut (pas de vérification de n = 0) existe dans les deux cas, mais il ne cause une défaillance que pour n = 0.

   </details>
