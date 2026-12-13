---
id: relational-model
title: Le modèle relationnel et les contraintes d'intégrité
lang: fr
---

## Learn

Le modèle relationnel range toutes les données dans des **relations**, c'est-à-dire des tables. Edgar Codd l'a proposé en 1970, et Oracle, MySQL, PostgreSQL et SQL Server reposent tous dessus. Sa force : les tables sont reliées par des valeurs, pas par des pointeurs cachés. Un numéro de département écrit dans la ligne d'un employé suffit pour retrouver le département.

### Le vocabulaire

| Terme | Sens | Exemple du TP 3 |
| --- | --- | --- |
| relation | une table | `DEPT` |
| attribut | une colonne | `LOC` |
| tuple (n-uplet) | une ligne, un enregistrement | `(10, 'ACCOUNTING', 'NEW YORK')` |
| domaine | l'ensemble des valeurs permises d'une colonne | numéros de département : entiers de 2 chiffres |
| degré | le nombre de colonnes | `DEPT` est de degré 3 |
| cardinalité | le nombre de lignes | `DEPT` a une cardinalité de 4 |

Un **schéma de relation** donne le nom et les attributs, sans les données :

```text
DEPT (DEPTNO, DNAME, LOC)
SALGRADE (GRADE, LOSAL, HISAL)
EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)
```

Sur papier, la clé primaire est soulignée. Une clé étrangère reçoit un `#`, écrit après le nom dans les TP (`DEPTNO#`) et parfois avant dans d'autres documents (`#DEPTNO`). Les deux veulent dire la même chose.

Deux propriétés découlent de la définition. L'ordre des lignes ne compte pas, et deux lignes ne peuvent pas être exactement identiques, car une table est un **ensemble** de tuples.

### La clé primaire

Une **clé primaire** est un attribut, ou un groupe d'attributs, dont la valeur identifie chaque ligne. Deux règles, vérifiées par le SGBD :

1. **Unique** : deux lignes n'ont jamais la même valeur de clé.
2. **Jamais vide** : une colonne de clé ne peut pas être NULL.

Quand une colonne ne suffit pas, la clé est faite de plusieurs colonnes, une **clé composée**.

Dans le TP 1, une ligne de `COMMANDE (NOP, NOS, QUANTITE)` dit que le service `NOS` a commandé une quantité de l'article `NOP`. Un article peut être commandé par plusieurs services, et un service commande plusieurs articles, donc ni `NOP` ni `NOS` n'est unique seul. Le couple `(NOP, NOS)`, lui, l'est.

Une bonne clé ne change jamais et ne porte aucun sens qui pourrait changer. C'est pourquoi les tables utilisent des numéros comme `EMPNO` plutôt que des noms : deux employés peuvent avoir le même nom, et un nom peut être corrigé.

### La clé étrangère

Une **clé étrangère** est un attribut dont les valeurs doivent exister comme clé primaire d'une autre table, ou de la même table. C'est ainsi qu'on relie les tables.

<figure class="fig">
<svg viewBox="0 0 340 356" role="img" aria-label="EMP pointe vers DEPT par DEPTNO">
<text class="f-c f-b f-e" x="326" y="50.2">EMP</text>
<rect class="f-box" x="14" y="58" width="312" height="120" rx="6"/>
<rect class="f-a" x="243" y="118" width="82" height="30" rx="0"/>
<rect class="f-a" x="243" y="148" width="82" height="30" rx="0"/>
<path class="f-tree" d="M14,88 H326"/>
<path class="f-tree" d="M14,118 H326"/>
<path class="f-tree" d="M14,148 H326"/>
<path class="f-tree" d="M86,58 V178"/>
<path class="f-tree" d="M170,58 V178"/>
<path class="f-tree" d="M242,58 V178"/>
<text class="f-c f-s f-b" x="50" y="77.9">EMPNO</text>
<path class="f-rule" d="M28.103125,82.0 H71.896875"/>
<text class="f-c f-s f-b" x="128" y="77.9">ENAME</text>
<text class="f-c f-s f-b" x="206" y="77.9">MGR#</text>
<text class="f-c f-s f-b" x="284" y="77.9">DEPTNO#</text>
<text class="f-c" x="50" y="108.2">7839</text>
<text class="f-c" x="128" y="108.2">KING</text>
<text class="f-c f-s" x="206" y="107.9"></text>
<text class="f-c" x="284" y="108.2">10</text>
<text class="f-c" x="50" y="138.2">7566</text>
<text class="f-c" x="128" y="138.2">JONES</text>
<text class="f-c" x="206" y="138.2">7839</text>
<text class="f-c" x="284" y="138.2">20</text>
<text class="f-c" x="50" y="168.2">7788</text>
<text class="f-c" x="128" y="168.2">SCOTT</text>
<text class="f-c" x="206" y="168.2">7566</text>
<text class="f-c" x="284" y="168.2">20</text>
<path class="f-line f-dash" d="M206,57 L206,14 L50,14 L50.0,47.0"/>
<polygon class="f-head" points="50.0,55.0 44.0,44.0 56.0,44.0"/>
<text class="f-xs f-halo" x="128" y="8.6">MGR pointe vers EMPNO</text>
<text class="f-c f-b f-e" x="315" y="254.2">DEPT</text>
<rect class="f-box" x="25" y="262" width="290" height="90" rx="6"/>
<rect class="f-a" x="26" y="322" width="288" height="30" rx="0"/>
<path class="f-tree" d="M25,292 H315"/>
<path class="f-tree" d="M25,322 H315"/>
<path class="f-tree" d="M105,262 V352"/>
<path class="f-tree" d="M215,262 V352"/>
<text class="f-c f-s f-b" x="65" y="281.9">DEPTNO</text>
<path class="f-rule" d="M38.723749999999995,286.0 H91.27625"/>
<text class="f-c f-s f-b" x="160" y="281.9">DNAME</text>
<text class="f-c f-s f-b" x="265" y="281.9">LOC</text>
<text class="f-c" x="65" y="312.2">10</text>
<text class="f-c" x="160" y="312.2">ACCOUNTING</text>
<text class="f-c" x="265" y="312.2">NEW YORK</text>
<text class="f-c" x="65" y="342.2">20</text>
<text class="f-c" x="160" y="342.2">RESEARCH</text>
<text class="f-c" x="265" y="342.2">DALLAS</text>
<path class="f-line" d="M284,179 L284,204 L65,204 L65.0,252.0"/>
<polygon class="f-head" points="65.0,260.0 59.0,249.0 71.0,249.0"/>
<text class="f-xs f-b f-halo" x="174.5" y="195.6">clé étrangère</text>
</svg>
</figure>

<p class="caption">EMP pointe vers DEPT par DEPTNO, et vers elle-même par MGR, le chef de l'employé.</p>

Les TP montrent trois formes de clé étrangère :

| Forme | Exemple | Sens |
| --- | --- | --- |
| vers une autre table | `EMP.DEPTNO` → `DEPT.DEPTNO` | le département de l'employé |
| vers la même table | `EMP.MGR` → `EMP.EMPNO` | le chef est aussi un employé |
| deux clés vers une table | `FACTURATION (NOPA, NOPC, QUANTITE)`, les deux → `ARTICLE.NOP` | deux articles différents de la même table |

La règle d'**intégrité référentielle** : une valeur de clé étrangère doit correspondre à une clé existante, ou être NULL. KING est le président et n'a pas de chef, donc son `MGR` vaut NULL, ce qui est permis.

Cette règle a des conséquences que tu rencontres au TP 3 :

| Tu essaies de | Ce que fait Oracle | Erreur |
| --- | --- | --- |
| insérer un employé dans le département 80, qui n'existe pas | refuse la ligne | `ORA-02291: integrity constraint violated - parent key not found` |
| insérer un employé dont le `MGR` n'est pas un `EMPNO` existant | refuse la ligne | le même `ORA-02291` |
| supprimer le département 10 alors que des employés pointent encore vers lui | refuse la suppression | `ORA-02292: integrity constraint violated - child record found` |

La table vers laquelle on pointe est la table **mère** (`DEPT`). La table qui contient la clé étrangère est la table **fille** (`EMP`). Donc on crée et on remplit d'abord la mère, et on vide d'abord la fille. La leçon sur CREATE TABLE montre l'option `ON DELETE CASCADE`, qui supprime les filles avec leur mère.

### Les contraintes d'intégrité

Une **contrainte d'intégrité** est une règle écrite une fois dans la base. Le SGBD la vérifie ensuite à chaque `INSERT`, `UPDATE` et `DELETE`, et refuse toute modification qui la casse. Le DS de 2025 demande cette définition.

| Sorte | Ce qu'elle vérifie | Mot-clé Oracle | Exemple |
| --- | --- | --- | --- |
| clé | chaque ligne a son propre identifiant | `PRIMARY KEY` | `DEPTNO` dans `DEPT` |
| unicité | une colonne hors clé n'a pas de doublon | `UNIQUE` | TP 2 : deux produits ne peuvent pas avoir la même désignation |
| valeur obligatoire | la colonne ne peut pas être vide | `NOT NULL` | TP 2 : le grade d'un employé ne peut pas être vide |
| domaine | la valeur est dans un ensemble ou un intervalle permis | `CHECK` | TP 1 : couleur parmi ROUGE, VERTE, BLEUE, JAUNE |
| dans une ligne | plusieurs colonnes d'une ligne sont d'accord | `CHECK` | `LOSAL <= HISAL` dans `SALGRADE` |
| entre tables | une valeur existe dans une autre table | `FOREIGN KEY ... REFERENCES` | `EMP.DEPTNO` |

Certaines règles comparent l'ancienne et la nouvelle valeur pendant une modification, comme « un salaire ne peut qu'augmenter ». On les appelle contraintes dynamiques. Un `CHECK` ne peut pas les exprimer, car il ne voit que la nouvelle ligne ; Oracle utilise pour cela des déclencheurs (triggers), hors du programme des TP.

### Exemple résolu : une base sans contraintes (TP 1, exercice 2)

**Énoncé.** Le TP 1 crée d'abord les tables de FABRICATION sans contraintes, puis demande d'insérer de mauvaises lignes et de dire ce qu'on remarque.

```text
ARTICLE (NOP, DESIGNATION, COULEUR, POIDS)
SERVICES (NOS, INTITULE, LOCALISATION)
COMMANDE (NOP#, NOS#, QUANTITE)
FACTURATION (NOPA#, NOPC#, QUANTITE)
```

**Étape 1 : deux articles de même numéro.** Sans clé primaire, Oracle accepte les deux lignes. « L'article 1 » désigne alors deux choses différentes, et toute commande de l'article 1 devient ambiguë.

**Étape 2 : deux services de même numéro.** Accepté aussi, avec le même problème pour `SERVICES`.

**Étape 3 : une commande pour un service qui n'existe pas.** Sans clé étrangère, Oracle l'accepte. La commande pointe vers rien.

**Étape 4 : une ligne de FACTURATION avec un article qui n'existe pas.** Acceptée aussi.

**Conclusion.** La base est **incohérente** : elle contient des lignes qui se contredisent ou pointent vers rien. Rien n'arrête un utilisateur distrait. Le remède, demandé ensuite par le TP, est d'ajouter les clés primaires et étrangères, puis de corriger ou supprimer les mauvaises lignes. Ajouter une clé sur une colonne qui contient déjà des doublons échoue, donc en pratique le nettoyage vient d'abord.

<details><summary>Vérifie-toi : quels sont le degré et la cardinalité de DEPT dans le TP 3 ?</summary>

Degré 3, car elle a trois colonnes : `DEPTNO`, `DNAME`, `LOC`. Cardinalité 4, car elle contient quatre départements.

</details>

### Erreurs fréquentes

- Confondre le degré (colonnes) et la cardinalité (lignes).
- Croire qu'une clé étrangère peut contenir n'importe quelle valeur. Elle doit correspondre à une clé existante, ou être NULL.
- Prendre `NOP` seul comme clé de `COMMANDE`. Un article peut être commandé par plusieurs services, donc la clé est le couple.
- Oublier qu'une clé étrangère peut pointer vers sa propre table, comme `MGR`.
- Supprimer une ligne mère avant ses filles.

### En une phrase

Une base relationnelle est un ensemble de tables. Une clé primaire identifie chaque ligne, une clé étrangère renvoie à une clé existante, et les contraintes permettent au SGBD de refuser les mauvaises données.

## Learn (beginner)

Cette version part de zéro. Elle utilise les tables du TP 1 et du TP 3, donc tu les retrouveras en salle de TP. Lis une étape, réponds à sa question, puis continue.

### Ce que tu sauras faire

- Utiliser correctement les mots relation, attribut, tuple, degré et cardinalité.
- Trouver la clé primaire d'une table, même quand elle a deux colonnes.
- Trouver les clés étrangères et dire vers où pointe chacune.
- Prévoir quand Oracle refuse une ligne à cause d'une clé.
- Nommer les cinq sortes de contraintes et le mot-clé de chacune.

### Étape 1 : une table s'appelle une relation

Dans ce cours, une table a un second nom, plus officiel : une **relation**. Chaque partie de la table a aussi un nom. Regarde la table `DEPT` du TP 3 :

| DEPTNO | DNAME | LOC |
| --- | --- | --- |
| 10 | ACCOUNTING | NEW YORK |
| 20 | RESEARCH | DALLAS |
| 30 | SALES | CHICAGO |
| 40 | OPERATIONS | BOSTON |

| Mot officiel | Mot de tous les jours | Dans DEPT |
| --- | --- | --- |
| relation | table | DEPT |
| attribut | colonne | DNAME |
| tuple | ligne | 20, RESEARCH, DALLAS |
| degré | combien de colonnes | 3 |
| cardinalité | combien de lignes | 4 |

Pour t'en souvenir : le degré compte les **titres** en haut, et la cardinalité compte les **lignes** en dessous.

<details><summary>Essaie : quels sont le degré et la cardinalité de SALGRADE (GRADE, LOSAL, HISAL), qui contient 6 grades ?</summary>

Degré 3, car il y a trois colonnes. Cardinalité 6, car il y a six lignes.

</details>

### Étape 2 : le domaine, les valeurs permises

Le **domaine** d'une colonne est l'ensemble des valeurs qu'elle peut contenir.

| Colonne | Son domaine |
| --- | --- |
| `DEPTNO` | des entiers, comme 10, 20, 30 |
| `LOC` | des textes courts, des noms de villes |
| `COULEUR` au TP 1 | seulement ROUGE, VERTE, BLEUE, JAUNE |

Le SGBD peut refuser une valeur hors du domaine. Le TP 1 demande exactement cette règle sur `COULEUR`.

<details><summary>Essaie : une fois la règle en place, quelqu'un insère la couleur ORANGE au TP 1. Que se passe-t-il ?</summary>

Oracle refuse la ligne, car ORANGE n'est pas dans l'ensemble permis {ROUGE, VERTE, BLEUE, JAUNE}.

</details>

### Étape 3 : la ligne de schéma

Pour décrire une table sans ses données, écris son nom et ses colonnes. C'est son **schéma** :

```text
DEPT (DEPTNO, DNAME, LOC)
```

Tu verras deux marques sur les lignes de schéma :

- la **clé primaire** est soulignée (dans l'appli, on te le dit en mots, car le soulignement se voit mal) ;
- une **clé étrangère** porte un `#`, comme `DEPTNO#`.

<details><summary>Essaie : écris le schéma d'une table CLIENT avec un numéro, un nom et une ville.</summary>

`CLIENT (NUMCLI, NOM, VILLE)`, avec `NUMCLI` souligné comme clé primaire.

</details>

### Étape 4 : la clé primaire, une carte d'identité pour chaque ligne

Comment distinguer deux employés qui s'appellent tous les deux Ali ? On donne un numéro à chacun. Ce numéro est la **clé primaire**.

Deux règles, toujours :

1. **Toutes différentes.** Deux lignes n'ont jamais la même clé.
2. **Jamais vide.** Une case de clé n'est jamais NULL.

Dans `EMP`, la clé est `EMPNO`. Dans `DEPT`, c'est `DEPTNO`.

<details><summary>Essaie : pourquoi ENAME est-il une mauvaise clé primaire pour EMP ?</summary>

Deux employés peuvent avoir le même nom, et une clé doit être différente pour chaque ligne. Un nom peut aussi changer si on corrige une faute d'orthographe.

</details>

### Étape 5 : une clé faite de deux colonnes

Parfois, une colonne ne suffit pas. Regarde `COMMANDE (NOP, NOS, QUANTITE)` du TP 1 : « le service NOS a commandé une quantité de l'article NOP ».

| NOP (article) | NOS (service) | QUANTITE |
| --- | --- | --- |
| 1 | 10 | 5 |
| 1 | 20 | 3 |
| 2 | 10 | 7 |

- `NOP` seul se répète : l'article 1 apparaît deux fois.
- `NOS` seul se répète : le service 10 apparaît deux fois.
- Le **couple** `(NOP, NOS)` ne se répète jamais : (1, 10), (1, 20), (2, 10).

La clé primaire est donc le couple. On l'appelle une **clé composée**.

<details><summary>Essaie : peut-on ajouter la ligne (1, 10, 9) à la table ci-dessus ?</summary>

Non. Le couple (1, 10) existe déjà, et une clé doit être unique. Pour changer la quantité, on met à jour la ligne existante.

</details>

### Étape 6 : la clé étrangère, une flèche vers une autre table

`EMP` ne recopie pas le nom et la ville du département dans chaque employé. Elle garde seulement le **numéro** du département, `DEPTNO`. Ce numéro pointe vers une ligne de `DEPT`. Une colonne comme celle-ci est une **clé étrangère**.

<figure class="fig">
<svg viewBox="0 0 340 322" role="img" aria-label="EMP pointe vers DEPT par DEPTNO">
<text class="f-c f-b f-e" x="315" y="16.2">EMP</text>
<rect class="f-box" x="25" y="24" width="290" height="120" rx="6"/>
<rect class="f-a" x="216" y="54" width="98" height="30" rx="0"/>
<rect class="f-a" x="216" y="84" width="98" height="30" rx="0"/>
<path class="f-tree" d="M25,54 H315"/>
<path class="f-tree" d="M25,84 H315"/>
<path class="f-tree" d="M25,114 H315"/>
<path class="f-tree" d="M105,24 V144"/>
<path class="f-tree" d="M215,24 V144"/>
<text class="f-c f-s f-b" x="65" y="43.9">EMPNO</text>
<path class="f-rule" d="M43.103125,48.0 H86.896875"/>
<text class="f-c f-s f-b" x="160" y="43.9">ENAME</text>
<text class="f-c f-s f-b" x="265" y="43.9">DEPTNO#</text>
<text class="f-c" x="65" y="74.2">7369</text>
<text class="f-c" x="160" y="74.2">SMITH</text>
<text class="f-c" x="265" y="74.2">20</text>
<text class="f-c" x="65" y="104.2">7566</text>
<text class="f-c" x="160" y="104.2">JONES</text>
<text class="f-c" x="265" y="104.2">20</text>
<text class="f-c" x="65" y="134.2">7839</text>
<text class="f-c" x="160" y="134.2">KING</text>
<text class="f-c" x="265" y="134.2">10</text>
<text class="f-c f-b f-e" x="315" y="220.2">DEPT</text>
<rect class="f-box" x="25" y="228" width="290" height="90" rx="6"/>
<rect class="f-a" x="26" y="288" width="288" height="30" rx="0"/>
<path class="f-tree" d="M25,258 H315"/>
<path class="f-tree" d="M25,288 H315"/>
<path class="f-tree" d="M105,228 V318"/>
<path class="f-tree" d="M215,228 V318"/>
<text class="f-c f-s f-b" x="65" y="247.9">DEPTNO</text>
<path class="f-rule" d="M38.723749999999995,252.0 H91.27625"/>
<text class="f-c f-s f-b" x="160" y="247.9">DNAME</text>
<text class="f-c f-s f-b" x="265" y="247.9">LOC</text>
<text class="f-c" x="65" y="278.2">10</text>
<text class="f-c" x="160" y="278.2">ACCOUNTING</text>
<text class="f-c" x="265" y="278.2">NEW YORK</text>
<text class="f-c" x="65" y="308.2">20</text>
<text class="f-c" x="160" y="308.2">RESEARCH</text>
<text class="f-c" x="265" y="308.2">DALLAS</text>
<path class="f-line" d="M265,145 L265,170 L65,170 L65.0,218.0"/>
<polygon class="f-head" points="65.0,226.0 59.0,215.0 71.0,215.0"/>
<text class="f-xs f-b f-halo" x="165" y="161.6">clé étrangère</text>
</svg>
</figure>

<p class="caption">La flèche est la clé étrangère. La ville d'un département n'est écrite qu'une fois, dans DEPT.</p>

La table **vers laquelle on pointe** (`DEPT`) est la table **mère**. La table **qui porte la flèche** (`EMP`) est la table **fille**.

**La règle :** une clé étrangère doit être une clé qui existe dans la mère, ou être vide (NULL).

<details><summary>Essaie : SMITH a DEPTNO 20. Vers où pointe ce 20, et quelle est la ville de SMITH ?</summary>

Il pointe vers la ligne du département 20 dans DEPT : RESEARCH, DALLAS. SMITH travaille donc à Dallas.

</details>

### Étape 7 : une flèche peut pointer vers sa propre table

`EMP` a une colonne `MGR#` : le numéro du chef de l'employé. Un chef est aussi un employé, donc `MGR` pointe vers `EMPNO` **dans la même table**.

| EMPNO | ENAME | MGR |
| --- | --- | --- |
| 7839 | KING | |
| 7566 | JONES | 7839 |
| 7788 | SCOTT | 7566 |

Lis-la comme une chaîne : le chef de SCOTT est 7566, JONES. Le chef de JONES est 7839, KING. KING n'a pas de chef : son `MGR` vaut NULL, ce que la règle permet.

<details><summary>Essaie : qui est le chef du chef de SCOTT ?</summary>

Le chef de SCOTT est JONES (7566). Le chef de JONES est KING (7839). La réponse est donc KING.

</details>

### Étape 8 : quand Oracle dit non

Une fois les clés déclarées, Oracle les vérifie à chaque modification. Le TP 3 te fait essayer trois mauvaises modifications :

| Tu essaies | Pourquoi c'est faux | Réponse d'Oracle |
| --- | --- | --- |
| un nouvel employé dans le département 80 | il n'y a pas de département 80 dans la mère | refusé : `ORA-02291 ... parent key not found` |
| un nouvel employé dont le numéro de chef n'existe pas | `MGR` doit être un `EMPNO` existant | refusé : le même `ORA-02291` |
| supprimer le département 10 alors que CLARK, KING et MILLER y travaillent | les filles pointeraient vers rien | refusé : `ORA-02292 ... child record found` |

Donc : **crée et remplis d'abord la mère, vide d'abord la fille.**

<details><summary>Essaie : tu veux supprimer le département 40, qui n'a aucun employé. Est-ce refusé ?</summary>

Non. Aucun employé ne pointe vers le département 40, donc rien ne pointerait vers rien. La suppression marche.

</details>

### Étape 9 : les cinq sortes de règles

Une règle que le SGBD vérifie à chaque modification est une **contrainte d'intégrité**. Apprends les cinq que tu écriras en TP :

| Règle | Mot-clé | Exemple des TP |
| --- | --- | --- |
| la clé est unique et jamais vide | `PRIMARY KEY` | `DEPTNO` dans DEPT |
| pas de doublon, mais pas la clé | `UNIQUE` | deux produits ne peuvent pas avoir la même désignation (TP 2) |
| cette case doit être remplie | `NOT NULL` | le grade d'un employé ne peut pas être vide (TP 2) |
| la valeur doit passer un test | `CHECK` | la couleur est ROUGE, VERTE, BLEUE ou JAUNE (TP 1) |
| la valeur doit exister dans une autre table | `FOREIGN KEY ... REFERENCES` | `EMP.DEPTNO` pointe vers `DEPT` |

La leçon suivante montre comment écrire chacune dans `CREATE TABLE`.

<details><summary>Essaie : « la quantité en stock doit être positive » (TP 2). Quel mot-clé ?</summary>

`CHECK`, avec le test `QteStock > 0`.

</details>

### Méthode pour l'examen : trouver les clés d'un schéma

1. Pour chaque table, demande : « quelle colonne est différente pour chaque ligne ? » C'est la clé primaire.
2. Si aucune colonne seule ne marche, essaie un couple de colonnes : c'est une clé composée.
3. Pour chaque autre colonne, demande : « est-ce la clé d'une autre table, ou de celle-ci ? » Si oui, c'est une clé étrangère. Dis vers où elle pointe.
4. Vérifie l'ordre : les mères avant les filles pour créer et pour insérer.

### Exercice type examen, résolu lentement

**Question.** Le TP 1 donne la base FABRICATION. Donne la clé primaire et les clés étrangères de chaque table, et dis dans quel ordre créer les tables.

```text
ARTICLE (NOP, DESIGNATION, COULEUR, POIDS)
SERVICES (NOS, INTITULE, LOCALISATION)
COMMANDE (NOP, NOS, QUANTITE)
FACTURATION (NOPA, NOPC, QUANTITE)
```

**Table par table.**

| Table | Clé primaire | Clés étrangères | Pourquoi |
| --- | --- | --- | --- |
| ARTICLE | `NOP` | aucune | un numéro par article |
| SERVICES | `NOS` | aucune | un numéro par service |
| COMMANDE | `(NOP, NOS)` | `NOP` → ARTICLE, `NOS` → SERVICES | un service commande plusieurs articles, et l'inverse |
| FACTURATION | `(NOPA, NOPC)` | `NOPA` → ARTICLE, `NOPC` → ARTICLE | les deux colonnes sont des numéros d'article ; le TP n'en dit pas plus, donc le couple est la clé naturelle |

**Ordre.** ARTICLE et SERVICES sont des mères et ne pointent vers rien, donc elles viennent d'abord. COMMANDE et FACTURATION viennent après, car leurs clés étrangères ont besoin que les mères existent.

Le TP demande de tester de mauvaises lignes **avant** d'ajouter les clés. Sans clés, Oracle accepte deux articles de numéro 1 et une commande pour un service qui n'existe pas. Les données deviennent incohérentes. C'est tout l'intérêt des contraintes.

### À retenir

- Relation = table, attribut = colonne, tuple = ligne, degré = nombre de colonnes, cardinalité = nombre de lignes.
- Une clé primaire est unique et jamais NULL. Elle peut être un couple de colonnes.
- Une clé étrangère doit correspondre à une clé existante de la mère, ou être NULL. Elle peut pointer vers sa propre table.
- On crée et remplit les mères d'abord ; on vide les filles d'abord.
- Les cinq contraintes : PRIMARY KEY, UNIQUE, NOT NULL, CHECK, FOREIGN KEY.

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

2. Le TP 2 décrit une entreprise de confection : « chaque atelier a des machines et un responsable choisi parmi les employés ; chaque produit appartient à une catégorie ; chaque jour, chaque employé est affecté à une machine pour fabriquer un produit ». Donne la clé primaire et les clés étrangères de chaque table.

   ```text
   PRODUIT (NumPROD, DesProd, QteStock, NumCat)
   MACHINE (NumMach, Fonction, CodAtelier)
   ATELIER (CodAtelier, CodeResp, Superficie, Specialite)
   CATEGORIE (NumCat, LibCat)
   EMPLOYE (CodEmp, NomEmp, PrenEmp, Grade)
   TACHE (CodEmp, NumMach, NumPROD, DateJour, NbrePiece)
   ```

   <details><summary>Solution</summary>

   | Table | Clé primaire | Clés étrangères |
   | --- | --- | --- |
   | PRODUIT | `NumPROD` | `NumCat` → CATEGORIE |
   | MACHINE | `NumMach` | `CodAtelier` → ATELIER |
   | ATELIER | `CodAtelier` | `CodeResp` → EMPLOYE (le responsable est un employé) |
   | CATEGORIE | `NumCat` | aucune |
   | EMPLOYE | `CodEmp` | aucune |
   | TACHE | `(CodEmp, DateJour)` | `CodEmp` → EMPLOYE, `NumMach` → MACHINE, `NumPROD` → PRODUIT |

   Pour TACHE, la phrase « chaque jour, chaque employé est affecté à une machine » veut dire une ligne par employé et par jour, donc le couple `(CodEmp, DateJour)` est unique. Une clé avec plus de colonnes resterait unique, mais elle permettrait à un employé d'avoir deux machines le même jour, ce que le texte interdit. Si ton enseignant a choisi une autre clé en TP, suis la sienne et donne ta raison.

   </details>
