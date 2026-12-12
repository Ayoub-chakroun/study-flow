---
id: git-essentials
title: Les bases de Git
lang: fr
---

## Learn

### Ce qu'est Git

Git est un système de gestion de versions **distribué**. Linus Torvalds l'a lancé en 2005 pour remplacer BitKeeper, un outil propriétaire, pour héberger le code du noyau Linux, et il héberge ce développement depuis.

Un dépôt Git ressemble à un petit système de fichiers (une base de données). Il enregistre les versions des fichiers du projet à des moments précis, sous forme d'**instantanés** (snapshots).

À chaque commit, Git prend un instantané de ton espace de travail et en garde une référence. Si un fichier n'a pas changé, Git ne le stocke pas une nouvelle fois et garde un lien vers l'original. La plupart des autres systèmes stockent plutôt une liste des modifications des fichiers.

### Les trois sections

- **Répertoire Git :** les métadonnées et la base d'objets du projet.
- **Répertoire de travail :** une extraction unique d'une version du projet, tirée de la base.
- **Zone d'index (staging area) :** un simple fichier qui dit ce qui ira dans le prochain commit.

Le déroulement standard :

1. Tu modifies des fichiers dans le répertoire de travail.
2. Tu **indexes** les fichiers modifiés, donc leurs instantanés vont dans la zone d'index.
3. Tu **valides** (commit), donc les instantanés indexés vont dans le répertoire Git.

<visual name="git-areas"></visual>

### Les quatre états d'un fichier

1. **Non versionné** (untracked) : pas géré par Git.
2. **Non modifié :** stocké en sécurité dans sa version actuelle dans la base.
3. **Modifié :** changé depuis le dernier commit.
4. **Indexé** (staged) : fera partie du prochain commit dans sa version actuelle.

### L'objet commit

Chaque commit crée un objet qui contient un pointeur vers l'instantané du contenu indexé, des métadonnées (auteur, message) et un pointeur vers le commit précédent. Suivre ces pointeurs donne l'historique.

### Commandes de base

| But | Commande |
| --- | --- |
| Créer un dépôt | `git init` |
| Voir l'état des fichiers | `git status` |
| Indexer un fichier nouveau ou modifié | `git add <file>` |
| Désindexer un fichier | `git reset <file>` |
| Annuler les modifications non indexées d'un fichier | `git checkout -- <file>` |
| Indexer une suppression | `git rm <file>` |
| Arrêter le suivi mais garder le fichier | `git rm --cached <file>` |
| Voir les modifications non indexées | `git diff` |
| Voir les modifications indexées | `git diff --staged` |
| Valider les modifications indexées | `git commit` |
| Voir l'historique | `git log` |

`git status` liste les **Untracked files** (non versionnés), les **Changes to be committed** (indexés) et les **Changes not staged for commit** (modifiés non indexés).

### Les branches

Une branche est un **pointeur vers un commit**. Par défaut il y a une branche, appelée **master** dans le cours (beaucoup d'outils l'appellent maintenant main). **HEAD** est un pointeur spécial vers la branche sur laquelle tu travailles.

- `git branch <name>` crée une branche.
- `git branch` liste les branches locales.
- `git branch -d <name>` supprime une branche.
- `git checkout <name>` change de branche et met à jour l'index, le répertoire de travail et HEAD.

### La fusion (merge)

`git merge <branch>` apporte les modifications d'une branche dans la branche courante (HEAD).

- **Avance rapide (fast-forward) :** si le commit de l'autre branche descend du commit courant, Git avance simplement le pointeur courant. Aucun nouveau commit n'est nécessaire.
- **Fusion à trois sources :** sinon Git utilise trois instantanés : le commit courant, le commit de l'autre branche et leur ancêtre commun le plus récent. Il crée un nouvel instantané et un **commit de fusion**.

### Les conflits

Si la même partie a été modifiée des deux côtés, la fusion s'interrompt et **aucun commit de fusion n'est créé**. `git status` liste les fichiers comme « unmerged ». Git met des marqueurs de conflit dans ces fichiers. Tu les modifies à la main, puis tu lances `git add <file>` pour marquer le conflit comme résolu. Quand tous les conflits sont résolus, `git commit` crée le commit de fusion.

### Le rebasage (rebase)

`git rebase <branch>` rejoue les commits de ta branche courante par-dessus l'autre branche. Git remonte à l'ancêtre commun et enregistre les modifications introduites par chacun de tes commits. Ensuite il fait pointer ta branche sur le même commit que `<branch>` et réapplique les modifications une par une. Le résultat est un historique linéaire au lieu d'un commit de fusion.

### Les dépôts distants

Les données distantes (commits et instantanés) sont entièrement copiées dans ton dépôt local. Pour chaque branche distante, Git garde une branche locale en lecture seule `<remote>/<branch>` qui montre où elle en est.

| But | Commande |
| --- | --- |
| Lister les dépôts distants | `git remote` |
| Ajouter un dépôt distant | `git remote add <name> <URL>` |
| Cloner (le distant s'appelle origin) | `git clone <URL> [<directory>]` |
| Télécharger les modifications distantes | `git fetch <remote>` |
| Envoyer les commits locaux | `git push <remote> <branch>` |
| fetch + merge | `git pull <remote> <branch>` |
| fetch + rebase | `git pull --rebase <remote> <branch>` |

Un push ne marche que si le dernier commit de la branche distante a déjà été récupéré et intégré dans ta branche locale. Sinon, fais d'abord un fetch puis un merge.

GitHub est un service web pour héberger et gérer des projets avec Git, avec un wiki et un système de tickets (issues).

## Learn (beginner)

### Trois boîtes

Imagine que tu prépares un colis.

1. Ton bureau, c'est le **répertoire de travail**. Tu y changes les choses librement.
2. Le carton du colis, c'est la **zone d'index**. Tu choisis ce qui va dans le carton avec `git add`.
3. Le colis fermé et tamponné dans les archives de la poste, c'est le **dépôt**. `git commit` le ferme et le range, avec une étiquette (le message).

Essaie dans le visuel plus haut : modifie un fichier, ajoute-le, valide-le.

### Un album photo, pas une liste de modifications

Chaque commit est une photo de tout le projet. Git garde la photo et un lien vers la photo précédente, donc tu peux feuilleter l'album en arrière.

### Les branches sont des post-it

Une branche est un post-it collé sur une photo. Quand tu fais un commit, le post-it passe sur la nouvelle photo. Tu peux avoir beaucoup de post-it, un par idée, et HEAD te dit quel post-it tu tiens.

### Merge et rebase

- **Merge** attache deux lignes avec un nœud (un commit de fusion).
- **Rebase** ramasse ton travail et le repose au bout de l'autre ligne, pour que la ligne reste droite.

### Fetch, pull, push

- `fetch` : regarder ce qu'il y a de nouveau sur le serveur, sans changer ton travail.
- `pull` : fetch puis merge.
- `push` : envoyer tes commits au serveur.

### Vérifie-toi

Que stocke Git à chaque commit ?

<details><summary>Réponse</summary>

Un instantané du projet, avec une référence au commit précédent et des métadonnées (auteur, message).

</details>

### En une phrase

Git stocke des instantanés de ton projet ; tu choisis quoi photographier en indexant, tu valides pour l'enregistrer, et tu crées des branches, fusionnes et pousses pour travailler avec les autres.

## Key points

- Git est distribué et stocke des instantanés, pas des listes de modifications.
- Trois sections : répertoire Git, répertoire de travail, zone d'index.
- Quatre états : non versionné, non modifié, modifié, indexé.
- Déroulement : modifier, `git add`, `git commit`.
- Une branche est un pointeur vers un commit. HEAD pointe vers la branche courante.
- Fusion : avance rapide ou à trois sources. Conflit : résoudre à la main, `git add`, `git commit`.
- Le push ne marche que si tu as déjà intégré le dernier commit distant.

## Cards

Q: Qui a créé Git, et quand ?
A: Linus Torvalds, en 2005, pour héberger le développement du noyau Linux après BitKeeper.

Q: Que stocke Git à chaque commit ?
A: Un instantané du projet, avec une référence au commit précédent et des métadonnées (auteur, message).

Q: Quelles sont les trois sections d'un projet Git ?
A: Le répertoire Git, le répertoire de travail et la zone d'index.

Q: Quels sont les quatre états d'un fichier ?
A: Non versionné, non modifié, modifié, indexé.

Q: Que fait git add ?
A: Il indexe le fichier nouveau ou modifié pour qu'il entre dans le prochain commit.

Q: Quelle commande désindexe un fichier ?
A: git reset <file>.

Q: Comment annuler les modifications non indexées d'un fichier ?
A: git checkout -- <file>.

Q: Comment indexer la suppression d'un fichier ?
A: git rm <file>.

Q: Que fait git rm --cached ?
A: Il arrête le suivi du fichier mais le garde dans le répertoire de travail.

Q: Qu'est-ce qu'une branche dans Git ?
A: Un pointeur vers un commit. HEAD pointe vers la branche courante.

Q: Qu'est-ce qu'une fusion en avance rapide (fast-forward) ?
A: Le pointeur de la branche courante avance simplement car l'autre commit en descend. Pas de commit de fusion.

Q: Que se passe-t-il lors d'un conflit de fusion ?
A: La fusion s'interrompt et aucun commit n'est créé. Tu corriges les fichiers marqués, tu fais git add, puis git commit.

Q: Que fait git rebase ?
A: Il rejoue les commits de la branche courante par-dessus une autre branche, ce qui donne un historique linéaire.

Q: Quand git push réussit-il ?
A: Seulement si le dernier commit distant a déjà été récupéré et intégré dans la branche locale.

Q: Que combine git pull ?
A: git fetch et git merge (ou git fetch et git rebase avec --rebase).

Q: Qu'affiche git remote ?
A: La liste des dépôts distants configurés.

## Quiz

### Que contient un objet commit de Git ?
- [ ] Seulement les noms des fichiers modifiés
- [x] Un pointeur vers un instantané, des métadonnées et un pointeur vers le commit précédent
- [ ] Une copie complète du système de fichiers
> Cette chaîne de pointeurs, c'est l'historique.

### Quelle commande affiche l'historique des commits ?
- [ ] git diff
- [x] git log
- [ ] git show-branches
> git diff montre les modifications, git log montre l'historique.

### Après avoir résolu un conflit dans un fichier, tu dois...
- [ ] Supprimer le fichier
- [x] Lancer git add dessus, puis faire un commit
- [ ] Lancer git revert
> git add marque le conflit comme résolu.

### Que se passe-t-il avec git merge si l'autre branche est un descendant direct ?
- [ ] Un conflit
- [ ] Les deux branches sont supprimées
- [x] Une avance rapide (fast-forward)
> Seul le pointeur avance.

### Quelle commande annule l'indexation d'un fichier ?
- [ ] git checkout <file>
- [x] git reset <file>
- [ ] git status
> git reset désindexe. git checkout -- abandonne les modifications non indexées.

## Practice

1. Écris les commandes pour commencer à suivre `notes.txt`, l'enregistrer avec le message "first notes", puis voir l'historique.
   <details><summary>Solution</summary>

   ```bash
   git init
   git add notes.txt
   git commit -m "first notes"
   git log
   ```

   `git status` avant et après montre le fichier passer de Untracked à Changes to be committed puis à un état propre.

   </details>

2. Tu es sur master et tu veux essayer une idée risquée sans toucher à master. Donne les commandes, puis ramène l'idée quand elle marche.
   <details><summary>Solution</summary>

   ```bash
   git branch idea
   git checkout idea
   # modifier, git add, git commit ...
   git checkout master
   git merge idea
   git branch -d idea
   ```

   Si master n'a pas bougé entre-temps, la fusion est une avance rapide. Sinon Git crée un commit de fusion à trois sources.

   </details>

3. `git push origin master` est refusé. Pourquoi, et que fais-tu ?
   <details><summary>Solution</summary>

   La branche distante contient un commit que tu n'as pas. Lance `git fetch origin` puis `git merge origin/master` (ou `git pull origin master`), résous les conflits éventuels, puis pousse à nouveau.

   </details>
