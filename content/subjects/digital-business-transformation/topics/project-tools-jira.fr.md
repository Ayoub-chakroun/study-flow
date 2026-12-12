---
id: project-tools-jira
title: Outils de gestion de projet (Jira et Quire)
lang: fr
---

## Learn

### Jira

**Jira** est un outil de suivi de demandes (« tickets ») créé par Atlassian. Il peut servir de gestionnaire de bogues, de service d'assistance et d'outil de gestion de projet pour les équipes agiles. Sa grande force est la souplesse : les administrateurs peuvent personnaliser presque tout. Jira Software vise des façons de travailler agiles, itératives et centrées sur le client. Le nom vient de « Gojira », le nom japonais de Godzilla.

Un **projet** est un conteneur qui regroupe des tâches. On le crée depuis Projects, puis Create project, et on choisit un type comme « Scrum software development ». On lui donne un nom et une **clé** (une courte abréviation) et on désigne un responsable de projet.

### Les tickets

Un ticket n'est pas seulement un problème. Il peut suivre presque tout. Les quatre types standard :

- **Story :** une histoire utilisateur, par exemple une fonctionnalité à construire.
- **Task (tâche) :** un travail à faire.
- **Bug (bogue) :** un problème à corriger.
- **Epic :** une grande quantité de travail qui prend du temps.

Pour en créer un, clique sur **Create**. Choisis le projet, le type de ticket et le rapporteur. Écris un court résumé et une description détaillée. Sois précis : ne suppose pas que le lecteur connaît le contexte. Tu peux ajouter des étiquettes, des pièces jointes, une priorité, un sprint et une personne assignée.

### Travailler avec les tickets

- **Lier** des tickets : bloqué par, doublon de, en rapport avec.
- **Cloner** un ticket pour répéter une tâche ou la suivre dans plusieurs projets.
- **Déplacer** (Move) un ticket pour changer son projet ou son type.
- Créer des **sous-tâches**, suivre le **temps**, surveiller, commenter et partager les tickets, et recevoir des notifications.
- Un **workflow** donne des statuts comme To Do, In Progress, Done (parfois Reopened). Le statut dit à l'équipe où en est le travail.

### Rechercher avec JQL

**JQL** (Jira Query Language) recherche des tickets avec des conditions sur des champs comme la personne assignée, la priorité, le projet, le sprint, le statut et le type.

```
assignee = "joebloggs"
assignee = "joebloggs" OR project = "Using JQL"
assignee != "joebloggs" AND project = "Using JQL"
assignee = NULL
```

Tu peux enregistrer des recherches comme filtres, t'y abonner, construire des rapports, exporter des données et afficher les résultats sur un **tableau de bord** que tu peux personnaliser et partager.

### Quire (TP1)

Quire est un outil de tâches construit autour de tâches imbriquées. Les étapes du TP :

1. Créer un projet (l'icône « + » en haut à droite).
2. Ajouter des tâches avec `t` ou « + », appuyer sur Entrée pour la suivante, Tab pour en faire une sous-tâche, Échap pour arrêter.
3. Ajouter une date d'échéance, assigner des personnes (elles reçoivent une invitation par e-mail) et ajouter des **étiquettes** de couleur comme Sponsor, Location, Advertising. On peut filtrer par étiquette.
4. Ajout rapide : `<date>` pour une échéance, `@nom` pour assigner, `#tag` pour étiqueter, par exemple `Bring list of goodies <Friday> @David #Advertising`.
5. Ouvrir le panneau de détails pour une description, des pièces jointes et des commentaires (le Markdown est accepté).
6. Glisser-déposer pour organiser. Touches utiles : Entrée (nouvelle tâche), F2 (renommer), flèches (se déplacer), Espace (détails), Ctrl + flèches (déplacer ou changer de niveau), Ctrl + M (s'assigner la tâche).

## Learn (beginner)

### Un mur de tâches

Imagine un mur avec des post-it. Chaque post-it est un **ticket**. Tu les colores par type : story, tâche, bogue, epic. Tu fais passer un post-it de la colonne À faire à En cours puis à Terminé. Jira, c'est ce mur sur un écran, et tout le monde dans l'équipe peut le voir.

### Chercher comme une phrase

JQL se lit presque comme de l'anglais. `assignee = "ali" AND status = "In Progress"` veut dire « montre-moi ce sur quoi Ali travaille en ce moment ».

### Quire

Quire, c'est la même idée avec un arbre : une tâche peut contenir des sous-tâches, et tu peux taper vite avec `@` pour une personne et `#` pour une étiquette.

### Vérifie-toi

Cite les quatre types de tickets standard de Jira.

<details><summary>Réponse</summary>

Story, Task, Bug, Epic.

</details>

### En une phrase

Jira et Quire suivent qui fait quoi et dans quel état, pour qu'une équipe agile voie le sprint d'un coup d'œil.

## Key points

- Types de tickets Jira : Story, Task, Bug, Epic.
- Un projet a un nom et une clé.
- Les statuts du workflow montrent l'avancement (To Do, In Progress, Done).
- JQL : des conditions sur des champs combinées avec AND, OR, !=, NULL.
- Ajout rapide dans Quire : `<date>`, `@personne`, `#tag`.

## Cards

Q: Qu'est-ce que Jira ?
A: Un outil d'Atlassian de suivi de tickets et de gestion de projet, très utilisé par les équipes agiles.

Q: Cite les quatre types de tickets standard de Jira.
A: Story, Task, Bug, Epic.

Q: Qu'est-ce qu'un epic ?
A: Une grande quantité de travail qui prend du temps à terminer.

Q: Qu'est-ce que JQL ?
A: Jira Query Language, utilisé pour rechercher des tickets avec des conditions sur des champs.

Q: Que définit un workflow dans Jira ?
A: Les statuts par lesquels passe un ticket, comme To Do, In Progress et Done.

Q: Que fait Move sur un ticket ?
A: Il change le projet ou le type du ticket.

Q: Dans Quire, que font @ et # quand on ajoute une tâche ?
A: @ assigne la tâche à une personne et # ajoute une étiquette.

Q: Dans Quire, comment transformer une tâche en sous-tâche ?
A: Appuyer sur Tab.

## Quiz

### Lequel n'est PAS un type de ticket standard de Jira ?
- [ ] Story
- [ ] Bug
- [x] Sprint
- [ ] Epic
> Un sprint est une période de temps, pas un type de ticket.

### Quelle requête JQL trouve les tickets non assignés ?
- [ ] assignee = unassigned
- [x] assignee = NULL
- [ ] assignee != NULL
> NULL veut dire aucune valeur.

### Que veut dire JQL ?
- [ ] Java Query Language
- [x] Jira Query Language
- [ ] Join Query Layer
> Il recherche des tickets avec des conditions sur des champs.

### Que définit un workflow dans Jira ?
- [ ] Les utilisateurs d'un projet
- [x] Les statuts par lesquels passe un ticket
- [ ] La couleur du tableau
> Comme To Do, In Progress et Done.

## Practice

1. Écris une requête JQL pour les tickets du projet "Study" assignés à "sara" qui ne sont pas terminés (Done).
   <details><summary>Solution</summary>

   ```
   project = "Study" AND assignee = "sara" AND status != "Done"
   ```

   </details>
