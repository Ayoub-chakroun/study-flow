---
id: insert-update-delete
title: Ajouter, modifier et supprimer des lignes
lang: fr
---

## Learn

Trois commandes modifient les lignes d'une table : `INSERT` ajoute, `UPDATE` modifie, `DELETE` supprime. Elles font partie du LMD, donc la structure ne change pas.

### INSERT

```sql
INSERT INTO Client (id_client, name, city, phone, balance)
VALUES (1, 'Salim', 'Tunis', '20112233', 350.5);
```

Le texte se met entre apostrophes simples. Liste les colonnes que tu remplis, dans le même ordre que les valeurs. Les colonnes oubliées valent `NULL` (ou leur valeur par défaut).

```sql
INSERT INTO Client (id_client, name, balance) VALUES (3, 'Mohamed', 120);
```

Sans liste de colonnes, il faut donner une valeur pour chaque colonne, dans l'ordre de la table. Ça marche, mais ça casse si la table change. Liste toujours les colonnes.

On peut aussi copier des lignes depuis une requête :

```sql
INSERT INTO ClientArchive (id_client, name, city, phone, balance)
SELECT id_client, name, city, phone, balance
FROM Client
WHERE city = 'Tunis';
```

### UPDATE

```sql
UPDATE Employee
SET salary = salary * 1.10
WHERE dept_id = 2;
```

`SET` donne les nouvelles valeurs. `WHERE` choisit les lignes. Une valeur peut être une constante, une expression, une sous-requête ou `NULL`.

```sql
UPDATE Client SET balance = (SELECT MAX(balance) FROM Client) WHERE id_client = 2;
UPDATE Client SET phone = '+216' || phone;
UPDATE Client SET phone = NULL WHERE id_client = 2;
```

Un `UPDATE` ne modifie qu'une seule table. Pour modifier deux tables, écris deux commandes. Il doit aussi respecter les contraintes : une valeur qui viole un `CHECK` est refusée.

### DELETE

```sql
DELETE FROM Employee WHERE salary < 500;
```

### Le piège du WHERE

```mermaid
flowchart LR
  A["UPDATE ou DELETE<br/>sans WHERE"] --> B["Toutes les lignes sont modifiées ou supprimées"]
  C["Avec WHERE"] --> D["Seulement les lignes qui correspondent"]
```

<p class="caption">Oublier le WHERE est l'erreur classique. UPDATE Client SET city = 'Tunis' modifie toute la table.</p>

<details><summary>Vérifie-toi : supprime les employés dont le salaire est inférieur à la moyenne du département Production</summary>

```sql
DELETE FROM Employee
WHERE salary < (SELECT AVG(salary) FROM Employee WHERE department = 'Production');
```

</details>

### Erreurs fréquentes

- Oublier le `WHERE`, et la commande touche toutes les lignes.
- Mettre des guillemets doubles autour du texte. En SQL, le texte utilise des apostrophes simples.
- Essayer de modifier deux tables dans un seul `UPDATE`.

## Learn (beginner)

### Une table est un cahier

Imagine la table Client comme un cahier avec une ligne par client. Trois choses peuvent arriver aux lignes : on ajoute une ligne, on corrige une ligne, ou on raye une ligne.

| Action | Commande | Comparaison avec le cahier |
| --- | --- | --- |
| Ajouter une ligne | `INSERT` | Écrire un nouveau client en bas |
| Corriger une ligne | `UPDATE` | Effacer et réécrire une partie d'une ligne |
| Supprimer une ligne | `DELETE` | Rayer toute la ligne |

### INSERT : ajouter une ligne

```sql
INSERT INTO Client (id_client, name, city, phone, balance)
VALUES (1, 'Salim', 'Tunis', '20112233', 350.5);
```

Lis-la en deux moitiés. La première liste dit quelles cases remplir. La seconde donne les valeurs, dans le même ordre. Le texte a besoin d'apostrophes, les nombres non.

Et si un client n'a pas de téléphone ? Retire simplement cette colonne des deux listes. La base écrit `NULL`, qui veut dire « pas de valeur ».

```sql
INSERT INTO Client (id_client, name, balance) VALUES (3, 'Mohamed', 120);
```

Tu peux omettre la liste des colonnes si tu donnes toutes les valeurs dans l'ordre de la table. Ne le fais pas. Si quelqu'un ajoute une colonne plus tard, ta commande casse.

### INSERT ... SELECT : copier des lignes

Parfois, les lignes existent déjà dans une autre table. On peut les copier.

```sql
INSERT INTO ClientArchive (id_client, name, city, phone, balance)
SELECT id_client, name, city, phone, balance
FROM Client
WHERE city = 'Tunis';
```

Seuls les clients de Tunis sont copiés.

### UPDATE : corriger des lignes

```sql
UPDATE Client
SET balance = balance + 50
WHERE name = 'Karim';
```

Lis : « dans Client, mets balance à balance plus 50, pour la ligne où le nom est Karim ». Le `WHERE` choisit les lignes à modifier.

On peut modifier plusieurs colonnes, séparées par des virgules. La nouvelle valeur peut être :

- une constante : `SET city = 'Sousse'`
- un calcul : `SET balance = balance + 100`
- du texte collé avec `||` : `SET phone = '+216' || phone`
- le résultat d'une requête : `SET balance = (SELECT balance FROM Client WHERE name = 'Karim')`
- `NULL`, pour vider la valeur.

Un `UPDATE` ne peut modifier qu'une seule table. Pour deux tables, écris deux commandes.

### DELETE : supprimer des lignes

```sql
DELETE FROM Client WHERE name = 'Sana';
```

Cela supprime la ligne de Sana. Cela ne supprime pas la table.

### Le danger d'oublier le WHERE

Sans `WHERE`, la commande s'applique à toutes les lignes.

```sql
UPDATE Client SET city = 'Tunis';
```

Maintenant tous les clients habitent à Tunis. Et `DELETE FROM Client;` vide la table. Vérifie toujours que ton `WHERE` est là.

<details><summary>Vérifie-toi : ajoute 100 au salaire de chaque employé du département Production</summary>

```sql
UPDATE Employee
SET salary = salary + 100
WHERE department = 'Production';
```

</details>

### Erreurs des étudiants

- Oublier le `WHERE`.
- Des guillemets doubles au lieu d'apostrophes autour du texte.
- Modifier deux tables dans une seule commande.
- Insérer une valeur qui viole une contrainte, comme une clé primaire en double.

### En une phrase

INSERT ajoute des lignes, UPDATE modifie les lignes choisies par le WHERE, et DELETE les supprime, donc vérifie toujours ton WHERE.

## Key points

- `INSERT INTO t (cols) VALUES (valeurs)`. Liste les colonnes, le texte utilise des apostrophes simples.
- Les colonnes absentes valent `NULL`.
- `INSERT INTO t (cols) SELECT ... FROM ... WHERE ...` copie des lignes.
- `UPDATE t SET col = valeur WHERE condition`. Une table à la fois.
- `DELETE FROM t WHERE condition`.
- Sans `WHERE`, UPDATE et DELETE touchent toutes les lignes.

## Cards

Q: Insérer une ligne dans une table ?
A: `INSERT INTO t (c1, c2) VALUES (v1, v2);`

Q: Que met-on entre apostrophes simples dans un INSERT ?
A: Les valeurs texte (et les dates écrites comme du texte).

Q: Copier des lignes depuis une autre table ?
A: `INSERT INTO t (cols) SELECT cols FROM source WHERE cond;`

Q: Modifier les valeurs de lignes existantes ?
A: `UPDATE t SET col = valeur WHERE condition;`

Q: Un UPDATE peut-il modifier deux tables ?
A: Non. SQL modifie une seule table par commande.

Q: Et si UPDATE ou DELETE n'a pas de WHERE ?
A: La commande s'applique à toutes les lignes de la table.

Q: Ajouter le préfixe +216 à chaque téléphone ?
A: `UPDATE Client SET phone = '+216' || phone;`

Q: Supprimer les lignes avec un salaire inférieur à 500 ?
A: `DELETE FROM employee WHERE salary < 500;`

## Quiz

### Que fait `UPDATE Client SET city = 'Tunis';` ?
- [ ] Modifie seulement le premier client
- [x] Modifie la ville de tous les clients
- [ ] Rien, le WHERE est obligatoire
> Sans WHERE, la commande s'applique à toutes les lignes.

### Quelle valeur texte est bien écrite ?
- [ ] `"Karim"`
- [x] `'Karim'`
- [ ] `Karim`
> En SQL, le texte utilise des apostrophes simples.

### Peut-on modifier Client et Orders dans un seul UPDATE ?
- [ ] Oui, avec une virgule
- [x] Non, il faut deux commandes UPDATE
- [ ] Oui, avec JOIN
> UPDATE travaille sur une seule table.

### Quelle valeur reçoit une colonne omise dans un INSERT ?
- [x] NULL, ou sa valeur par défaut
- [ ] 0
- [ ] Une erreur est levée
> Une colonne absente est vide sauf si elle a un DEFAULT. (Une colonne NOT NULL sans valeur par défaut provoquerait une erreur.)

## Practice

Utilise `Client(id_client, nom, ville, tel, solde)` avec Karim (Tunis, 450.5), Sana (Sfax, 120) et Amine (Tunis, 500).

1. Insère Lina, de Sousse, téléphone 20887766, solde 300, id 4.
   <details><summary>Solution</summary>

   ```sql
   INSERT INTO Client (id_client, nom, ville, tel, solde)
   VALUES (4, 'Lina', 'Sousse', '20887766', 300);
   ```

   </details>
2. Donne à Sana la même ville qu'Amine, avec une sous-requête.
   <details><summary>Solution</summary>

   ```sql
   UPDATE Client
   SET ville = (SELECT ville FROM Client WHERE nom = 'Amine')
   WHERE nom = 'Sana';
   ```

   </details>
3. Supprime tous les clients dont le solde est inférieur à 200.
   <details><summary>Solution</summary>

   ```sql
   DELETE FROM Client WHERE solde < 200;
   ```

   </details>
